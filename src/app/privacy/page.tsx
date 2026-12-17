import type { Metadata } from "next";
import { addressLine, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How ARPC.ca handles the information you send us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-16 leading-8 text-slate-700 sm:px-6">
        <h1 className="text-4xl font-bold tracking-tight text-navy-900">Privacy</h1>
        <p>
          When you register your interest, we receive the details you enter: your name, email, phone number, province
          and anything you tell us about your experience or your strata. We use them only to reply to you and to send
          you information about ARPC.
        </p>
        <p>
          Your message is delivered to us by email through our email provider. We don&apos;t sell or share your
          information, and we don&apos;t add you to a mailing list unless you ask us to.
        </p>
        <p>
          We handle personal information in line with Canadian privacy law, including British Columbia&apos;s Personal Information Protection Act.
          To see, correct or delete the information we hold about you, contact us at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">{site.email}</a> or by mail at{" "}
          {addressLine}.
        </p>
      </div>
    </section>
  );
}
