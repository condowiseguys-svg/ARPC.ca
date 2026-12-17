import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { standards } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our standards",
  description:
    "Every ARPC reserve fund study and depreciation report follows ICBI reserve study standards, USPAP, REIC CRP standards and provincial legislation.",
};

export default function StandardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Standards"
        title="One standard for every ARPC report"
        lead="A strata council should get the same quality of report whichever ARPC planner it hires. These are the standards every ARPC planner works to."
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <ol className="space-y-4">
          {standards.map((s, i) => (
            <li key={s.name} className="flex gap-4 rounded-2xl p-6 ring-1 ring-slate-200">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600">
                {i + 1}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-navy-900">{s.name}</h2>
                <p className="mt-1 leading-7 text-slate-700">{s.by}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 leading-7 text-slate-700">
          ARPC planners also carry their own errors and omissions insurance and follow the code of conduct of their own
          professional association.
        </p>
      </section>
    </>
  );
}
