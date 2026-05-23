/**
 * Single source of truth for business facts that appear across the site.
 * Update here once branding/contact info is finalized — pages read from
 * this file rather than hard-coding strings.
 */
export const site = {
  // TODO: replace placeholder business identity once provided.
  name: "Wasatch Handyman Co.",
  tagline: "Trusted handyman services across the Wasatch Front",
  shortDescription:
    "Licensed, insured handyman services for homeowners in Salt Lake, Utah, and Davis counties. Honest quotes, clean job sites, work that lasts.",

  contact: {
    phone: "(801) 555-0123",
    phoneHref: "tel:+18015550123",
    email: "hello@example.com",
    emailHref: "mailto:hello@example.com",
  },

  // Primary service area — used on the hero, footer, and local SEO schema.
  serviceArea: {
    region: "Wasatch Front, Utah",
    cities: [
      "Salt Lake City",
      "Sandy",
      "Draper",
      "South Jordan",
      "West Jordan",
      "Lehi",
      "American Fork",
      "Provo",
      "Bountiful",
      "Layton",
    ],
  },

  hours: [
    { day: "Mon–Fri", hours: "7:00 AM – 6:00 PM" },
    { day: "Sat", hours: "8:00 AM – 2:00 PM" },
    { day: "Sun", hours: "Closed" },
  ],

  social: {
    // Fill in once accounts are live.
    google: "",
    facebook: "",
    instagram: "",
  },
} as const;

export type SiteConfig = typeof site;
