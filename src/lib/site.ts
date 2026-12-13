const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://tokojayaberkah.id";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
