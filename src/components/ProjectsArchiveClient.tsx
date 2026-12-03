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
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          marginBottom: 40,
        }}
        role="tablist"
        aria-label="Filter projects"
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              className={active ? "m-btn" : "m-btn m-btn--outline"}
              onClick={() => setActiveFilter(filter)}
            >
              {active ? `( ${filter} )` : filter}
            </button>
          );
        })}
      </div>

      <div className="m-grid-stage">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="m-grid-card"
            aria-label={`Open ${project.title} case study`}
          >
            <Image
              src={imageUrl(project.image, 1200)}
              alt={project.alt}
              fill
              sizes="(max-width: 809px) 100vw, (max-width: 1199px) 48vw, 31vw"
            />
            <span className="m-grid-card__overlay">
              <span>
                <strong>{project.title}</strong>
                <span>
                  {project.category} · {project.year}
                </span>
              </span>
              <ArrowUpRight size={18} />
            </span>
          </Link>
        ))}

        {activeFilter === "All" && (
          <Link
            href="/case-study"
            className="m-grid-card"
            aria-label="Open Dashboard Concept Case Study"
          >
            <Image
              src={imageUrl("photo-1498050108023-c5249f4df085", 1200)}
              alt="Dashboard workflow UX concept workspace"
              fill
              sizes="(max-width: 809px) 100vw, (max-width: 1199px) 48vw, 31vw"
            />
            <span className="m-grid-card__overlay">
              <span>
                <strong>Dashboard Concept</strong>
                <span>SAAS UX CONCEPT · 2025</span>
              </span>
              <ArrowUpRight size={18} />
            </span>
          </Link>
        )}
      </div>
    </>
  );
}
