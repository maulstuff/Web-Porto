import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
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

  const title = `${project.title} — Case Study`;
  const description = project.intro;
  const canonical = absoluteUrl(`/projects/${slug}`);
  const shareImage = absoluteUrl("/opengraph-image") ?? "/opengraph-image";

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "article",
      title: `${title} — ${SITE_NAME}`,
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
      title: `${title} — ${SITE_NAME}`,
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
      <main className="m-detail-page">
        <div className="m-detail-fixed-controls">
          <Link
            href="/#portfolio"
            className="m-square-btn"
            aria-label="Back to portfolio"
          >
            <X size={18} />
          </Link>
        </div>
        <div className="m-detail-header">
          <p className="m-eyebrow">( 404 )</p>
          <h1>Project not found</h1>
          <Link href="/#portfolio" className="m-btn">
            Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  const { next } = getAdjacentProjects(project.slug);

  return (
    <main className="m-detail-page">
      {/* Exact Marble Fixed Top-Right Next & Close Square Controls */}
      <div className="m-detail-fixed-controls">
        <Link
          href={`/projects/${next.slug}`}
          className="m-square-btn"
          aria-label={`Next project: ${next.title}`}
          title={`Next: ${next.title}`}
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
        <p className="m-eyebrow">( {project.number} · {project.category} )</p>
        <h1>{project.title}</h1>
        <p>{project.intro}</p>

        <div className="m-detail-meta">
          <span>
            Year<strong>{project.year}</strong>
          </span>
          <span>
            Role<strong>{project.role}</strong>
          </span>
          <span>
            Timeline<strong>{project.timeline}</strong>
          </span>
        </div>
      </header>

      <div className="m-detail-media-stack">
        <div className="m-detail-hero-img">
          <Image
            src={imageUrl(project.image, 1800, 90)}
            alt={project.alt}
            fill
            priority
            sizes="(max-width: 809px) 100vw, 1250px"
          />
        </div>

        <section className="m-detail-story">
          <p className="m-eyebrow">( Challenge )</p>
          <div>
            <h2>{project.challenge}</h2>
          </div>
        </section>

        <section className="m-detail-story">
          <p className="m-eyebrow">( Approach )</p>
          <div>
            <h2>Thoughtful structure &amp; visual clarity.</h2>
            <p>{project.approach}</p>
          </div>
        </section>

        <section className="m-detail-story">
          <p className="m-eyebrow">( Outcomes )</p>
          <ul className="m-detail-outcomes">
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </section>

        <section className="m-detail-gallery-list" aria-label={`${project.title} visual gallery`}>
          {project.gallery.map((plate, index) => (
            <figure key={`${plate.id}-${index}`} className="m-detail-plate">
              <div className="m-detail-plate__frame">
                <Image
                  src={imageUrl(plate.id, 1600, 88)}
                  alt={`${project.title} — ${plate.title}`}
                  fill
                  sizes="(max-width: 809px) 100vw, 1250px"
                />
              </div>
              <figcaption>
                <span>{plate.title} — {plate.description}</span>
                <span>0{index + 1} / 0{project.gallery.length}</span>
              </figcaption>
            </figure>
          ))}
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
          <Link href={`/projects/${next.slug}`} className="m-btn">
            <span>Next: {next.title}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
}
