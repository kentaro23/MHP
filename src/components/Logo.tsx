export function LogoMark() {
  return (
    <span className="nav-logo-mark" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.2" />
        <path d="M11 3 V19 M3 11 H19" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="11" cy="11" r="3" fill="currentColor" />
      </svg>
    </span>
  );
}

export function ArrowIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path
        d="M3 7h8M7 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
