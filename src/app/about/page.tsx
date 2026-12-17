import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RegisterBand } from "@/components/RegisterBand";
import { cwgLink, dhgLink, founder, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About ARPC",
  description:
    "Associated Reserve Planners of Canada Inc. trains and supports reserve planners across Canada. Founded in 2013 by Brian A. Hill, B.Comm., DAR, DRP, CRP.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Associated Reserve Planners of Canada"
        lead={`${site.fullName} was founded in ${site.since} by Brian Hill. Today ARPC is building a Canada-wide network: training appraisers, mentoring them through their first reports and supporting them as they grow.`}
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-navy-900">Why ARPC exists</h2>
        <div className="mt-4 space-y-4 leading-7 text-slate-700">
          <p>
            Strata and condominium owners across Canada rely on reserve fund studies to plan for roofs, envelopes,
            elevators and everything else that wears out. There aren&apos;t enough trained planners to meet the demand,
            and quality varies from one report to the next.
          </p>
          <p>
            Appraisers already have most of the skills the work needs. ARPC gives them the rest: training, software,
            templates, a mentor, and a path to the Certified Reserve Planner designation.
          </p>
        </div>
      </section>

      <section className="bg-sky-50/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Founder and mentor</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">{founder.name}</h2>
            <p className="mt-1 font-medium text-navy-700">{founder.designations}</p>
            <p className="mt-4 leading-7 text-slate-700">
              Brian has appraised property since 1986 and prepared depreciation reports since 2012. He taught in
              CNAREA&apos;s Designated Reserve Planner program and serves on the Standards Committee and Board of the
              International Capital Budgeting Institute.
            </p>
          </div>
          <ul className="space-y-2 self-center rounded-2xl bg-white p-6 text-slate-700 ring-1 ring-brand-100">
            {founder.highlights.map((h) => (
              <li key={h} className="flex gap-2 leading-7">
                <span className="text-brand-600">✓</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-navy-900">Sister companies</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <a href={dhgLink("about-family")} className="group rounded-2xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
            <p className="text-lg font-semibold text-navy-900 group-hover:text-brand-600">DreamHomeGroup.ca →</p>
            <p className="mt-2 leading-7 text-slate-700">
              Brian&apos;s appraisal and depreciation report firm in BC, and ARPC&apos;s first member and mentor firm.
            </p>
          </a>
          <a href={cwgLink("about-family")} className="group rounded-2xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
            <p className="text-lg font-semibold text-navy-900 group-hover:text-brand-600">Condo Wise Guys →</p>
            <p className="mt-2 leading-7 text-slate-700">Strata document reviews and guides for BC buyers and councils.</p>
          </a>
        </div>
      </section>

      <RegisterBand />
    </>
  );
}
