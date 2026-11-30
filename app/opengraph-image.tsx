import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.handle} — portofolio kerja`;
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
          background: "#f4efe4",
          padding: 72,
          color: "#22201c",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span> CATATAN KERJA · 2026 </span>
          <span> {site.handle} </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.02, fontWeight: 700, maxWidth: 980 }}>
            Aplikasi yang bisa dipakai, bukan cuma jalan di localhost.
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#6a655c" }}>
            9 repo GitHub · 4 aplikasi live · 54 pasar Semarang
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#c65f36" }}>
          {site.url}
        </div>
      </div>
    ),
    size,
  );
}
