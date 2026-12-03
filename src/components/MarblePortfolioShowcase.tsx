"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, imageUrl } from "@/data/portfolio";

interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  year: string;
  href: string;
  image: string;
  alt: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  ...PROJECTS.map((p) => ({
    id: p.slug,
    title: p.title,
    category: p.category,
    year: p.year,
    href: `/projects/${p.slug}`,
    image: p.image,
    alt: p.alt,
  })),
  {
    id: "dashboard-concept",
    title: "Dashboard Concept",
    category: "SAAS UX CONCEPT",
    year: "2025",
    href: "/case-study",
    image: "photo-1498050108023-c5249f4df085",
    alt: "Dashboard workflow UX concept workspace",
  },
];

export default function MarblePortfolioShowcase() {
  const [mode, setMode] = useState<"ring" | "grid">("ring");
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const total = SHOWCASE_ITEMS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta > 44) prev();
    else if (delta < -44) next();
  };

  return (
    <section className="m-portfolio" id="portfolio">
      <div className="marble-container">
        <div className="m-portfolio__top">
          <div>
            <p className="m-eyebrow">( · Selected Work · )</p>
            <h2>Featured Portfolio</h2>
          </div>
          <Link href="/projects" className="m-btn m-btn--outline">
            <span>All Projects</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="m-portfolio__stage">
        {mode === "ring" ? (
          <div
            className="m-ring-stage"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            aria-label="3D portfolio carousel ring"
          >
            <div className="m-ring-track">
              {SHOWCASE_ITEMS.map((item, idx) => {
                // Shortest signed circular distance from activeIndex
                let offset = idx - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const abs = Math.abs(offset);
                const isCenter = offset === 0;
                const translateX = offset * 76;
                const translateZ = -abs * 150;
                const rotateY = offset * -22;
                const scale = Math.max(0.68, 1 - abs * 0.14);
                const opacity = abs > 2 ? 0.18 : 1 - abs * 0.24;
                const zIndex = 10 - abs;

                const cardStyle: React.CSSProperties = {
                  transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  filter: isCenter ? "none" : "brightness(0.88)",
                };

                if (isCenter) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="m-ring-card is-center"
                      style={cardStyle}
                      aria-label={`Open ${item.title} case study`}
                    >
                      <Image
                        src={imageUrl(item.image, 1300)}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 809px) 86vw, 44vw"
                      />
                      <span className="m-ring-card__label">
                        <span>
                          <strong>{item.title}</strong>
                          <span>
                            {item.category} · {item.year}
                          </span>
                        </span>
                        <ArrowUpRight size={16} />
                      </span>
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    className="m-ring-card"
                    style={cardStyle}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Focus ${item.title}`}
                  >
                    <Image
                      src={imageUrl(item.image, 1100)}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 809px) 80vw, 38vw"
                    />
                    <span className="m-ring-card__label">
                      <span>
                        <strong>{item.title}</strong>
                        <span>{item.year}</span>
                      </span>
                      <ArrowUpRight size={15} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="marble-container">
            <div className="m-grid-stage">
              {SHOWCASE_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="m-grid-card"
                  aria-label={`Open ${item.title} case study`}
                >
                  <Image
                    src={imageUrl(item.image, 1100)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 809px) 100vw, (max-width: 1199px) 48vw, 31vw"
                  />
                  <span className="m-grid-card__overlay">
                    <span>
                      <strong>{item.title}</strong>
                      <span>
                        {item.category} · {item.year}
                      </span>
                    </span>
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="m-portfolio__controls">
          <div
            className="m-segment"
            role="tablist"
            aria-label="Portfolio view mode"
          >
            <span
              className={`m-segment__thumb${mode === "grid" ? " is-grid" : ""}`}
              aria-hidden="true"
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ring"}
              className={`m-segment__btn${mode === "ring" ? " is-active" : ""}`}
              onClick={() => setMode("ring")}
            >
              Ring
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "grid"}
              className={`m-segment__btn${mode === "grid" ? " is-active" : ""}`}
              onClick={() => setMode("grid")}
            >
              Grid
            </button>
          </div>

          {mode === "ring" && (
            <div className="m-pager-arrows">
              <button
                type="button"
                className="m-square-btn"
                onClick={prev}
                aria-label="Previous project"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="m-square-btn"
                onClick={next}
                aria-label="Next project"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
