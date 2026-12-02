import type { Metadata } from "next";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact — ${PERSON_NAME}`,
  description: `Get in touch with ${PERSON_NAME} (${SITE_NAME}) for UI/UX design, website design, product design, and creative collaborations.`,
  alternates: absoluteUrl("/contact")
    ? { canonical: absoluteUrl("/contact") }
    : undefined,
  openGraph: {
    title: `Contact — ${PERSON_NAME} | ${SITE_NAME}`,
    description: `Discuss a UI/UX design project or creative collaboration with ${PERSON_NAME}.`,
    type: "website",
    url: absoluteUrl("/contact"),
  },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
