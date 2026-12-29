export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "TIME PY TRAVEL",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || (process.env.NODE_ENV === "development" ? "http://localhost:3000" : undefined),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  // Set a public WhatsApp number in international format without the leading +.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
};
