"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SocialIcons } from "@/components/SocialIcons";
import { PERSON_NAME, SITE_NAME } from "@/lib/site";

interface SiteFooterProps {
  showCta?: boolean;
}

const MORPH_STYLES: React.CSSProperties[] = [
  { fontFamily: "var(--font-garamond), Georgia, serif", fontStyle: "italic", fontWeight: 400 },
  { fontFamily: "var(--font-italiana), Georgia, serif", fontStyle: "normal", fontWeight: 400 },
  { fontFamily: "var(--font-pixel), monospace", fontSize: "0.78em", letterSpacing: "0.02em" },
  { fontFamily: "var(--font-syne), sans-serif", fontWeight: 700, letterSpacing: "-0.03em" },
  { fontFamily: "var(--font-funnel-display), sans-serif", fontWeight: 300 },
  { fontFamily: "var(--font-funnel), sans-serif", fontStyle: "italic", fontWeight: 400 },
];

export default function SiteFooter({ showCta = true }: SiteFooterProps) {
  const [fontIdx, setFontIdx] = useState(0);
  const year = new Date().getFullYear();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setFontIdx((prev) => (prev + 1) % MORPH_STYLES.length);
    }, 520);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="m-contact-footer" id="contact">
      {showCta && (
        <div className="m-contact-cta">
          <p className="m-eyebrow m-eyebrow--light">( · Contact · )</p>

          <h2>
            Got an{" "}
            <span className="m-morph-word" style={MORPH_STYLES[fontIdx]}>
              idea?
            </span>
            <br />
            Let’s build it.
          </h2>

          <p>
            Got a project in mind? Let’s create something clear and lasting. We
            can turn that idea into a thoughtful digital product.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/contact" className="m-btn m-btn--lg m-btn--white">
              Get in Touch
            </Link>
          </div>
        </div>
      )}

      <div className="m-footer-bar">
        <div className="marble-container m-footer-bar__inner">
          <div className="m-footer-copy">
            © {year} {SITE_NAME} by {PERSON_NAME}. All rights reserved.
          </div>
          <SocialIcons light />
        </div>
      </div>
    </footer>
  );
}
