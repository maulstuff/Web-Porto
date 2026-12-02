import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import {
  CONTACT_EMAIL,
  CV_PATH,
  PERSON_LOCATION,
  PERSON_NAME,
  SITE_NAME,
} from "@/lib/site";
import { SOCIAL_LINKS } from "@/data/portfolio";

interface SiteFooterProps {
  showCta?: boolean;
}

export default function SiteFooter({ showCta = true }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        {showCta && (
          <div className="footer-cta-banner">
            <div className="footer-cta-banner__glow" aria-hidden="true" />
            <div className="footer-cta-banner__content">
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                OPEN FOR SELECTED PROJECTS
              </span>
              <h2>Have a product or website in mind? Let’s make it clear and memorable.</h2>
              <p>
                Whether you’re launching something new or untangling an existing
                digital experience, let’s talk through how design can move it forward.
              </p>
            </div>
            <div className="footer-cta-banner__actions">
              <Link href="/contact" className="btn-pill btn-pill--light">
                <span>Start a Project</span>
                <span className="btn-pill__icon">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="footer-cta-banner__email"
              >
                <Mail size={14} />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        )}

        <div className="footer-shell">
          <div className="footer-card">
            <div className="footer-top">
              <div className="footer-about">
                <Link
                  href="/"
                  className="footer-brand"
                  aria-label={`${SITE_NAME} — Home`}
                >
                  <Image
                    src="/images/mlstvff-logo-black.svg"
                    alt={SITE_NAME}
                    width={148}
                    height={36}
                    className="footer-logo-image"
                  />
                </Link>
                <p>
                  Independent UI/UX & product design practice by {PERSON_NAME},
                  based in {PERSON_LOCATION}. Turning complex ideas into clear,
                  human-centered digital products.
                </p>
                <div className="footer-about__actions">
                  <a className="btn-pill btn-pill--dark" href={CV_PATH} download>
                    <span>Download CV</span>
                    <span className="btn-pill__icon">
                      <Download size={14} />
                    </span>
                  </a>
                </div>
              </div>

              <div className="footer-columns">
                <div className="footer-col">
                  <h4>Explore</h4>
                  <ul>
                    <li>
                      <Link href="/">Home</Link>
                    </li>
                    <li>
                      <Link href="/projects">Projects</Link>
                    </li>
                    <li>
                      <Link href="/about">About</Link>
                    </li>
                    <li>
                      <Link href="/case-study">Concept Case Study</Link>
                    </li>
                    <li>
                      <Link href="/contact">Contact</Link>
                    </li>
                  </ul>
                </div>

                <div className="footer-col">
                  <h4>Connect</h4>
                  <ul>
                    {SOCIAL_LINKS.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>{social.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={`mailto:${CONTACT_EMAIL}`}>
                        <span>Email</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>
                © {year} {SITE_NAME} — {PERSON_NAME}. All rights reserved.
              </span>
              <span className="footer-bottom__location">{PERSON_LOCATION}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        AMERTHA
      </div>
    </footer>
  );
}
