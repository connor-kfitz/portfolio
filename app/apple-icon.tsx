import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
        <rect width="64" height="64" fill="#14B8A4" />
        <path
          d="M36 44.5A14 14 0 1 1 28 19H50"
          fill="none"
          stroke="#091315"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40.5" cy="33" r="4.5" fill="#091315" />
      </svg>
    ),
    size
  );
}
