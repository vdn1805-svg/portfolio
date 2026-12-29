import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { home, profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read here, outside the function, so the image is made once at build time.
const photo = await readFile(join(process.cwd(), "public", home.photo.src));
const photoUrl = `data:image/jpeg;base64,${photo.toString("base64")}`;

/** The picture people see when the site is shared, for example on LinkedIn. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 72,
        background: "#0c1130",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
        <div style={{ fontSize: 28, color: "#a5b4fc" }}>{home.hero.label}</div>
        <div style={{ marginTop: 20, fontSize: 68, lineHeight: 1.1 }}>
          {profile.name}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#d1d5db",
          }}
        >
          {home.hero.line}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not work inside ImageResponse */}
      <img
        src={photoUrl}
        alt=""
        width={360}
        height={480}
        style={{ borderRadius: 40, border: "4px solid #a5b4fc" }}
      />
    </div>,
    size,
  );
}
