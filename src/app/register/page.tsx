import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = {
  title: "Register your interest",
  description: "Register your interest in ARPC's reserve planner training program, or ask about reserve planning for your strata.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Register"
        title="Register your interest"
        lead="Appraisers: we'll send you the program details and agreement when the first training group opens. Strata councils: tell us where you are and we'll connect you with a planner."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr]">
        <RegisterForm />
        <aside className="space-y-4 self-start rounded-2xl bg-sky-50 p-6 text-slate-700 ring-1 ring-brand-100">
          <p className="font-semibold text-navy-900">Prefer to talk?</p>
          <p>
            <a href={site.phoneHref} className="font-semibold text-brand-600">{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">{site.email}</a>
          </p>
          <p className="text-sm leading-6">Brian Hill, CRP, answers every registration personally.</p>
        </aside>
      </section>
    </>
  );
}
