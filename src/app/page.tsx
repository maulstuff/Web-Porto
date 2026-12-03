"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MarbleGlassPrism, { type PrismShape } from "@/components/MarbleGlassPrism";
import MarbleAboutScrub from "@/components/MarbleAboutScrub";
import MarblePortfolioShowcase from "@/components/MarblePortfolioShowcase";
import { IsometricIcon } from "@/components/MarbleServiceIcons";
import { SocialIcons } from "@/components/SocialIcons";
import { useTheme } from "@/components/ThemeProvider";
import { EXPERIENCES, SERVICES } from "@/data/portfolio";
import { CV_PATH } from "@/lib/site";

const SHAPES: { id: PrismShape; label: string; glyph: string }[] = [
  { id: "hexagon", label: "Hexagon", glyph: "⬡" },
  { id: "diamond", label: "Diamond", glyph: "◇" },
  { id: "torus", label: "Torus", glyph: "◎" },
  { id: "heart", label: "Heart", glyph: "♡" },
];

const CORE_SERVICES = SERVICES.slice(0, 4);

function MarbleContours() {
  return (
    <svg
      className="m-hero__contour"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="marble-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g filter="url(#marble-soft)" opacity="0.9">
        <path
          d="M-120 -20 C 120 140, 260 220, 420 420 C 560 590, 740 720, 960 940"
          stroke="var(--marble-line)"
          strokeWidth="10"
        />
        <path
          d="M-80 340 C 160 280, 320 520, 560 660 C 780 790, 1020 760, 1480 940"
          stroke="var(--marble-line)"
          strokeWidth="7"
        />
        <path
          d="M1180 -60 C 1260 120, 1340 240, 1520 320"
          stroke="var(--marble-line)"
          strokeWidth="12"
        />
        <path
          d="M90 880 C 320 680, 620 790, 980 650 C 1220 550, 1380 420, 1540 260"
          stroke="var(--marble-line)"
          strokeWidth="6"
        />
        <path
          d="M-40 160 C 240 260, 420 90, 760 150 C 1020 190, 1260 40, 1520 140"
          stroke="var(--marble-line)"
          strokeWidth="5"
        />
      </g>
    </svg>
  );
}

export default function Home() {
  const { theme } = useTheme();
  const [shapeIdx, setShapeIdx] = useState(0);
  const [openExp, setOpenExp] = useState<number | null>(0);

  const activeShape = SHAPES[shapeIdx];

  return (
    <main>
      <SiteHeader />

      {/* SECTION 1 & 2: STICKY HERO + DARK SCROLL-SCRUBBED ABOUT CURTAIN */}
      <div className="m-intro-stack">
        <section className="m-hero" id="home" aria-label="Hero">
          <MarbleContours />

          <div className="m-hero__title-wrap">
            <h1 className="m-hero__title">
              I DESIGN THINGS
              <br />
              <span className="m-hero__italic">that</span> FEEL SIMPLE
              <br />
              AND TIMELESS.
            </h1>
          </div>

          <MarbleGlassPrism shape={activeShape.id} theme={theme} />

          <div className="m-hero__footer">
            <button
              type="button"
              className="m-shape-picker"
              onClick={() => setShapeIdx((i) => (i + 1) % SHAPES.length)}
              aria-label={`Change 3D prism shape (currently ${activeShape.label})`}
            >
              <span className="m-shape-picker__icon">
                ( {activeShape.glyph} )
              </span>
              <span>{activeShape.label}</span>
            </button>

            <SocialIcons />
          </div>
        </section>

        <MarbleAboutScrub />
      </div>

      {/* CURVED LIGHT/DARK CURTAIN SLIDING OVER STICKY CONTACT FOOTER */}
      <div className="m-main-curtain">
        {/* SECTION 3: PORTFOLIO RING | GRID */}
        <MarblePortfolioShowcase />

        {/* SECTION 4: SERVICES (4-COL CARDS + ISOMETRIC WIREFRAMES) */}
        <section className="m-services" id="services">
          <div className="marble-container">
            <div className="m-services__header">
              <div className="m-services__title-col">
                <p className="m-eyebrow">( · My Services · )</p>
                <h2>Thoughtful work that delivers.</h2>
              </div>

              <p className="m-services__lead">
                Each service starts with listening. I learn what makes your
                product different, then turn it into design that is clear,
                useful, and built to last.
              </p>
            </div>

            <div className="m-services__grid">
              {CORE_SERVICES.map((service, idx) => (
                <article key={service.number} className="m-service-card">
                  <div className="m-service-card__head">
                    <span className="m-service-card__num">
                      ( 0{service.number} )
                    </span>
                    <h3>{service.title}</h3>
                  </div>

                  <IsometricIcon index={idx} />

                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4B: EXPERIENCE (5 REAL CV ROLES IN CLEAN MARBLE STYLE) */}
        <section className="m-experience" id="experience">
          <div className="marble-container">
            <div className="m-services__header" style={{ marginBottom: 44 }}>
              <div className="m-services__title-col">
                <p className="m-eyebrow">( · Experience · )</p>
                <h2>Where I’ve built &amp; shipped.</h2>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/about" className="m-btn m-btn--outline">
                  <span>Full Bio</span>
                  <ArrowUpRight size={14} />
                </Link>
                <a href={CV_PATH} download className="m-btn">
                  <span>Download CV</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="m-exp-list">
              {EXPERIENCES.map((item, idx) => {
                const isOpen = openExp === idx;
                return (
                  <article
                    key={`${item.company}-${item.period}`}
                    className="m-exp-row"
                  >
                    <button
                      type="button"
                      className="m-exp-trigger"
                      onClick={() => setOpenExp(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="m-exp-period">{item.period}</span>
                      <span className="m-exp-company">{item.company}</span>
                      <span className="m-exp-role">
                        <strong>{item.role}</strong>
                        <span>{item.location}</span>
                      </span>
                      <span className="m-exp-plus" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="m-exp-body">
                        <span className="m-exp-type">{item.type}</span>
                        <ul className="m-exp-points">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 5: STICKY CURTAIN-REVEAL CONTACT & FOOTER */}
      <SiteFooter showCta />
    </main>
  );
}
