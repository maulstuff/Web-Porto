import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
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
  description: `Learn about ${PERSON_NAME} (${SITE_NAME}), a ${PERSON_ROLE} based in ${PERSON_LOCATION}.`,
  alternates: absoluteUrl("/about")
    ? { canonical: absoluteUrl("/about") }
    : undefined,
};

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />

      <div className="m-main-curtain">
        <div className="marble-container m-inner-page">
          <header className="m-inner-hero">
            <p className="m-eyebrow">( · About Me · )</p>
            <h1>
              A human behind <span className="m-hero__italic">every</span>{" "}
              pixel.
            </h1>
            <p>
              I’m {PERSON_NAME}, a {PERSON_ROLE} based in {PERSON_LOCATION} with
              3+ years of experience designing clear, user-centered websites,
              mobile applications, and SaaS dashboards.
            </p>
          </header>

          <section className="m-about-grid">
            <div className="m-about-photo">
              <Image
                src={imageUrl("photo-1500648767791-00dcc994a43e", 1100)}
                alt={`Portrait representing ${PERSON_NAME}`}
                fill
                priority
                sizes="(max-width: 809px) 100vw, 36vw"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: "clamp(26px, 2.6vw, 36px)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                }}
              >
                Blending user behavior, visual clarity, and practical
                engineering craft.
              </h2>

              <p style={{ margin: 0, color: "var(--ink-secondary)", lineHeight: 1.68 }}>
                Across fintech trading education at Astronacci International,
                agency work at Madhouse, maritime telemetry at Circlegeo, and
                remote mobile products for Zat App in Riyadh, my focus has
                remained consistent: simplify complex workflows so people can
                move with confidence.
              </p>

              <p style={{ margin: 0, color: "var(--ink-secondary)", lineHeight: 1.68 }}>
                With a Bachelor’s degree in Informatics Engineering (GPA 3.51),
                I collaborate seamlessly with engineers — delivering scalable
                Figma design systems, interactive prototypes, and clear handoff
                specifications.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                <Link href="/contact" className="m-btn">
                  <span>Get in Touch</span>
                  <ArrowUpRight size={14} />
                </Link>
                <a href={CV_PATH} download className="m-btn m-btn--outline">
                  <span>Download CV (PDF)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </section>

          <section style={{ marginBottom: 84 }}>
            <p className="m-eyebrow" style={{ marginBottom: 16 }}>
              ( · Career Timeline · )
            </p>
            <div className="m-exp-list">
              {EXPERIENCES.map((item) => (
                <article
                  key={`${item.company}-${item.period}`}
                  className="m-exp-row"
                  style={{ padding: "26px 0" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    <span className="m-exp-company">{item.company}</span>
                    <span className="m-exp-period">{item.period}</span>
                  </div>
                  <p
                    style={{
                      margin: "6px 0 14px",
                      fontSize: 15,
                      color: "var(--ink-muted)",
                    }}
                  >
                    {item.role} · {item.location} · {item.type}
                  </p>
                  <ul className="m-exp-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 72 }}>
            <p className="m-eyebrow">( · Education &amp; Certifications · )</p>
            <div className="m-credentials-grid">
              <div className="m-surface-card">
                <h3>Education</h3>
                {EDUCATION.map((edu) => (
                  <div key={edu.school} className="m-cred-item">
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

              <div className="m-surface-card">
                <h3>Certifications</h3>
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="m-cred-item">
                    <div>
                      <strong>{cert.title}</strong>
                      <p>{cert.issuer}</p>
                    </div>
                    <span>{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <p className="m-eyebrow" style={{ marginBottom: 16 }}>
              ( · Skills &amp; Tools · )
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "clamp(20px, 2vw, 28px)",
                fontWeight: 300,
                lineHeight: 1.55,
                color: "var(--ink)",
              }}
            >
              {TOOLS_AND_SKILLS.join("  ·  ")}
            </p>
          </section>
        </div>
      </div>

      <SiteFooter showCta />
    </main>
  );
}
