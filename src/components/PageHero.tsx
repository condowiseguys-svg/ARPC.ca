/** Light page header: pale blue, not dark, to keep the site open and friendly. */
export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="border-b border-brand-100 bg-gradient-to-b from-sky-50 to-white">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-navy-900 md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">{lead}</p>
      </div>
    </section>
  );
}
