import Image from "next/image";
import Link from "next/link";
import { addressLine, cwgLink, dhgLink, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-silver-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Image src="/mark.png" alt="" width={56} height={56} loading="eager" className="rounded-lg bg-white p-1" />
          <p className="mt-3 font-semibold text-white">{site.fullName}</p>
          <p className="mt-2 text-sm leading-6">Training and supporting reserve planners across Canada.</p>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">ARPC</p>
          <Link href="/program" className="block hover:text-white">How the program works</Link>
          <Link href="/strata-councils" className="block hover:text-white">For strata councils</Link>
          <Link href="/standards" className="block hover:text-white">Our standards</Link>
          <Link href="/about" className="block hover:text-white">About</Link>
          <Link href="/register" className="block hover:text-white">Register your interest</Link>
          <Link href="/privacy" className="block hover:text-white">Privacy</Link>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">Contact</p>
          <a href={site.phoneHref} className="block hover:text-white">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="block hover:text-white">{site.email}</a>
          <p className="leading-6">Mailing address: {addressLine}</p>
        </div>
        <div className="text-sm leading-7">
          <p className="font-semibold text-white">Sister companies</p>
          <a href={dhgLink("footer")} className="block font-semibold text-brand-100 hover:text-white">DreamHomeGroup.ca</a>
          <p className="leading-6">Depreciation reports and appraisals in BC. ARPC&apos;s founding member and mentor.</p>
          <a href={cwgLink("footer")} className="mt-3 block font-semibold text-brand-100 hover:text-white">Condo Wise Guys</a>
          <p className="leading-6">Strata document reviews for BC condo and townhouse buyers.</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-5 text-silver-200/80 sm:px-6">
          © {new Date().getFullYear()} {site.fullName}
        </p>
      </div>
    </footer>
  );
}
