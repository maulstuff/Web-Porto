import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectsArchiveClient from "@/components/ProjectsArchiveClient";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore selected UI/UX design case studies, corporate websites, agency builds, and e-commerce projects by ${PERSON_NAME} (${SITE_NAME}).`,
  alternates: absoluteUrl("/projects")
    ? { canonical: absoluteUrl("/projects") }
    : undefined,
};

export default function ProjectsPage() {
  return (
    <main>
      <SiteHeader variant="light" />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            PORTFOLIO ARCHIVE
          </span>
          <h1>
            Selected work crafted for <span>clarity & impact.</span>
          </h1>
          <p className="page-hero__lead">
            A curated collection of digital products, corporate platforms,
            agency websites, and e-commerce experiences designed from problem
            framing through final UI.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ProjectsArchiveClient />
        </div>
      </section>

      <SiteFooter showCta />
    </main>
  );
}
