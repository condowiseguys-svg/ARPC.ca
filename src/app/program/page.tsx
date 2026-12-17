import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProgramFlow } from "@/components/ProgramFlow";
import { RegisterBand } from "@/components/RegisterBand";

export const metadata: Metadata = {
  title: "Reserve planner training program",
  description:
    "How ARPC trains appraisers to prepare reserve fund studies and depreciation reports: training, mentored reports, growing fee share at 25 and 50 reports, and a path to the CRP designation.",
};

const gets = [
  "A training program, report templates and checklists",
  "Professional reserve planning software, under ARPC's licence",
  "Leads and referrals from ARPC, DreamHomeGroup.ca and Condo Wise Guys",
  "Quality review and mentoring by a Certified Reserve Planner",
  "Member pricing on strata guides and manuals, and possible group E&O rates",
];

const commits = [
  "Complete the ARPC training and pass its assessment before taking clients",
  "Earn the CRP designation within the time set in your agreement",
  "Follow ARPC standards and the legislation in each province you work in",
  "Carry your own errors and omissions (E&O) insurance",
  "Keep ARPC data, templates and training materials confidential",
];

export default function ProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="For appraisers"
        title="How the ARPC program works"
        lead="You already know how to inspect and value buildings. ARPC teaches you to plan for their repair and replacement, walks beside you through your first reports, and gives you a clear path to the Certified Reserve Planner (CRP) designation."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-navy-900">Six steps to your own practice</h2>
        <div className="mt-8">
          <ProgramFlow />
        </div>
      </section>

      <section className="bg-sky-50/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-7 ring-1 ring-brand-100">
            <h2 className="text-2xl font-bold text-navy-900">What you get</h2>
            <ul className="mt-4 space-y-2 leading-7 text-slate-700">
              {gets.map((g) => (
                <li key={g} className="flex gap-2"><span className="text-brand-600">✓</span>{g}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-7 ring-1 ring-brand-100">
            <h2 className="text-2xl font-bold text-navy-900">What you commit to</h2>
            <ul className="mt-4 space-y-2 leading-7 text-slate-700">
              {commits.map((c) => (
                <li key={c} className="flex gap-2"><span className="text-brand-600">•</span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-navy-900">Good to know</h2>
        <div className="mt-4 space-y-4 leading-7 text-slate-700">
          <p>
            <strong className="text-navy-900">You work as an independent contractor.</strong> It&apos;s your own business,
            with your own tools and hours. While you&apos;re in the mentored stage, ARPC signs the client contract and bills
            the client, and pays you your share of each report.
          </p>
          <p>
            <strong className="text-navy-900">Your share grows with experience.</strong> It increases after 25 completed
            reports and again after 50. The exact shares, the time allowed to earn the CRP and any training fee are set out
            in the agreement we send to registered candidates.
          </p>
          <p>
            <strong className="text-navy-900">Who signs the report.</strong> Provinces set out who may prepare these
            reports. In BC, for example, a qualified person such as a CRP must sign. Until you hold your own CRP, your
            reports are reviewed and signed by an ARPC Certified Reserve Planner.
          </p>
          <p>
            <strong className="text-navy-900">Who can apply.</strong> We&apos;re starting with members of the Canadian
            National Association of Real Estate Appraisers (CNAREA). Other designated appraisers are welcome to register.
          </p>
        </div>
      </section>

      <RegisterBand />
    </>
  );
}
