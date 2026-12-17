/**
 * Details used across ARPC.ca. Keep phone, email and address here so every page says the same thing.
 */
export const site = {
  name: "ARPC.ca",
  fullName: "Associated Reserve Planners of Canada Inc.",
  shortName: "ARPC",
  domain: "arpc.ca",
  url: "https://www.arpc.ca",
  phone: "(250) 860-4400",
  phoneHref: "tel:+12508604400",
  /** Shown on the site. Form messages go to QUOTE_TO (Vercel setting), or this address if that isn't set. */
  email: "info@arpc.ca",
  mailingAddress: {
    street: "9-3151 Lakeshore Road, #199",
    city: "Kelowna",
    region: "BC",
    postalCode: "V1W 3S9",
  },
  since: 2013,
};

export const addressLine = `${site.mailingAddress.street}, ${site.mailingAddress.city}, ${site.mailingAddress.region} ${site.mailingAddress.postalCode}`;

/** Links to the sister sites, tagged so Brian can see in their analytics that the visit came from ARPC.ca. */
function tagged(base: string, placement: string, path: string) {
  return `${base}${path}?utm_source=arpc&utm_medium=referral&utm_campaign=${encodeURIComponent(placement)}`;
}
export const dhgLink = (placement: string, path = "/") => tagged("https://dreamhomegroup.ca", placement, path);
export const cwgLink = (placement: string, path = "/") => tagged("https://condowiseguys.com", placement, path);

export const founder = {
  name: "Brian A. Hill",
  designations: "B.Comm., DAR, DRP, CRP",
  highlights: [
    "Appraiser since 1986 and reserve planner since 2012",
    "CRP (Certified Reserve Planner), Real Estate Institute of Canada",
    "DAR and DRP, Canadian National Association of Real Estate Appraisers (CNAREA)",
    "Instructor, CNAREA DRP program, 2012 to 2015",
    "Standards Committee member and Board member, International Capital Budgeting Institute (ICBI)",
    "President, Associated Reserve Planners of Canada Inc., 2013 to present",
    "President, DreamHomeGroup.ca – Real Property Solutions",
  ],
};

/**
 * The program, step by step. Fee shares are deliberately not published until the agreements
 * have been reviewed by a lawyer; the milestones (25 and 50 reports) are.
 */
export const programSteps = [
  {
    n: 1,
    title: "Register your interest",
    when: "Today",
    body: "Tell us about your appraisal experience and where you work. We're starting with CNAREA appraisers, and other designated appraisers are welcome to register.",
  },
  {
    n: 2,
    title: "Complete ARPC training",
    when: "Before your first client",
    body: "Online modules plus field mentoring: inspections, component inventories, cost and life estimates, funding plans and report writing. You pass the ARPC assessment before taking on clients.",
  },
  {
    n: 3,
    title: "Mentored reports",
    when: "From your first report",
    body: "You find the clients, inspect, enter the data and draft the report. ARPC signs the client contract, a CRP reviews and signs every report, and you are paid for each one.",
  },
  {
    n: 4,
    title: "Experienced planner",
    when: "After 25 completed reports",
    body: "Your share of each fee goes up. You need less review, and you keep building your own client base.",
  },
  {
    n: 5,
    title: "Senior planner",
    when: "After 50 completed reports",
    body: "Your share goes up again. You're working toward, or already hold, your own CRP designation.",
  },
  {
    n: 6,
    title: "Earn your CRP, then choose",
    when: "Once you qualify",
    body: "Once you hold the CRP, you can stay with ARPC as a senior planner, or go independent under your own business name as an ARPC member.",
  },
];

export const paths = [
  {
    title: "Stay as a senior planner",
    points: [
      "ARPC keeps the client contracts, quality review and paperwork",
      "You keep the largest share of each fee",
      "Leads from ARPC, DreamHomeGroup.ca and Condo Wise Guys",
    ],
  },
  {
    title: "Go independent as an ARPC member",
    points: [
      "Your own business name and your own clients",
      "Flat annual dues, never a percentage of your fees",
      "Directory listing, standards, continuing education, referrals and \"ARPC Member\" status",
    ],
  },
];

export const standards = [
  { name: "ICBI reserve study standards", by: "International Capital Budgeting Institute" },
  { name: "USPAP", by: "As adopted by CNAREA for its members' work" },
  { name: "CRP standards and Code of Professional Standards", by: "Real Estate Institute of Canada (REIC)" },
  { name: "Provincial legislation", by: "For each province served, such as BC's Strata Property Act and Regulation" },
  { name: "The ARPC report checklist", by: "Built around all of the above, with a CRP review of every mentored report" },
];
