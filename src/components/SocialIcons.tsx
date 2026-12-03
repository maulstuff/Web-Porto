import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

export function SocialIcons({ light = false }: { light?: boolean }) {
  const cls = `m-social-icon${light ? " m-social-icon--light" : ""}`;

  return (
    <div className="m-socials" aria-label="Social links">
      <a
        href="https://dribbble.com/mlstvff"
        target="_blank"
        rel="noreferrer"
        className={cls}
        aria-label="Dribbble"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M3.6 9.5c4.8.2 9.4-.6 13.7-3.4" />
          <path d="M5.4 18.4c3.4-4.2 8.2-6.4 15.8-5.7" />
          <path d="M8.8 3c3.5 4.9 5.9 10.6 7.1 17.6" />
        </svg>
      </a>

      <a
        href="https://instagram.com/mlstvff"
        target="_blank"
        rel="noreferrer"
        className={cls}
        aria-label="Instagram"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>

      <a
        href="https://id.linkedin.com/in/maulstuff"
        target="_blank"
        rel="noreferrer"
        className={cls}
        aria-label="LinkedIn"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="3.5" />
          <path d="M8 10.5v6.5" />
          <circle cx="8" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M12 17v-6.5m0 2c.6-1.4 1.6-2 3-2 1.8 0 2.8 1.2 2.8 3.2V17" />
        </svg>
      </a>

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className={cls}
        aria-label="Email"
      >
        <Mail size={19} strokeWidth={1.7} />
      </a>
    </div>
  );
}
