export const SITE_NAME = "Amertha";
export const SITE_HANDLE = "MLSTVFF";
export const PERSON_NAME = "Maulana Akbar Kusuma";
export const PERSON_ROLE = "UI/UX & Product Designer";
export const PERSON_LOCATION = "Jakarta, Indonesia";
export const CONTACT_EMAIL = "mlstvff1@gmail.com";
export const CV_PATH = "/CV - Maulana Akbar Kusuma 2026 - English.pdf";

export const SITE_DESCRIPTION =
  "Amertha is the UI/UX and product design portfolio of Maulana Akbar Kusuma — crafting clear, human-centered websites, mobile apps, dashboards, and design systems from Indonesia.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://www.mlstvff.my.id";

export function absoluteUrl(path = "/") {
  if (!SITE_URL) return undefined;
  return new URL(path, `${SITE_URL}/`).toString();
}
