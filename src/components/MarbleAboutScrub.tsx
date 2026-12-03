"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { imageUrl } from "@/data/portfolio";
import { CV_PATH } from "@/lib/site";

type Token =
  | { kind: "word"; text: string }
  | { kind: "chip"; imageId: string; alt: string };

const STATEMENT_TOKENS: Token[] = [
  { kind: "word", text: "HI!" },
  { kind: "word", text: "I’M" },
  {
    kind: "chip",
    imageId: "photo-1500648767791-00dcc994a43e",
    alt: "Maulana Akbar Kusuma",
  },
  { kind: "word", text: "MAULANA" },
  { kind: "word", text: "AKBAR" },
  { kind: "word", text: "KUSUMA," },
  { kind: "word", text: "A" },
  { kind: "word", text: "UI/UX" },
  { kind: "word", text: "DESIGNER" },
  { kind: "word", text: "PASSIONATE" },
  { kind: "word", text: "ABOUT" },
  { kind: "word", text: "CREATING" },
  { kind: "word", text: "MEANINGFUL" },
  { kind: "word", text: "EXPERIENCES." },
  { kind: "word", text: "I" },
  { kind: "word", text: "BLEND" },
  { kind: "word", text: "STRATEGY," },
  { kind: "word", text: "RESEARCH" },
  { kind: "word", text: "AND" },
  {
    kind: "chip",
    imageId: "photo-1498050108023-c5249f4df085",
    alt: "Product design workspace",
  },
  { kind: "word", text: "DESIGN" },
  { kind: "word", text: "TO" },
  { kind: "word", text: "BRING" },
  { kind: "word", text: "IDEAS" },
  { kind: "word", text: "TO" },
  { kind: "word", text: "LIFE." },
];

function ScrubToken({
  token,
  index,
  total,
  progress,
}: {
  token: Token;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(start + 0.16, 0.96);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (token.kind === "chip") {
    return (
      <motion.span className="m-about__chip" style={{ opacity }}>
        <Image
          src={imageUrl(token.imageId, 320)}
          alt={token.alt}
          fill
          sizes="80px"
        />
      </motion.span>
    );
  }

  return (
    <motion.span className="m-about__word" style={{ opacity }}>
      {token.text}
    </motion.span>
  );
}

export default function MarbleAboutScrub() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.85"],
  });

  return (
    <section ref={sectionRef} className="m-about" id="about">
      <div className="m-about__sticky">
        <div className="m-about__inner">
          <p className="m-eyebrow m-eyebrow--light">( About Me )</p>

          <h2 className="m-about__statement">
            {STATEMENT_TOKENS.map((token, index) => (
              <ScrubToken
                key={index}
                token={token}
                index={index}
                total={STATEMENT_TOKENS.length}
                progress={scrollYProgress}
              />
            ))}
          </h2>

          <div className="m-about__links">
            <Link href="/about" className="m-dark-link">
              <span>Full Biography</span>
              <ArrowUpRight size={15} />
            </Link>
            <a href={CV_PATH} download className="m-dark-link">
              <span>Download CV (2026)</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
