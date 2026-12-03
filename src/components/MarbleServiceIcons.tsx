export function IsometricIcon({ index }: { index: number }) {
  if (index === 0) {
    // 001: UX Research & Strategy — isometric lens + layered planes
    return (
      <svg
        className="m-service-card__icon"
        viewBox="0 0 90 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <polygon points="45,10 78,28 45,46 12,28" />
        <polyline points="12,44 45,62 78,44" />
        <polyline points="12,60 45,78 78,60" />
        <line x1="45" y1="46" x2="45" y2="78" strokeDasharray="3 3" />
        <circle cx="45" cy="28" r="7" />
      </svg>
    );
  }

  if (index === 1) {
    // 002: UI & Product Design — isometric wireframe interface cube
    return (
      <svg
        className="m-service-card__icon"
        viewBox="0 0 90 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <polygon points="45,12 76,29 76,63 45,80 14,63 14,29" />
        <line x1="45" y1="12" x2="45" y2="46" />
        <line x1="76" y1="29" x2="45" y2="46" />
        <line x1="14" y1="29" x2="45" y2="46" />
        <line x1="45" y1="46" x2="45" y2="80" />
        <polygon points="45,26 62,35 45,44 28,35" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (index === 2) {
    // 003: Prototyping & Testing — isometric linked nodes
    return (
      <svg
        className="m-service-card__icon"
        viewBox="0 0 90 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <polygon points="30,18 46,27 30,36 14,27" />
        <polygon points="60,36 76,45 60,54 44,45" />
        <polygon points="30,54 46,63 30,72 14,63" />
        <path d="M46,27 L60,36" strokeDasharray="3 3" />
        <path d="M60,54 L46,63" strokeDasharray="3 3" />
        <circle cx="30" cy="27" r="2.5" fill="currentColor" />
        <circle cx="60" cy="45" r="2.5" fill="currentColor" />
        <circle cx="30" cy="63" r="2.5" fill="currentColor" />
      </svg>
    );
  }

  // 004: Design Systems — isometric modular grid blocks
  return (
    <svg
      className="m-service-card__icon"
      viewBox="0 0 90 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <polygon points="45,12 62,21 45,30 28,21" />
      <polygon points="24,26 41,35 24,44 7,35" />
      <polygon points="66,26 83,35 66,44 49,35" />
      <polygon points="45,40 62,49 45,58 28,49" />
      <polyline points="28,49 28,67 45,76 62,67 62,49" />
      <line x1="45" y1="58" x2="45" y2="76" />
    </svg>
  );
}
