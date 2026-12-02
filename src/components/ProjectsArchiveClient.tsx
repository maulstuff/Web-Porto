"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  imageUrl,
  type ProjectFilterGroup,
} from "@/data/portfolio";
import MotionReveal from "@/components/MotionReveal";

const FILTERS: ProjectFilterGroup[] = [
  "All",
  "Web & Architecture",
  "Agency & Brand",
  "Industrial & B2B",
  "E-Commerce",
];

export default function ProjectsArchiveClient() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  return (
    <>
      <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
        {FILTERS.map((filter) => {
          const count =
            filter === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.filterGroup === filter).length;
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              className={`filter-pill${active ? " is-active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter} ({count})
            </button>
          );
        })}
      </div>

      <div className="archive-grid">
        {filtered.map((project, index) => (
          <MotionReveal key={project.slug} delay={index * 0.04}>
            <article className="project-card">
              <Link
                href={`/projects/${project.slug}`}
                className="project-card__media"
                aria-label={`View ${project.title} case study`}
              >
                <Image
                  src={imageUrl(project.image, 1300)}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 48vw"
                />
                <span className="project-card__scrim" aria-hidden="true" />
                <span className="project-card__hover-pill" aria-hidden="true">
                  View case study <ArrowUpRight size={13} />
                </span>
              </Link>

              <div className="project-card__meta">
                <div className="project-card__top-meta">
                  <span className="project-card__num">{project.number}.</span>
                  <span className="project-card__category">
                    {project.category}
                  </span>
                </div>

                <div className="project-card__title-row">
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="project-card__title">{project.title}</h2>
                  </Link>
                  <span className="project-card__year">{project.year}</span>
                </div>

                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__deliverables">
                  {project.deliverables.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>

      <MotionReveal>
        <section className="concept-spotlight" aria-label="Featured concept study">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              CONCEPT EXPLORATION
            </span>
            <h2>Dashboard Workflow Concept Case Study</h2>
            <p>
              An independent product-design deep dive exploring clearer
              information hierarchy, task visibility, and low-friction daily
              workflows inside complex SaaS dashboards.
            </p>
            <Link href="/case-study" className="btn-pill btn-pill--dark">
              <span>Read Concept Study</span>
              <span className="btn-pill__icon">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="concept-spotlight__media">
            <Image
              src={imageUrl("photo-1498050108023-c5249f4df085", 1200)}
              alt="Workspace laptop representing the dashboard UX concept"
              fill
              sizes="(max-width: 860px) 100vw, 42vw"
            />
          </div>
        </section>
      </MotionReveal>
    </>
  );
}
