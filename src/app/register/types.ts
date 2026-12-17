export const ROLES = [
  "Appraiser interested in the training program",
  "Strata council or condo board member",
  "Property manager",
  "Something else",
] as const;

export const PROVINCES = [
  "British Columbia",
  "Alberta",
  "Saskatchewan",
  "Manitoba",
  "Ontario",
  "Quebec",
  "New Brunswick",
  "Nova Scotia",
  "Prince Edward Island",
  "Newfoundland and Labrador",
  "Yukon, NWT or Nunavut",
] as const;

export type RegisterState = { ok?: boolean; error?: string; ref?: string };
