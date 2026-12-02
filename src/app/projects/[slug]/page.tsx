import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectGallery from "@/components/ProjectGallery";
import MotionReveal from "@/components/MotionReveal";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
  imageUrl,
} from "@/data/portfolio";
import { absoluteUrl, PERSON_NAME, SITE_NAME } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "This project page could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const title = `${project.title} — UI/UX Case Study`;
  const description = project.intro;
  const canonical = absoluteUrl(`/projects/${slug}`);
  const shareImage = absoluteUrl("/opengraph-image") ?? "/opengraph-image";

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "article",
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonical,
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: `${project.title} case study by ${PERSON_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [shareImage],
    },
  };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main>
        <SiteHeader variant="light" />
        <section className="project-not-found">
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            404 · PROJECT NOT FOUND
          </span>
          <h1>We couldn’t find that project.</h1>
          <Link href="/projects" className="btn-pill btn-pill--dark">
            <span>Browse All Projects</span>
            <span className="btn-pill__icon">
              <ArrowRight size={15} />
            </span>
          </Link>
        </section>
        <SiteFooter showCta={false} />
      </main>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <main>
      <SiteHeader variant="light" />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/projects">
              <ArrowLeft size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
              All projects
            </Link>
            <span>/</span>
            <span>{project.number}</span>
          </nav>

          <h1>{project.title}</h1>
          <p className="page-hero__lead">{project.intro}</p>

          <div className="detail-meta-bar">
            <div>
              <span>Year</span>
              <strong>{project.year}</strong>
            </div>
            <div>
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>
            <div>
              <span>Timeline</span>
              <strong>{project.timeline}</strong>
            </div>
            <div>
              <span>Discipline</span>
              <strong>{project.category}</strong>
            </div>
          </div>

          <div className="detail-deliverables" aria-label="Deliverables">
            {project.deliverables.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="detail-cover">
            <Image
              src={imageUrl(project.image, 1800, 90)}
              alt={project.alt}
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
              01 / THE CHALLENGE
            </span>
            <div>
              <h2>{project.challenge}</h2>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal>
          <section className="detail-story-row">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              02 / THE APPROACH
            </span>
            <div>
              <h2>Structured for clarity and intent.</h2>
              <p>{project.approach}</p>
            </div>
          </section>
        </MotionReveal>

        <MotionReveal>
          <section className="detail-story-row">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              03 / DESIGN HIGHLIGHTS
            </span>
            <div className="detail-highlights-grid">
              {project.highlights.map((item) => (
                <article key={item.label} className="detail-highlight-card">
                  <strong>{item.label}</strong>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>
        </MotionReveal>

        <MotionReveal>
          <section className="detail-story-row">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              04 / KEY OUTCOMES
            </span>
            <div className="detail-outcome-list">
              {project.outcomes.map((outcome) => (
                <div key={outcome} className="detail-outcome-item">
                  <span className="detail-outcome-item__icon" aria-hidden="true">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <strong>{outcome}</strong>
                </div>
              ))}
            </div>
          </section>
        </MotionReveal>

        <ProjectGallery projectTitle={project.title} images={project.gallery} />

        <nav className="project-pager" aria-label="Adjacent case studies">
          <Link href={`/projects/${prev.slug}`} className="project-pager__card">
            <span className="project-pager__label">
              <ArrowLeft size={13} /> Previous Project
            </span>
            <strong>{prev.title}</strong>
            <small>
              {prev.number} · {prev.category}
            </small>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="project-pager__card project-pager__card--next"
          >
            <span className="project-pager__label">
              Next Project <ArrowRight size={13} />
            </span>
            <strong>{next.title}</strong>
            <small>
              {next.number} · {next.category}
            </small>
          </Link>
        </nav>
      </div>

      <SiteFooter showCta />
    </main>
  );
}
