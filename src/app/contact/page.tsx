"use client";

import { FormEvent, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  LoaderCircle,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SocialIcons } from "@/components/SocialIcons";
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
    let didCopy = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_EMAIL;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        didCopy = true;
      } catch {
        // Fallback is direct mailto link.
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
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
      <SiteHeader />

      <div className="m-main-curtain">
        <div className="marble-container m-inner-page">
          <header className="m-inner-hero">
            <p className="m-eyebrow">( · Contact · )</p>
            <h1>
              Let’s build something{" "}
              <span className="m-hero__italic">timeless</span> together.
            </h1>
            <p>
              Tell me about your product, timeline, or design challenge. I’m
              open to selected freelance projects and collaborations.
            </p>
          </header>

          <div className="m-contact-grid">
            <aside style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div className="m-surface-card">
                <p className="m-eyebrow" style={{ marginBottom: 14 }}>
                  ( Direct Email )
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  style={{
                    display: "block",
                    fontSize: 22,
                    fontWeight: 400,
                    marginBottom: 18,
                  }}
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  className="m-btn m-btn--outline"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied" : "Copy Email"}</span>
                </button>
              </div>

              <div className="m-surface-card">
                <p className="m-eyebrow" style={{ marginBottom: 12 }}>
                  ( Based In )
                </p>
                <p style={{ margin: "0 0 22px", color: "var(--ink-secondary)" }}>
                  {PERSON_LOCATION} · Collaborating with teams locally and
                  remotely worldwide.
                </p>
                <SocialIcons />
              </div>
            </aside>

            <div className="m-surface-card">
              <form className="m-form" onSubmit={handleSubmit}>
                <div className="m-form__row">
                  <label className="m-field">
                    <span>Your Name</span>
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </label>

                  <label className="m-field">
                    <span>Email Address</span>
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

                <label className="m-field">
                  <span>Project Type</span>
                  <select name="projectType" defaultValue="" required>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="m-field">
                  <span>Project Details</span>
                  <textarea
                    name="message"
                    placeholder="Tell me a little about your goals, timeline, or idea..."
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
                  type="submit"
                  className="m-btn m-btn--lg"
                  disabled={state === "sending"}
                  style={{ width: "100%" }}
                >
                  {state === "sending" && (
                    <LoaderCircle size={16} className="contact-spinner" />
                  )}
                  <span>
                    {state === "sending" ? "Sending..." : "Send Message"}
                  </span>
                </button>

                {state === "success" && (
                  <p className="m-status m-status--success" role="status">
                    <CheckCircle2 size={16} />
                    <span>Message sent successfully. Thanks for reaching out!</span>
                  </p>
                )}

                {state === "error" && (
                  <p className="m-status m-status--error" role="alert">
                    {errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter showCta={false} />
    </main>
  );
}
