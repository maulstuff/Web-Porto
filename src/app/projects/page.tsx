import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectsArchiveClient from "@/components/ProjectsArchiveClient";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore selected UI/UX design projects and case studies by ${PERSON_NAME} (${SITE_NAME}).`,
  alternates: absoluteUrl("/projects")
    ? { canonical: absoluteUrl("/projects") }
    : undefined,
};

export default function ProjectsPage() {
  return (
    <main>
      <SiteHeader />

      <div className="m-main-curtain">
        <div className="marble-container m-inner-page">
          <header className="m-inner-hero">
            <p className="m-eyebrow">( · Portfolio · )</p>
            <h1>
              Selected work <span className="m-hero__italic">that</span> feels
              clear &amp; purposeful.
            </h1>
            <p>
              Websites, corporate platforms, e-commerce storefronts, and SaaS
              product concepts crafted from research through final interface.
            </p>
          </header>

          <ProjectsArchiveClient />
        </div>
      </div>

      <SiteFooter showCta />
    </main>
  );
}
