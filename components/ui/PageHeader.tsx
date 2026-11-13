export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <header className="mb-6 flex flex-col gap-2">
      {eyebrow && <p className="card-eyebrow">{eyebrow}</p>}
      <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h1>
      {subtitle && <p className="text-sm text-subtle">{subtitle}</p>}
    </header>
  );
}
