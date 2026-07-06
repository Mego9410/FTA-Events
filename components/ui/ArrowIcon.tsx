export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "arw"}
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
    >
      <path
        d="M3 8h9M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
