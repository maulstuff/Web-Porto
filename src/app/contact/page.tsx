"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  LoaderCircle,
  Mail,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionReveal from "@/components/MotionReveal";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { CONTACT_EMAIL, PERSON_LOCATION } from "@/lib/site";

const PROJECT_TYPES = [
  "UI/UX Design",
  "Website Design",
  "Mobile App Design",
  "Dashboard / SaaS",
  "Design System",
  "Other collaboration",
];

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable; fallback is the mailto link right beside it.
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          result.error || "Your message could not be sent. Please try again.",
        );
      }
      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <main>
      <SiteHeader variant="light" />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            GET IN TOUCH
          </span>
          <h1>
            Have a project in mind? <span>Let’s make it happen.</span>
          </h1>
          <p className="page-hero__lead">
            I’m open to discussing thoughtful digital products, UI/UX design
            projects, and creative collaborations. Share a little about what
            you’re building and I’ll respond promptly.
          </p>
        </div>
      </section>

      <section
        className="section"
        style={{ paddingTop: 0 }}
        aria-label="Contact information and message form"
      >
        <div className="container">
          <div className="contact-grid">
            <MotionReveal className="contact-sidebar">
              <div className="contact-availability">
                <span className="contact-availability__dot" aria-hidden="true" />
                <div>
                  <strong>Available for selected projects</strong>
                  <p>
                    Based in {PERSON_LOCATION} (GMT+7) — collaborating with
                    teams locally and remotely worldwide.
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <p className="contact-card__label">DIRECT EMAIL</p>
                <div className="contact-email-row">
                  <a
                    className="contact-email-link"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div className="contact-card">
                <p className="contact-card__label">SOCIAL PROFILES</p>
                <div className="contact-socials-list">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-item"
                    >
                      <span>
                        {social.label}
                        <small>{social.handle}</small>
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="contact-form-panel">
                <div className="contact-form-panel__head">
                  <span className="eyebrow">
                    <span className="eyebrow__dot" />
                    START A CONVERSATION
                  </span>
                  <h2>Send me a message</h2>
                  <p>
                    Tell me about your goals, timeline, or product scope and
                    I’ll get back to you by email.
                  </p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-field-row">
                    <label className="contact-field">
                      <span>Your name</span>
                      <input
                        name="name"
                        autoComplete="name"
                        placeholder="e.g. Alex Morgan"
                        minLength={2}
                        maxLength={100}
                        required
                      />
                    </label>

                    <label className="contact-field">
                      <span>Email address</span>
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        maxLength={254}
                        required
                      />
                    </label>
                  </div>

                  <label className="contact-field">
                    <span>What can I help with?</span>
                    <select name="projectType" defaultValue="" required>
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="contact-field">
                    <span>Project details</span>
                    <textarea
                      name="message"
                      placeholder="Share a bit about your product, goals, or timeline..."
                      rows={5}
                      minLength={10}
                      maxLength={5000}
                      required
                    />
                  </label>

                  <label className="contact-honeypot" aria-hidden="true">
                    Leave this field empty
                    <input
                      name="companyWebsite"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>

                  <button
                    className="btn-pill btn-pill--accent contact-submit"
                    type="submit"
                    disabled={state === "sending"}
                  >
                    <span>
                      {state === "sending"
                        ? "Sending message..."
                        : "Send message"}
                    </span>
                    <span className="btn-pill__icon" aria-hidden="true">
                      {state === "sending" ? (
                        <LoaderCircle size={16} className="contact-spinner" />
                      ) : (
                        <ArrowUpRight size={16} />
                      )}
                    </span>
                  </button>

                  {state === "success" && (
                    <p
                      className="contact-status contact-status--success"
                      role="status"
                    >
                      <CheckCircle2 size={16} />
                      <span>
                        Message sent successfully. Thanks for reaching out!
                      </span>
                    </p>
                  )}

                  {state === "error" && (
                    <p
                      className="contact-status contact-status--error"
                      role="alert"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <p className="contact-privacy-note">
                    <Mail size={14} />
                    <span>
                      Your message goes directly to my inbox and is only used to
                      respond to your inquiry.
                    </span>
                  </p>
                </form>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <SiteFooter showCta={false} />
    </main>
  );
}
