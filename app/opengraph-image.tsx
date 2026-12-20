import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import profile from "@/content/profile.json";

export const alt = "Ixax Tavarez, lead full-stack developer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const ink = "#291f1c";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fffef9",
        color: ink,
        display: "flex",
        flexDirection: "column",
        padding: "48px 70px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderBottom: "3px solid " + ink,
          paddingBottom: 20,
          fontSize: 32,
        }}
      >
        <svg width="60" height="48" viewBox="0 0 44 36">
          <circle cx="22" cy="18" r="17" fill="#b9e8ff" />
          <path
            d="M12 10 3 18l9 8M32 10l9 8-9 8M26 5l-8 26"
            fill="none"
            stroke={ink}
            strokeWidth="3.5"
          />
        </svg>
        <span style={{ marginLeft: 14 }}>{profile.name}</span>
        <span style={{ marginLeft: "auto", fontSize: 26 }}>
          ixaxtavarez.com
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexGrow: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 94,
            letterSpacing: "-3px",
            lineHeight: 1.08,
          }}
        >
          <span>Hello, world.</span>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span>I’m</span>
            <span
              style={{
                marginLeft: 20,
                background: "linear-gradient(transparent 58%, #ffdf46 58%)",
              }}
            >
              Ixax.
            </span>
          </div>
          <span style={{ marginTop: 38, fontSize: 40, letterSpacing: "-1px" }}>
            Lead full-stack developer
          </span>
        </div>
        <div
          style={{
            display: "flex",
            width: 398,
            height: 398,
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 39,
              width: 370,
              height: 370,
              borderRadius: "50%",
              background: "#ffdf46",
            }}
          />
          {/* ImageResponse embeds the local JPEG directly in the generated PNG. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            width={370}
            height={370}
            style={{ borderRadius: "50%", border: "3px solid " + ink }}
            src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
            alt="Ixax Tavarez"
          />
        </div>
      </div>
    </div>,
    size,
  );
}
