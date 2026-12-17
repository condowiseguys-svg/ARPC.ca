import { programSteps, paths } from "@/lib/site";

/** The program as a numbered path, ending in the two choices open to CRP graduates. */
export function ProgramFlow({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <ol className={`relative grid gap-4 md:grid-cols-3 ${compact ? "lg:grid-cols-6" : ""}`}>
        {programSteps.map((s) => (
          <li key={s.n} className="relative flex flex-col rounded-2xl bg-white p-5 ring-1 ring-brand-100 shadow-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
              {s.n}
            </span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand-600">{s.when}</span>
            <h3 className="mt-1 font-semibold leading-snug text-navy-900">{s.title}</h3>
            {!compact && <p className="mt-2 text-sm leading-6 text-slate-600">{s.body}</p>}
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {paths.map((p, i) => (
          <div key={p.title} className="rounded-2xl bg-sky-50 p-5 ring-1 ring-brand-100">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">After the CRP: option {i === 0 ? "A" : "B"}</p>
            <h3 className="mt-1 font-semibold text-navy-900">{p.title}</h3>
            {!compact && (
              <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-brand-600">✓</span>
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
