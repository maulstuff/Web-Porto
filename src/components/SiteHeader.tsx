"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Plus, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { SITE_NAME } from "@/lib/site";

const HOME_SECTIONS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "portfolio", label: "Portfolio", href: "/#portfolio" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "experience", label: "Experience", href: "/#experience" },
];

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 90);

      if (pathname !== "/") return;
      if (window.scrollY < 120) {
        setActiveId("home");
        return;
      }
      const triggerLine = window.innerHeight * 0.38;
      let current = "home";
      for (const section of HOME_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const logoSrc =
    theme === "dark"
      ? "/images/mlstvff-logo-white.svg"
      : "/images/mlstvff-logo-black.svg";

  function isLinkActive(id: string) {
    if (pathname === "/") return activeId === id;
    if (id === "about") return pathname === "/about";
    if (id === "portfolio")
      return pathname.startsWith("/projects") || pathname === "/case-study";
    return false;
  }

  return (
    <header className="m-nav-shell">
      <div className={`m-nav${scrolled ? " is-scrolled" : ""}`}>
        <Link
          href="/"
          className="m-nav__brand"
          aria-label={`${SITE_NAME} — Home`}
        >
          <Image
            src={logoSrc}
            alt={SITE_NAME}
            width={112}
            height={27}
            priority
            className="m-nav__logo"
          />
        </Link>

        <nav className="m-nav__links" aria-label="Primary navigation">
          {HOME_SECTIONS.map((item) => {
            const active = isLinkActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`m-nav__link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {active ? `( ${item.label} )` : item.label}
              </Link>
            );
          })}
        </nav>

        <div className="m-nav__right">
          <button
            type="button"
            className="m-theme-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 3a9 9 0 0 1 0 18V3z"
                fill="currentColor"
                transform={theme === "dark" ? "rotate(180 12 12)" : undefined}
              />
            </svg>
          </button>

          <Link href="/contact" className="m-btn m-nav__desktop-cta">
            Get in Touch
          </Link>

          <button
            type="button"
            className="m-nav__mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            {menuOpen ? <X size={15} /> : <Plus size={15} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="m-nav-dropdown"
          role="dialog"
          aria-label="Mobile navigation"
        >
          {HOME_SECTIONS.map((item) => {
            const active = isLinkActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                className="m-nav-dropdown__link"
                onClick={() => setMenuOpen(false)}
              >
                {active ? `( ${item.label} )` : item.label}
              </Link>
            );
          })}
          <Link
            href="/about"
            className="m-nav-dropdown__link"
            onClick={() => setMenuOpen(false)}
          >
            Full Biography
          </Link>
          <Link
            href="/projects"
            className="m-nav-dropdown__link"
            onClick={() => setMenuOpen(false)}
          >
            All Projects
          </Link>
          <div style={{ marginTop: 14 }}>
            <Link
              href="/contact"
              className="m-btn"
              style={{ width: "100%" }}
              onClick={() => setMenuOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
