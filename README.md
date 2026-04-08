# Lorosae Digital Company Profile

Starter website company profile menggunakan Next.js App Router + Tailwind CSS.

## Halaman

- Beranda
- Layanan
- Portofolio
- Tentang Kami
- Kontak

## Menjalankan Project

```bash
npm install
npm run dev
```

Project akan berjalan di http://localhost:3000.

## Setup Form Kontak (Resend + Turnstile)

1. Salin `.env.example` menjadi `.env.local`.
2. Isi variabel berikut:

```bash
RESEND_API_KEY=...
CONTACT_RECIPIENT_EMAIL=lorosaedigital@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
TURNSTILE_SECRET_KEY=...
NEXT_PUBLIC_TURNSTILE_SITE_KEY=...
```

3. Endpoint pengiriman kontak tersedia di `/api/contact`.
4. Untuk tahap awal sebelum domain email diverifikasi, gunakan `CONTACT_FROM_EMAIL=onboarding@resend.dev`.
5. Setelah domain bisnis siap, ubah `CONTACT_FROM_EMAIL` ke alamat domain kamu yang sudah verified di Resend.

## Deploy Vercel + Domain

1. Deploy project ini ke Vercel Hobby.
2. Beli domain di Namecheap.
3. Ubah nameserver domain di Namecheap ke nameserver Cloudflare.
4. Kelola DNS di Cloudflare, lalu hubungkan domain ke project Vercel mengikuti instruksi DNS dari Vercel.
5. Set semua environment variables di Vercel (Preview dan Production).
6. Verifikasi domain pengirim email di Resend lewat DNS Cloudflare (SPF/DKIM/record lain sesuai dashboard Resend).

## Struktur Folder

```text
src/
	app/
		page.tsx
		layanan/page.tsx
		portofolio/page.tsx
		tentang-kami/page.tsx
		kontak/page.tsx
		layout.tsx
		globals.css
	components/
		layout/
			site-header.tsx
			site-footer.tsx
		ui/
			section-title.tsx
	data/
		site.ts
	types/
		site.ts
```

## Pola Maintenance

- Ubah isi menu, profil perusahaan, layanan, dan portofolio di `src/data/site.ts`.
- Simpan komponen reusable di `src/components`.
- Simpan tipe data bersama di `src/types`.
- Hindari hardcode konten berulang langsung di halaman.

## Script

- `npm run dev`: Jalankan server development.
- `npm run build`: Build production.
- `npm run start`: Jalankan hasil build.
- `npm run lint`: Cek kualitas kode.
