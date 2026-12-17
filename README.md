# ARPC.ca

Website for Associated Reserve Planners of Canada Inc. Next.js 15, Tailwind CSS v4, hosted on Vercel.
Same design family as dreamhomegroup.ca and condowiseguys.com.

## Settings (Vercel environment variables)

| Name | What it does |
| --- | --- |
| `RESEND_API_KEY` | Resend key used to email registrations |
| `QUOTE_FROM` | Optional. Sender address; defaults to `ARPC.ca <quotes@condowiseguys.com>` |
| `QUOTE_TO` | Optional. Where registrations go; defaults to info@arpc.ca |

## Editing

Most wording lives in `src/lib/site.ts`: contact details, the six program steps, the two paths after the CRP,
and the standards list.
