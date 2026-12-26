import { ImageResponse } from "next/og";

export const alt = "Atelier Residences: Reserva Imperiale, nos Jardins, em São Paulo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#17110e",
          color: "#fbf8f3",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 10 }}>ATELIER</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, letterSpacing: -3, lineHeight: 1.05 }}>Reserva Imperiale</div>
          <div style={{ marginTop: 24, fontSize: 36, color: "#d6bb92" }}>
            Residências de 520 a 680 m² nos Jardins, em São Paulo
          </div>
        </div>
      </div>
    ),
    size,
  );
}
