import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
  turnstileToken?: string;
};

type TurnstileResponse = {
  success: boolean;
};

const resendApiKey = process.env.RESEND_API_KEY;
const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || "lorosaedigital@gmail.com";
const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

function sanitize(input: string) {
  return input.trim().replace(/\s+/g, " ");
}

function validatePayload(payload: ContactPayload) {
  const name = sanitize(payload.name || "");
  const email = sanitize(payload.email || "").toLowerCase();
  const subject = sanitize(payload.subject || "");
  const message = sanitize(payload.message || "");

  if (payload.website) {
    return { error: "Pedidu la validu." };
  }

  if (name.length < 2 || name.length > 80) {
    return { error: "Naran tenke 2 to 80 karakter." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { error: "Endereso email la validu." };
  }

  if (subject.length < 3 || subject.length > 120) {
    return { error: "Subjek tenke 3 to 120 karakter." };
  }

  if (message.length < 10 || message.length > 2000) {
    return { error: "Mensajen tenke 10 to 2000 karakter." };
  }

  return {
    value: {
      name,
      email,
      subject,
      message,
    },
  };
}

async function verifyTurnstile(token: string, ip?: string) {
  if (!turnstileSecretKey) {
    return true;
  }

  if (!token) {
    return false;
  }

  const formBody = new URLSearchParams({
    secret: turnstileSecretKey,
    response: token,
  });

  if (ip) {
    formBody.append("remoteip", ip);
  }

  const verificationResponse = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: formBody,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      cache: "no-store",
    },
  );

  if (!verificationResponse.ok) {
    return false;
  }

  const verificationResult = (await verificationResponse.json()) as TurnstileResponse;
  return verificationResult.success;
}

export async function POST(request: NextRequest) {
  if (!resend) {
    return NextResponse.json(
      { message: "Server email seidauk konfigura. Favor kontaktu admin." },
      { status: 500 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Payload la validu." }, { status: 400 });
  }

  const validation = validatePayload(payload);
  if ("error" in validation) {
    return NextResponse.json({ message: validation.error }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for") || "";
  const requesterIp = forwardedFor.split(",")[0]?.trim();
  const turnstileOk = await verifyTurnstile(payload.turnstileToken || "", requesterIp);

  if (!turnstileOk) {
    return NextResponse.json(
      { message: "Verifikasaun seguransa falla. Favor koko fila." },
      { status: 400 },
    );
  }

  const now = new Date().toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  });

  try {
    await resend.emails.send({
      from: `Website Lorosae Digital <${fromEmail}>`,
      to: recipientEmail,
      subject: `[Kontak Website] ${validation.value.subject}`,
      replyTo: validation.value.email,
      text: [
        "Pesan baru dari halaman kontak website.",
        "",
        `Waktu: ${now}`,
        `Nama: ${validation.value.name}`,
        `Email: ${validation.value.email}`,
        `Subjek: ${validation.value.subject}`,
        "",
        "Pesan:",
        validation.value.message,
      ].join("\n"),
    });

    return NextResponse.json(
      { message: "Mensajen manda ho susesu. Obrigadu tuir kontaktu ami." },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "La konsege manda mensajen. Favor koko iha tempu seluk." },
      { status: 502 },
    );
  }
}
