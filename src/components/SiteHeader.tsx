"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

interface SiteHeaderProps {
  variant?: "dark" | "light";
}

const NAV_ITEMS = [
  { label: "Projects", href: "/projects", match: (p: string) => p.startsWith("/projects") || p.startsWith("/case-study") },
  { label: "About", href: "/about", match: (p: string) => p === "/about" },
  { label: "Experience", href: "/#experience", match: () => false },
  { label: "Contact", href: "/contact", match: (p: string) => p === "/contact" },
];

export default function SiteHeader({ variant = "light" }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const logoSrc =
    variant === "dark"
      ? "/images/mlstvff-logo-white.svg"
      : "/images/mlstvff-logo-black.svg";

  return (
    <header
      className={`site-header site-header--${variant}${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
    >
      <div className="site-header__inner">
        <Link
          href="/"
          className="site-header__brand"
          aria-label={`${SITE_NAME} — Home`}
        >
          <Image
            src={logoSrc}
            alt={SITE_NAME}
            width={116}
            height={28}
            priority
            className="site-header__logo"
          />
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`site-header__link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <Link href="/contact" className="site-header__cta">
            <span>Let’s Discuss</span>
            <span className="site-header__cta-icon" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </Link>

          <button
            type="button"
            className="site-header__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="site-header__drawer" role="dialog" aria-label="Mobile menu">
          <nav className="site-header__drawer-nav">
            <Link
              href="/"
              className={`site-header__drawer-link${pathname === "/" ? " is-active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`site-header__drawer-link${active ? " is-active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            className="btn-pill btn-pill--accent site-header__drawer-cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Start a conversation</span>
            <span className="btn-pill__icon">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
      )}
    </header>
  );
}
