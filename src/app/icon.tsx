import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          background: "linear-gradient(135deg, #06080f 0%, #0d1633 100%)",
          border: "2px solid #0249d9",
          color: "#ffffff",
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        AM
      </div>
    ),
    { ...size },
  );
}
