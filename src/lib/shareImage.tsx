import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/data";

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageContentType = "image/png";
export const shareImageAlt = `${site.name} — ${site.tagline}`;

type ShareImageOptions = {
  eyebrow?: string;
  headline?: string;
};

export async function renderShareImage(options: ShareImageOptions = {}) {
  const logo = await readFile(
    join(process.cwd(), "public/branding/valtrex-logo.jpg"),
  );
  const src = `data:image/jpeg;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0D0F",
          color: "#FAF3E1",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <img src={src} width={84} height={84} alt="" />
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 4,
              fontWeight: 700,
            }}
          >
            {site.name}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {options.headline ? (
            <>
              <div
                style={{
                  display: "flex",
                  fontSize: 24,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "#9CA3AF",
                  marginBottom: 16,
                }}
              >
                {options.eyebrow ?? "Blog"}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 52,
                  lineHeight: 1.08,
                  maxWidth: "980px",
                }}
              >
                {options.headline}
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05 }}>
                {site.tagline.replace(" Our Code.", "")}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 12,
                  fontSize: 64,
                  lineHeight: 1.05,
                  color: "#FF6D1F",
                }}
              >
                Our Code.
              </div>
            </>
          )}
        </div>
      </div>
    ),
    { ...shareImageSize },
  );
}
