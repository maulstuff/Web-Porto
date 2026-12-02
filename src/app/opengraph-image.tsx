import { ImageResponse } from "next/og";
import { PERSON_LOCATION, PERSON_NAME, PERSON_ROLE, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — ${PERSON_NAME}, ${PERSON_ROLE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 90% 10%, rgba(2, 73, 217, 0.38), transparent 48%), linear-gradient(135deg, #06080f 0%, #0b1020 65%, #06080f 100%)",
          color: "#f8f9fc",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.8px",
            }}
          >
            {SITE_NAME}
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                background: "#3b82f6",
                marginLeft: 10,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#9aa5be",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {PERSON_LOCATION}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 16,
              letterSpacing: 3,
              color: "#93c5fd",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: 8, height: 8, background: "#0249d9" }} />
            PORTFOLIO & CASE STUDIES
          </div>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.05,
              letterSpacing: "-2.5px",
              fontWeight: 600,
              maxWidth: 980,
            }}
          >
            {PERSON_NAME}
          </div>
          <div style={{ fontSize: 30, color: "#b6c0d4" }}>{PERSON_ROLE}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 17,
            color: "#8a96ad",
          }}
        >
          <span>Crafting clear, human-centered digital experiences.</span>
          <span>mlstvff.my.id</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
