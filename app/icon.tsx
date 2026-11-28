import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          background: "#780000",
          borderRadius: "6px",
          border: "1px solid #f2e8cf",
          color: "#f2e8cf",
          fontWeight: 900,
          fontSize: "16px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        AK.
      </div>
    ),
    { ...size }
  );
}
