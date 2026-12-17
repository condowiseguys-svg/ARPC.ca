import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/program", label: "The program" },
  { href: "/strata-councils", label: "For strata councils" },
  { href: "/standards", label: "Standards" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="ARPC.ca home">
          <Image
            src="/logo.png"
            alt="ARPC.ca – Associated Reserve Planners of Canada"
            width={2124}
            height={484}
            className="h-11 w-auto sm:h-13 xl:h-14"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-slate-700 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-600">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/register"
            className="hidden rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500 sm:block"
          >
            Register your interest
          </Link>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 ring-1 ring-slate-300 [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white p-2 text-sm shadow-xl ring-1 ring-slate-200">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50">
                  {l.label}
                </Link>
              ))}
              <Link href="/register" className="mt-1 block rounded-lg bg-brand-600 px-3 py-2 text-center font-semibold text-white">
                Register your interest
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
