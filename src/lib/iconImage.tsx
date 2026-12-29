import { ImageResponse } from "next/og";

/** The site icon: a tiny network on the accent colour. */
export function iconImage(size: number, rounded: boolean) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#4338ca",
        borderRadius: rounded ? size * 0.24 : 0,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 48 48">
        <path
          d="M13 14L24 35M35 14L24 35M13 14L35 14"
          stroke="#a5b4fc"
          strokeWidth="4"
          fill="none"
        />
        <circle cx="13" cy="14" r="6" fill="#ffffff" />
        <circle cx="35" cy="14" r="6" fill="#ffffff" />
        <circle cx="24" cy="35" r="7" fill="#ffffff" />
      </svg>
    </div>,
    { width: size, height: size },
  );
}
