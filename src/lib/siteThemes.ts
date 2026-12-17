export const SITE_COLORS = [
  { id: "purple", label: "Purple", value: "#5b2fff" },
  { id: "charcoal", label: "Charcoal", value: "#0a0a0a" },
  { id: "orange", label: "Orange", value: "#ff5a0a" },
  { id: "red", label: "Red", value: "#e5271f" },
] as const;

export const SITE_FONTS = [
  { id: "geist", label: "Geist", family: "var(--font-geist), sans-serif" },
  { id: "figtree", label: "Figtree", family: "var(--font-figtree), sans-serif" },
  { id: "dm-sans", label: "DM Sans", family: "var(--font-dm-sans), sans-serif" },
  { id: "urbanist", label: "Urbanist", family: "var(--font-urbanist), sans-serif" },
] as const;

export type SiteColorId = (typeof SITE_COLORS)[number]["id"];
export type SiteFontId = (typeof SITE_FONTS)[number]["id"];
