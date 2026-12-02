import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionReveal from "@/components/MotionReveal";
import { imageUrl } from "@/data/portfolio";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

const HERO_IMAGE_ID = "photo-1498050108023-c5249f4df085";

export const metadata: Metadata = {
  title: "Dashboard Concept Case Study",
  description: `A UI/UX dashboard concept exploring clearer information hierarchy, task visibility, and focused digital workflows by ${PERSON_NAME}.`,
  alternates: absoluteUrl("/case-study")
    ? { canonical: absoluteUrl("/case-study") }
    : undefined,
  openGraph: {
    title: `Dashboard Concept Case Study | ${SITE_NAME}`,
    description:
      "Explore the thinking behind a dashboard concept focused on clarity, task visibility, and more intuitive workflows.",
    type: "article",
    url: absoluteUrl("/case-study"),
  },
};

const STAGES = [
  {
    number: "01",
    title: "Understand the challenge",
    body: "Dashboards quickly become difficult to scan when every metric, task, and action competes for attention. The core question is how to help people immediately understand what matters and what needs action next.",
    output: "Problem framing & information needs",
  },
  {
    number: "02",
    title: "Structure the information",
    body: "Group related metrics, establish clear typographic hierarchy, and give high-priority tasks a predictable home — making the next useful action effortless to identify without visual noise.",
    output: "Content hierarchy & workflow map",
  },
  {
    number: "03",
    title: "Design the interface",
    body: "Apply consistent spacing, component tokens, and restrained cobalt accents to separate status, priority, and supporting context while keeping core actions easy to reach.",
    output: "Dashboard interface concept",
  },
  {
    number: "04",
    title: "Prototype and refine",
    body: "The next phase prototypes key task flows, validates scannability with representative users, and refines any areas where people hesitate or misread status indicators.",
    output: "Validation & iteration plan",
  },
];

export default function CaseStudyPage() {
  return (
    <main>
      <SiteHeader variant="light" />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/projects">
              <ArrowLeft
                size={14}
                style={{ verticalAlign: "-2px", marginRight: 6 }}
              />
              Back to projects
            </Link>
            <span>/</span>
            <span>Concept Study</span>
          </nav>

          <span className="eyebrow" style={{ display: "inline-flex", marginBottom: 14 }}>
            <span className="eyebrow__dot" />
            FEATURED CASE STUDY · CONCEPT PROJECT
          </span>

          <h1>
            Making complex workflows feel <span>simple.</span>
          </h1>
          <p className="page-hero__lead">
            A dashboard UX concept exploring how tasks, priorities, and daily
            progress can be organized into a calmer, more legible workspace.
          </p>

          <div className="detail-meta-bar">
            <div>
              <span>Role</span>
              <strong>UI/UX Design</strong>
            </div>
            <div>
              <span>Project Type</span>
              <strong>Independent Concept</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>Information Hierarchy</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>Concept Exploration</strong>
            </div>
          </div>

          <div className="detail-cover">
            <Image
              src={imageUrl(HERO_IMAGE_ID, 1800, 90)}
              alt="Workspace with laptop representing a digital dashboard concept"
              fill
              priority
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      <div className="container">
        <MotionReveal>
          <section className="detail-story-row">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              01 / THE OVERVIEW
            </span>
            <div>
              <h2>Clarity should come before complexity.</h2>
              <p>
                This concept tackles a common SaaS product-design challenge:
                presenting dense operational data without overwhelming the
                person relying on it every day. The direction prioritizes
                scannability, visible task status, and predictable actions.
              </p>
              <p className="study-disclaimer">
                Note: This is an independent concept study rather than a shipped
                product. It outlines the UX rationale and proposed validation
                plan without claiming live production metrics.
              </p>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal>
          <section className="detail-story-row">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              02 / DESIGN PROCESS
            </span>
            <div>
              <h2 style={{ marginBottom: 24 }}>
                From problem framing to a calmer interface.
              </h2>
              <div className="study-stages">
                {STAGES.map((stage) => (
                  <article key={stage.number} className="study-stage">
                    <span className="study-stage__num">{stage.number}</span>
                    <div>
                      <h3>{stage.title}</h3>
                      <p>{stage.body}</p>
                    </div>
                    <div className="study-stage__output">
                      <span>Output</span>
                      <strong>{stage.output}</strong>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal>
          <section
            className="detail-story-row"
            style={{ borderBottom: 0 }}
          >
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              03 / NEXT ITERATION
            </span>
            <div>
              <h2>Good design keeps getting sharper.</h2>
              <p>
                Future iterations would test the information architecture and
                primary task workflows with target users, refining visual weight
                around what people need to inspect and act on most frequently.
              </p>
              <div className="home-about__actions" style={{ marginTop: 24 }}>
                <Link href="/projects" className="btn-pill btn-pill--dark">
                  <span>Explore More Projects</span>
                  <span className="btn-pill__icon">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link href="/contact" className="btn-pill btn-pill--outline">
                  <span>Discuss a Project</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        </MotionReveal>
      </div>

      <SiteFooter showCta />
    </main>
  );
}
