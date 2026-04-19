export default function SectionWave() {
  return (
    <svg
      viewBox="0 0 1600 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="sw-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F0F4FF" stopOpacity="1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="1600" height="400" fill="url(#sw-fade)" />
      <g fill="none" strokeLinecap="round">
        <path d="M 0 200 Q 400 100 800 180 T 1600 160" stroke="#1E2761" strokeOpacity="0.08" strokeWidth="1" />
        <path d="M 0 240 Q 400 140 800 220 T 1600 200" stroke="#0D9488" strokeOpacity="0.12" strokeWidth="1" />
        <path d="M 0 280 Q 400 180 800 260 T 1600 240" stroke="#0891B2" strokeOpacity="0.1" strokeWidth="1" />
        <path d="M 0 320 Q 400 220 800 300 T 1600 280" stroke="#1E2761" strokeOpacity="0.06" strokeWidth="1" />
      </g>
    </svg>
  );
}
