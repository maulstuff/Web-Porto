import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { PROJECTS, imageUrl } from "@/data/portfolio";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

const HERO_IMAGE_ID = "photo-1498050108023-c5249f4df085";

export const metadata: Metadata = {
  title: "Dashboard Concept Case Study",
  description: `A UI/UX dashboard concept exploring clearer information hierarchy, task visibility, and focused digital workflows by ${PERSON_NAME}.`,
  alternates: absoluteUrl("/case-study")
    ? { canonical: absoluteUrl("/case-study") }
    : undefined,
  openGraph: {
    title: `Dashboard Concept Case Study — ${SITE_NAME}`,
    description:
      "Explore the thinking behind a dashboard concept focused on clarity, task visibility, and more intuitive workflows.",
    type: "article",
    url: absoluteUrl("/case-study"),
  },
};

const STAGES = [
  {
    number: "001",
    title: "Understand the challenge",
    body: "Dashboards quickly become hard to scan when every metric, task, and action competes for attention. The core question is how to help people immediately understand what matters and what needs action next.",
  },
  {
    number: "002",
    title: "Structure the information",
    body: "Group related metrics, establish clear typographic hierarchy, and give high-priority tasks a predictable home — making the next useful action effortless to identify without visual noise.",
  },
  {
    number: "003",
    title: "Design the interface",
    body: "Apply consistent spacing, component tokens, and restrained contrast to separate status, priority, and supporting context while keeping primary actions easy to reach.",
  },
  {
    number: "004",
    title: "Prototype & refine",
    body: "The next phase prototypes key task flows, validates scannability with representative users, and refines any areas where people hesitate or misread status indicators.",
  },
];

export default function CaseStudyPage() {
  const firstProject = PROJECTS[0];

  return (
    <main className="m-detail-page">
      <div className="m-detail-fixed-controls">
        <Link
          href={`/projects/${firstProject.slug}`}
          className="m-square-btn"
          aria-label={`Next project: ${firstProject.title}`}
          title={`Next: ${firstProject.title}`}
        >
          <ArrowRight size={17} />
        </Link>
        <Link
          href="/#portfolio"
          className="m-square-btn"
          aria-label="Close and return to portfolio"
          title="Close"
        >
          <X size={17} />
        </Link>
      </div>

      <header className="m-detail-header">
        <p className="m-eyebrow">( Concept Exploration · SaaS UX )</p>
        <h1>Dashboard Workflow Concept</h1>
        <p>
          An independent UX study exploring how tasks, priorities, and daily
          progress can be organized into a calmer, more scannable workspace.
        </p>

        <div className="m-detail-meta">
          <span>
            Role<strong>UI/UX Design</strong>
          </span>
          <span>
            Type<strong>Independent Concept</strong>
          </span>
          <span>
            Focus<strong>Information Hierarchy</strong>
          </span>
        </div>
      </header>

      <div className="m-detail-media-stack">
        <div className="m-detail-hero-img">
          <Image
            src={imageUrl(HERO_IMAGE_ID, 1800, 90)}
            alt="Workspace with laptop representing a digital dashboard concept"
            fill
            priority
            sizes="(max-width: 809px) 100vw, 1250px"
          />
        </div>

        <section className="m-detail-story">
          <p className="m-eyebrow">( Overview )</p>
          <div>
            <h2>Clarity should come before complexity.</h2>
            <p>
              This concept explores a familiar product-design problem:
              presenting dense operational information without overwhelming the
              person using it every day. Note: this is an independent concept
              exploration rather than a shipped product.
            </p>
          </div>
        </section>

        <section className="m-detail-story">
          <p className="m-eyebrow">( Design Process )</p>
          <ul className="m-detail-outcomes">
            {STAGES.map((stage) => (
              <li key={stage.number}>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 4 }}>
                  ( {stage.number} )
                </div>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{stage.title}</div>
                <div style={{ fontSize: 16, fontWeight: 300, color: "var(--ink-secondary)" }}>
                  {stage.body}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            paddingTop: 32,
            borderTop: "1px solid var(--divider)",
          }}
        >
          <Link href="/#portfolio" className="m-btn m-btn--outline">
            Back to Portfolio
          </Link>
          <Link href={`/projects/${firstProject.slug}`} className="m-btn">
            <span>Next: {firstProject.title}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
}
