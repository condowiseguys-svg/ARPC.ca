import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { cwgLink, dhgLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "For strata councils",
  description:
    "What ARPC means for strata councils and condo boards: reserve fund studies and depreciation reports prepared to ICBI, USPAP and CRP standards and reviewed by a Certified Reserve Planner.",
};

const promises = [
  {
    title: "Reviewed by a Certified Reserve Planner",
    body: "Reports prepared by ARPC planners in training are reviewed and signed by a CRP before they reach your council.",
  },
  {
    title: "The same standards everywhere",
    body: "ICBI reserve study standards, USPAP, REIC CRP standards and your province's legislation, checked against one ARPC checklist.",
  },
  {
    title: "A plan owners can follow",
    body: "A clear component list, realistic costs and lives, and funding options your council can present at the AGM.",
  },
  {
    title: "Local planners",
    body: "Your planner is an appraiser who knows your area and its buildings, backed by ARPC's training and review.",
  },
];

export default function StrataCouncilsPage() {
  return (
    <>
      <PageHero
        eyebrow="For strata councils and condo boards"
        title="Reserve fund studies you can rely on"
        lead="Whether you call it a depreciation report, a reserve fund study or a capital plan, it shapes your fees, your special levies and your building's future. ARPC planners are trained to one standard so your council gets a report it can trust."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {promises.map((p) => (
            <div key={p.title} className="rounded-2xl p-6 ring-1 ring-slate-200">
              <h2 className="text-xl font-semibold text-navy-900">{p.title}</h2>
              <p className="mt-2 leading-7 text-slate-700">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sky-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">Need a report now?</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <a href={dhgLink("councils-quote", "/contact")} className="group rounded-2xl bg-white p-6 ring-1 ring-brand-100 hover:ring-brand-300">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">In British Columbia</p>
              <p className="mt-1 text-lg font-semibold text-navy-900 group-hover:text-brand-600">
                Request a quote from DreamHomeGroup.ca →
              </p>
              <p className="mt-2 leading-7 text-slate-700">
                ARPC&apos;s founding member prepares depreciation reports and insurance appraisals across BC.
              </p>
            </a>
            <Link href="/register" className="group rounded-2xl bg-white p-6 ring-1 ring-brand-100 hover:ring-brand-300">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Elsewhere in Canada</p>
              <p className="mt-1 text-lg font-semibold text-navy-900 group-hover:text-brand-600">Tell us where you are →</p>
              <p className="mt-2 leading-7 text-slate-700">
                ARPC is training planners across Canada. Let us know your province and we&apos;ll put you in touch as
                planners become available.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-navy-900">Buying or selling a strata home?</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Our sister company Condo Wise Guys reviews strata documents for BC condo and townhouse buyers, and publishes
          plain-English guides for strata councils.
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <a href={cwgLink("councils-cwg")} className="font-semibold text-brand-600 hover:underline">Visit Condo Wise Guys →</a>
          <a href={cwgLink("councils-guides", "/guides")} className="font-semibold text-brand-600 hover:underline">Guides for strata councils →</a>
        </div>
      </section>
    </>
  );
}
