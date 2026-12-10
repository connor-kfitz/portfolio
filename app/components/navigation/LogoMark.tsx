// The ligature mark, tile included: the same artwork as public/favicon.svg.
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#0F756D" />
      <path
        d="M36 44.5A14 14 0 1 1 28 19H50"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="40.5" cy="33" r="4.5" fill="#FFFFFF" />
    </svg>
  );
}
