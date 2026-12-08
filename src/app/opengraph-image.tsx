import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ODIA SERVICES PLUS, graphisme, sérigraphie et imprimerie";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#35105d", color: "white" }}>
        <div style={{ fontSize: 34 }}>ODIA SERVICES PLUS</div>
        <div style={{ fontSize: 96, lineHeight: 1.05, marginTop: 24 }}>Donnez vie à vos idées.</div>
        <div style={{ width: 160, height: 10, background: "#f58213", margin: "40px 0" }} />
        <div style={{ fontSize: 32 }}>Graphisme, sérigraphie et imprimerie à Abomey-Calavi</div>
      </div>
    ),
    size,
  );
}
