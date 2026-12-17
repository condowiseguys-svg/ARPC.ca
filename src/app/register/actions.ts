"use server";

import { emailConfigured, sendEmail } from "@/lib/email";
import { site } from "@/lib/site";
import { PROVINCES, ROLES, type RegisterState } from "./types";

const FIELDS = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["role", "I am"],
  ["province", "Province"],
  ["city", "City or region"],
  ["designations", "Designations and association"],
  ["years", "Years appraising"],
  ["message", "Message"],
] as const;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function registerInterest(_prev: RegisterState, form: FormData): Promise<RegisterState> {
  // Spam trap: a hidden field people never see.
  if (String(form.get("hp_field") ?? "").trim()) {
    console.warn("register form: blocked as spam (hidden field filled)");
    return { error: `We couldn't send that (code H). Please email ${site.email} or call ${site.phone}.` };
  }

  const values = Object.fromEntries(
    FIELDS.map(([key]) => [key, String(form.get(key) ?? "").trim().slice(0, key === "message" ? 4000 : 200)]),
  ) as Record<(typeof FIELDS)[number][0], string>;

  if (!values.name) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return { error: "Please enter a valid email address." };
  if (!ROLES.includes(values.role as (typeof ROLES)[number])) return { error: "Please tell us who you are." };
  if (!PROVINCES.includes(values.province as (typeof PROVINCES)[number])) return { error: "Please choose your province." };

  if (!emailConfigured()) {
    return { error: `Our form isn't connected yet. Please email ${site.email} or call ${site.phone}.` };
  }

  const rows = FIELDS.filter(([key]) => values[key]);
  let ref = "";
  try {
    ref = await sendEmail({
      to: process.env.QUOTE_TO?.trim() || site.email,
      replyTo: values.email,
      subject: `ARPC registration: ${values.role.split(" ")[0]} – ${values.name}, ${values.province}`,
      text: rows.map(([key, label]) => `${label}: ${values[key]}`).join("\n") + "\n\nReply to this email to answer them directly.",
      html:
        `<h2 style="font-family:sans-serif">New registration from arpc.ca</h2><table style="font-family:sans-serif;border-collapse:collapse">` +
        rows
          .map(
            ([key, label]) =>
              `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#555"><b>${label}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escape(values[key])}</td></tr>`,
          )
          .join("") +
        `</table><p style="font-family:sans-serif;color:#555">Reply to this email to answer them directly.</p>`,
    });
  } catch (e) {
    console.error("register form: email failed", e);
    return { error: `Sorry, that didn't go through. Please email ${site.email} or call ${site.phone}.` };
  }
  console.log("register form: emailed", values.role, ref);
  return { ok: true, ref: ref.slice(0, 8) };
}
