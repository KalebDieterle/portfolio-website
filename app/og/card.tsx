import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };

/** Social preview: a title, a line of text and a footer on the site's dark ground. */
export function previewCard(title: string, text: string, footer: string) {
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
          background: "#17181c",
          color: "#f5f5f7",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, letterSpacing: -3 }}>{title}</div>
          <div
            style={{
              fontSize: 40,
              lineHeight: 1.35,
              marginTop: 28,
              color: "#c9c9cf",
            }}
          >
            {text}
          </div>
        </div>
        <div style={{ fontSize: 32, color: "#a5a5ad" }}>{footer}</div>
      </div>
    ),
    size,
  );
}
