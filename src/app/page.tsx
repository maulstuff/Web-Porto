"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionReveal from "@/components/MotionReveal";
import {
  EXPERIENCES,
  FAQS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  imageUrl,
} from "@/data/portfolio";
import { CV_PATH, PERSON_NAME, SITE_NAME } from "@/lib/site";

const HERO_DISCIPLINES = [
  "UI/UX Design",
  "Web & Product Design",
  "SaaS Dashboards",
  "Mobile Apps",
  "Design Systems",
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main id="home">
      <div className="hero-wrapper">
        <div className="hero__grid-bg" aria-hidden="true" />
        <div className="hero__glow hero__glow--primary" aria-hidden="true" />
        <div className="hero__glow hero__glow--secondary" aria-hidden="true" />

        <SiteHeader variant="dark" />

        <section className="hero" aria-label="Introduction">
          <div className="container hero__inner">
            <div className="hero__center">
              <motion.h1
                className="hero__wordmark-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/images/mlstvff-logo-white.svg"
                  alt={SITE_NAME}
                  width={1036}
                  height={251}
                  priority
                  className="hero__wordmark"
                />
              </motion.h1>

              <motion.p
                className="hero__headline"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                UI/UX & Product Design by <strong>{PERSON_NAME}</strong> —
                turning complex workflows into clear, human-centered digital
                experiences.
              </motion.p>

              <motion.div
                className="hero__tags"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {HERO_DISCIPLINES.map((tag) => (
                  <span key={tag} className="hero__tag">
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>

            <motion.div
              className="hero__bottom"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="hero__summary">
                Designing thoughtful websites, mobile apps, and dashboards that
                align user clarity with measurable business goals.
              </p>

              <div className="hero__cta-row">
                <Link href="/contact" className="btn-pill btn-pill--light">
                  <span>Let’s Discuss</span>
                  <span className="btn-pill__icon">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link href="/projects" className="btn-pill btn-pill--ghost-dark">
                  <span>View Projects</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* INTRODUCTION / ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <MotionReveal>
            <div className="home-about__grid">
              <div className="home-about__media">
                <Image
                  src={imageUrl("photo-1500648767791-00dcc994a43e", 1000)}
                  alt={`Portrait representing ${PERSON_NAME}`}
                  fill
                  sizes="(max-width: 860px) 100vw, 38vw"
                />
                <div className="home-about__badge">
                  <div>
                    <strong>{PERSON_NAME}</strong>
                    <span>UI/UX & Product Designer</span>
                  </div>
                  <span className="home-about__badge-pill">Jakarta, ID</span>
                </div>
              </div>

              <div className="home-about__content">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  INTRODUCTION
                </span>

                <h2>
                  I craft thoughtful digital products that turn bold ideas into{" "}
                  <span>clear, intuitive, and memorable</span> experiences.
                </h2>

                <div className="home-about__body">
                  <p>
                    {SITE_NAME} is the independent design practice of{" "}
                    {PERSON_NAME}. With over 3 years of experience across
                    fintech education, agencies, maritime telemetry, and mobile
                    startups, I bridge user behavior with crisp interface craft.
                  </p>
                  <p>
                    From initial research and information architecture to
                    scalable Figma design systems and developer handoff, my
                    focus is making complex products feel effortless to use.
                  </p>
                </div>

                <div className="home-about__actions">
                  <Link href="/about" className="btn-pill btn-pill--dark">
                    <span>More About Me</span>
                    <span className="btn-pill__icon">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                  <a className="btn-pill btn-pill--outline" href={CV_PATH} download>
                    <Download size={15} />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* CAPABILITIES / SERVICES */}
      <section className="section section--bordered section--subtle" id="services">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  CAPABILITIES
                </span>
                <h2>
                  How I help teams <span>design & ship.</span>
                </h2>
              </div>
              <p className="section-header__sub">
                Structured product thinking paired with sharp visual execution
                across every stage of a digital product.
              </p>
            </div>
          </MotionReveal>

          <div className="services-grid">
            {SERVICES.map((service, index) => (
              <MotionReveal key={service.number} delay={index * 0.05}>
                <article className="service-card" style={{ height: "100%" }}>
                  <div className="service-card__top">
                    <span className="service-card__num">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-card__tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              </MotionReveal>
            ))}

            <MotionReveal delay={0.25}>
              <article
                className="service-card service-card--cta"
                style={{ height: "100%" }}
              >
                <div className="service-card__top">
                  <span className="service-card__num">06</span>
                </div>
                <div>
                  <h3>Need a design partner for your next release?</h3>
                  <p style={{ marginTop: 12 }}>
                    Share your goals or existing product, and we can map out a
                    practical scope together.
                  </p>
                </div>
                <div style={{ marginTop: 20 }}>
                  <Link href="/contact" className="btn-pill btn-pill--light">
                    <span>Start a Conversation</span>
                    <span className="btn-pill__icon">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </div>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="section section--bordered" id="projects">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  SELECTED WORK (0{PROJECTS.length})
                </span>
                <h2>
                  Featured projects & <span>case studies.</span>
                </h2>
              </div>
              <Link href="/projects" className="inline-link">
                <span>View all projects</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </MotionReveal>

          <div className="projects-bento">
            {PROJECTS.map((project, index) => {
              const isFeature = project.featuredLayout === "feature";
              return (
                <MotionReveal
                  key={project.slug}
                  delay={index * 0.05}
                  className={`project-card project-card--${project.featuredLayout}`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="project-card__media"
                    aria-label={`View ${project.title} case study`}
                  >
                    <Image
                      src={imageUrl(project.image, 1400)}
                      alt={project.alt}
                      fill
                      sizes={
                        isFeature
                          ? "(max-width: 860px) 100vw, 56vw"
                          : "(max-width: 860px) 100vw, 48vw"
                      }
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
                        <h3 className="project-card__title">{project.title}</h3>
                      </Link>
                      <span className="project-card__year">{project.year}</span>
                    </div>

                    <p className="project-card__summary">{project.summary}</p>

                    {isFeature && (
                      <>
                        <div className="project-card__deliverables">
                          {project.deliverables.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                        <div style={{ marginTop: 12 }}>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-link"
                          >
                            <span>Read case study</span>
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER EXPERIENCE */}
      <section
        className="section section--bordered section--subtle"
        id="experience"
      >
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  CAREER JOURNEY
                </span>
                <h2>
                  Work <span>experience.</span>
                </h2>
              </div>
              <p className="section-header__sub">
                Over 3 years designing products across Indonesia and remote
                international teams — from agencies to fintech education and
                maritime SaaS.
              </p>
            </div>
          </MotionReveal>

          <div className="experience-list">
            {EXPERIENCES.map((item, index) => (
              <MotionReveal key={`${item.company}-${item.period}`} delay={index * 0.04}>
                <article
                  className={`experience-card${item.current ? " experience-card--current" : ""}`}
                >
                  <div className="experience-card__aside">
                    <span className="experience-card__period">
                      {item.period}
                    </span>
                    <span className="experience-card__location">
                      {item.location}
                    </span>
                    <div className="experience-card__badges">
                      {item.current && (
                        <span className="experience-badge experience-badge--current">
                          Current Role
                        </span>
                      )}
                      <span className="experience-badge">{item.type}</span>
                    </div>
                  </div>

                  <div className="experience-card__main">
                    <h3>{item.company}</h3>
                    <p className="experience-card__role">{item.role}</p>
                    <p className="experience-card__summary">{item.summary}</p>
                    <ul className="experience-card__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN PROCESS */}
      <section className="section section--bordered" id="process">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  HOW I WORK
                </span>
                <h2>
                  Design process — <span>from insight to impact.</span>
                </h2>
              </div>
              <p className="section-header__sub">
                Good design is more than polish. It starts with asking sharper
                questions, structuring flows clearly, and validating details
                before code is written.
              </p>
            </div>
          </MotionReveal>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, index) => (
              <MotionReveal key={step.number} delay={index * 0.06}>
                <article
                  className={`process-card${step.featured ? " process-card--featured" : ""}`}
                  style={{ height: "100%" }}
                >
                  <span className="process-card__num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="process-card__output">
                    <span>KEY OUTPUT</span>
                    <strong>{step.output}</strong>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--bordered section--subtle" id="faq">
        <div className="container">
          <div className="faq-layout">
            <MotionReveal className="faq-intro">
              <span className="eyebrow">
                <span className="eyebrow__dot" />
                FAQ
              </span>
              <h2>
                Questions, <span>answered.</span>
              </h2>
              <p>
                A quick overview of how I collaborate, typical project scopes,
                and what to expect when working together.
              </p>
              <Link href="/contact" className="inline-link">
                <span>Have another question? Let’s talk</span>
                <ArrowUpRight size={15} />
              </Link>
            </MotionReveal>

            <div className="faq-list">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <MotionReveal key={faq.question} delay={index * 0.04}>
                    <article className={`faq-item${isOpen ? " is-open" : ""}`}>
                      <button
                        type="button"
                        className="faq-question"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        <span className="faq-toggle" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </article>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter showCta />
    </main>
  );
}
