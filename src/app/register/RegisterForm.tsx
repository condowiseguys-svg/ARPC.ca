"use client";

import { startTransition, useActionState, useState } from "react";
import { registerInterest } from "./actions";
import { PROVINCES, ROLES, type RegisterState } from "./types";

const input =
  "mt-1 block w-full rounded-lg border-0 px-3 py-2.5 text-slate-900 ring-1 ring-slate-300 focus:ring-2 focus:ring-brand-600";

export function RegisterForm({ defaultRole = "" }: { defaultRole?: string }) {
  const [state, action, pending] = useActionState<RegisterState, FormData>(registerInterest, {});
  const [role, setRole] = useState(defaultRole);
  const appraiser = role === ROLES[0];

  if (state.ok) {
    return (
      <div className="rounded-xl bg-green-50 p-6 ring-1 ring-green-200">
        <h2 className="text-xl font-semibold text-navy-900">Thanks, you&apos;re registered.</h2>
        <p className="mt-2 leading-7 text-slate-700">Brian will be in touch by email with the details.</p>
        {state.ref && <p className="mt-3 text-xs text-slate-500">Reference: {state.ref}</p>}
      </div>
    );
  }

  return (
    <form
      // Submitted by hand so the visitor's typing is kept if an error shows.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-5"
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <input name="hp_field" tabIndex={-1} autoComplete="new-password" defaultValue="" />
      </div>
      <label className="block text-sm font-medium text-slate-700">
        I am *
        <select name="role" required value={role} onChange={(e) => setRole(e.target.value)} className={input}>
          <option value="" disabled>Choose one</option>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Name *
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Email *
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={input} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Province *
          <select name="province" required defaultValue="" className={input}>
            <option value="" disabled>Choose one</option>
            {PROVINCES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
          City or region
          <input name="city" placeholder="e.g. Calgary, Fraser Valley" className={input} />
        </label>
        {appraiser && (
          <>
            <label className="block text-sm font-medium text-slate-700">
              Your designations and association
              <input name="designations" placeholder="e.g. DAR, CNAREA" className={input} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Years appraising
              <input name="years" inputMode="numeric" className={input} />
            </label>
          </>
        )}
      </div>
      <label className="block text-sm font-medium text-slate-700">
        {appraiser ? "Anything you'd like us to know?" : "How can we help?"}
        <textarea name="message" rows={5} className={input} />
      </label>
      {state.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800 ring-1 ring-red-200">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-500 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Register"}
      </button>
      <p className="text-xs leading-5 text-slate-500">
        No obligation. We use your details only to reply and send you information about ARPC. See our{" "}
        <a href="/privacy" className="underline">privacy page</a>.
      </p>
    </form>
  );
}
