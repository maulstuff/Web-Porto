import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionReveal from "@/components/MotionReveal";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  TOOLS_AND_SKILLS,
  imageUrl,
} from "@/data/portfolio";
import {
  CV_PATH,
  PERSON_LOCATION,
  PERSON_NAME,
  PERSON_ROLE,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${PERSON_NAME}`,
  description: `Learn about ${PERSON_NAME} (${SITE_NAME}), a ${PERSON_ROLE} from ${PERSON_LOCATION} with 3+ years of experience crafting clear, user-centered digital products.`,
  alternates: absoluteUrl("/about")
    ? { canonical: absoluteUrl("/about") }
    : undefined,
  openGraph: {
    type: "profile",
    title: `About ${PERSON_NAME} | ${SITE_NAME}`,
    description: `Background, approach, experience, and credentials of ${PERSON_NAME}, ${PERSON_ROLE}.`,
    url: absoluteUrl("/about"),
  },
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Understand before designing",
    text: "Good design starts with listening. I examine user needs, real workflows, and friction points before deciding how an interface should look or behave.",
  },
  {
    number: "02",
    title: "Make complexity feel simple",
    text: "From trading education platforms to offshore maritime dashboards, I use hierarchy, pacing, and clear micro-copy so people move with confidence.",
  },
  {
    number: "03",
    title: "Connect craft with engineering",
    text: "With a background in Informatics Engineering, I build structured Figma systems, edge states, and practical specs that translate cleanly to production.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <SiteHeader variant="light" />

      <section className="page-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow__dot" />
                ABOUT ME
              </span>
              <h1>
                Designing digital experiences that feel{" "}
                <span>clear, useful,</span> and human.
              </h1>
              <p className="page-hero__lead">
                I’m {PERSON_NAME}, a {PERSON_ROLE} based in {PERSON_LOCATION}. I
                combine creative visual direction with a deep understanding of
                user behavior to design intuitive websites, mobile apps, and
                SaaS dashboards.
              </p>

              <div className="home-about__actions" style={{ marginTop: 28 }}>
                <Link href="/contact" className="btn-pill btn-pill--dark">
                  <span>Let’s Discuss</span>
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

            <figure className="about-profile-card" style={{ margin: 0 }}>
              <div className="about-profile-card__media">
                <Image
                  src={imageUrl("photo-1500648767791-00dcc994a43e", 1100)}
                  alt={`Portrait representing ${PERSON_NAME}`}
                  fill
                  priority
                  sizes="(max-width: 860px) 100vw, 34vw"
                />
              </div>
              <figcaption className="about-profile-card__caption">
                <div>
                  <strong>{PERSON_NAME}</strong>
                  <span>{PERSON_ROLE}</span>
                </div>
                <span className="experience-badge experience-badge--current">
                  Indonesia
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="about-facts">
            <div>
              <span>Based In</span>
              <strong>{PERSON_LOCATION}</strong>
            </div>
            <div>
              <span>Experience</span>
              <strong>3+ Years in UI/UX</strong>
            </div>
            <div>
              <span>Core Focus</span>
              <strong>Web, Mobile & SaaS</strong>
            </div>
            <div>
              <span>Education</span>
              <strong>B.Sc. Informatics (3.51)</strong>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section section--bordered">
        <div className="container">
          <MotionReveal>
            <div className="detail-story-row" style={{ paddingTop: 0, borderBottom: 0 }}>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  01 / MY APPROACH
                </span>
              </div>
              <div>
                <h2>
                  Good design is more than how a product looks — it’s how
                  naturally people can accomplish what they came to do.
                </h2>
                <p>
                  My process blends curiosity, structure, and visual discipline.
                  Whether partnering with founders on an early mobile concept or
                  refining established web platforms, I focus on removing
                  friction from the first impression down to the smallest
                  component state.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section section--bordered section--subtle">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  02 / WHAT GUIDES MY WORK
                </span>
                <h2>
                  Three principles behind <span>every interface.</span>
                </h2>
              </div>
            </div>
          </MotionReveal>

          <div className="principles-grid">
            {PRINCIPLES.map((item, index) => (
              <MotionReveal key={item.number} delay={index * 0.06}>
                <article className="principle-card" style={{ height: "100%" }}>
                  <span className="principle-card__num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section section--bordered">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  03 / EXPERIENCE
                </span>
                <h2>
                  Where I’ve <span>contributed.</span>
                </h2>
              </div>
              <a className="inline-link" href={CV_PATH} download>
                <span>Download full CV (PDF)</span>
                <Download size={15} />
              </a>
            </div>
          </MotionReveal>

          <div className="experience-list">
            {EXPERIENCES.map((item, index) => (
              <MotionReveal key={`${item.company}-${item.period}`} delay={index * 0.04}>
                <article
                  className={`experience-card${item.current ? " experience-card--current" : ""}`}
                >
                  <div className="experience-card__aside">
                    <span className="experience-card__period">{item.period}</span>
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

      {/* EDUCATION & CERTIFICATIONS */}
      <section className="section section--bordered section--subtle">
        <div className="container">
          <MotionReveal>
            <div className="section-header">
              <div className="section-header__copy">
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  04 / CREDENTIALS
                </span>
                <h2>
                  Education & <span>certifications.</span>
                </h2>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal>
            <div className="credentials-grid">
              <div className="credential-box">
                <h3>Education</h3>
                <div className="credential-list">
                  {EDUCATION.map((edu) => (
                    <div key={edu.school} className="credential-item">
                      <div>
                        <strong>{edu.school}</strong>
                        <p>
                          {edu.degree}
                          {edu.note ? ` · ${edu.note}` : ""}
                        </p>
                      </div>
                      <span>{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="credential-box">
                <h3>Certifications</h3>
                <div className="credential-list">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="credential-item">
                      <div>
                        <strong>{cert.title}</strong>
                        <p>{cert.issuer}</p>
                      </div>
                      <span>{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* TOOLS & SKILLS */}
      <section className="section section--bordered">
        <div className="container">
          <MotionReveal>
            <div className="detail-story-row" style={{ paddingBlock: 0, borderBottom: 0 }}>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  05 / TOOLKIT & SKILLS
                </span>
              </div>
              <div>
                <div className="tools-cloud">
                  {TOOLS_AND_SKILLS.map((tool) => (
                    <span key={tool} className="tool-chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <SiteFooter showCta />
    </main>
  );
}
