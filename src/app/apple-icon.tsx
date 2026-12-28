import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          background: "linear-gradient(135deg, #eab308 0%, #c98b12 52%, #855704 100%)",
        }}
      >
        <svg viewBox="0 0 64 64" width="136" height="136">
          <path
            d="M17 11 H35 L46 22 V49 A3.5 3.5 0 0 1 42.5 52.5 H17 A3.5 3.5 0 0 1 13.5 49 V14.5 A3.5 3.5 0 0 1 17 11 Z"
            fill="#ffffff"
          />
          <path d="M35 11 V20 A2 2 0 0 0 37 22 H46 Z" fill="#fde68a" />
          <path
            d="M20.5 26 H31.5 M20.5 33.5 H36.5 M20.5 41 H28.5"
            stroke="#b0780b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx="42.5"
            cy="43.5"
            r="11.5"
            fill="#6b4506"
            stroke="#ffffff"
            strokeWidth="3.2"
          />
          <path
            d="M37.5 43.5 L40.9 46.9 L47.6 40.1"
            fill="none"
            stroke="#fef08a"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
