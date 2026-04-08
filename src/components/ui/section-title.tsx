type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-2xl space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-semibold leading-tight text-foreground md:text-4xl">{title}</h1>
      {description ? <p className="text-base text-(--foreground)/75">{description}</p> : null}
    </div>
  );
}
