import Image from "next/image";
import Link from "next/link";
import { ProgramFlow } from "@/components/ProgramFlow";
import { RegisterBand } from "@/components/RegisterBand";
import { cwgLink, dhgLink, founder, standards } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Associated Reserve Planners of Canada</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-navy-900 md:text-5xl">
              Reserve planners, trained to one standard, across Canada.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              ARPC trains appraisers to prepare reserve fund studies and depreciation reports, then supports them with
              mentoring, quality review and referrals. Strata councils get reports that follow recognized standards,
              reviewed by a Certified Reserve Planner.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/program" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-500">
                I&apos;m an appraiser
              </Link>
              <Link
                href="/strata-councils"
                className="rounded-lg bg-white px-5 py-3 font-semibold text-navy-900 ring-1 ring-brand-300 hover:bg-sky-50"
              >
                I&apos;m on a strata council
              </Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <Image src="/mark.png" alt="" width={256} height={256} priority className="w-56 md:w-72" />
          </div>
        </div>
      </section>

      {/* Two audiences */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl p-7 ring-1 ring-slate-200">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">For appraisers</p>
            <h2 className="mt-2 text-2xl font-bold text-navy-900">Add reserve planning to your practice</h2>
            <p className="mt-3 leading-7 text-slate-700">
              Learn the work with a mentor beside you. You find the clients and prepare the reports; ARPC provides the
              training, the software, the contracts and a CRP review of every report until you hold your own
              designation.
            </p>
            <Link href="/program" className="mt-4 inline-block font-semibold text-brand-600 hover:underline">
              See how the program works →
            </Link>
          </div>
          <div className="rounded-2xl p-7 ring-1 ring-slate-200">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">For strata councils</p>
            <h2 className="mt-2 text-2xl font-bold text-navy-900">A planner you can rely on</h2>
            <p className="mt-3 leading-7 text-slate-700">
              Every ARPC report follows the same standards and checklist, and mentored reports are reviewed and signed by
              a Certified Reserve Planner. You get a clear funding plan your owners can understand.
            </p>
            <Link href="/strata-councils" className="mt-4 inline-block font-semibold text-brand-600 hover:underline">
              What ARPC means for your strata →
            </Link>
          </div>
        </div>
      </section>

      {/* Program flow */}
      <section className="bg-sky-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">The program</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">From appraiser to Certified Reserve Planner</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">
            Six steps. Your share of each fee grows as you complete reports, and once you earn your CRP you choose how
            you want to work.
          </p>
          <div className="mt-8">
            <ProgramFlow compact />
          </div>
          <Link href="/program" className="mt-6 inline-block font-semibold text-brand-600 hover:underline">
            Each step explained →
          </Link>
        </div>
      </section>

      {/* Standards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Standards</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">One standard for every report</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {standards.map((s) => (
            <div key={s.name} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <p className="font-semibold leading-snug text-navy-900">{s.name}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{s.by}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mentor */}
      <section className="bg-sky-50/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Your mentor</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
              {founder.name}, {founder.designations}
            </h2>
            <p className="mt-3 leading-7 text-slate-700">
              Brian founded ARPC in 2013 and helped build CNAREA&apos;s Designated Reserve Planner program. ARPC brings
              that training back, with a mentor and a path to the CRP.
            </p>
            <Link href="/about" className="mt-4 inline-block font-semibold text-brand-600 hover:underline">
              About ARPC and Brian →
            </Link>
          </div>
          <ul className="space-y-2 self-center text-slate-700">
            {founder.highlights.slice(0, 5).map((h) => (
              <li key={h} className="flex gap-2 leading-7">
                <span className="text-brand-600">✓</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Family */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">The family</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">Part of a group that serves strata owners</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <a href={dhgLink("home-family")} className="group rounded-2xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
            <p className="text-lg font-semibold text-navy-900 group-hover:text-brand-600">DreamHomeGroup.ca →</p>
            <p className="mt-2 leading-7 text-slate-700">
              Depreciation reports, replacement cost appraisals and market value appraisals in BC since 2000. ARPC&apos;s
              founding member and mentor firm.
            </p>
          </a>
          <a href={cwgLink("home-family")} className="group rounded-2xl p-6 ring-1 ring-slate-200 hover:ring-brand-300">
            <p className="text-lg font-semibold text-navy-900 group-hover:text-brand-600">Condo Wise Guys →</p>
            <p className="mt-2 leading-7 text-slate-700">
              Plain-English reviews of strata documents for BC condo and townhouse buyers, plus guides for strata
              councils.
            </p>
          </a>
        </div>
      </section>

      <RegisterBand />
    </>
  );
}
