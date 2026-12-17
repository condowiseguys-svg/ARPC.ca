import Link from "next/link";

export function RegisterBand() {
  return (
    <section className="bg-brand-600">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Now taking registrations for the first training group.</h2>
          <p className="mt-2 text-brand-100">Register your interest and we&apos;ll send you the details, with no obligation.</p>
        </div>
        <Link href="/register" className="rounded-lg bg-white px-6 py-3 font-semibold text-brand-600 hover:bg-brand-100">
          Register your interest
        </Link>
      </div>
    </section>
  );
}
