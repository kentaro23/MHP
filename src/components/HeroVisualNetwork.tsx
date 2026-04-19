export default function HeroVisualNetwork() {
  return (
    <div className="hero-visual" id="hero-visual">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="hv-glow-teal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#0D9488" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hv-glow-cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0891B2" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#0891B2" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hv-glow-navy" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E2761" stopOpacity="0.14" />
            <stop offset="80%" stopColor="#1E2761" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hv-line" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#0D9488" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0891B2" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="hv-line-navy" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#1E2761" stopOpacity="0" />
            <stop offset="50%" stopColor="#1E2761" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E2761" stopOpacity="0" />
          </linearGradient>
          <pattern id="hv-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#1E2761" strokeOpacity="0.04" strokeWidth="0.5" />
          </pattern>
        </defs>

        <rect width="1600" height="900" fill="url(#hv-grid)" />

        <circle className="hv-orb" cx="1200" cy="260" r="360" fill="url(#hv-glow-teal)" />
        <circle className="hv-orb hv-orb-2" cx="300" cy="650" r="420" fill="url(#hv-glow-cyan)" />
        <circle cx="800" cy="450" r="500" fill="url(#hv-glow-navy)" />

        <g transform="translate(1100,400)">
          <circle className="hv-pulse" r="0" fill="none" stroke="#0D9488" strokeWidth="1" strokeOpacity="0.5" />
          <circle className="hv-pulse hv-pulse-2" r="0" fill="none" stroke="#0D9488" strokeWidth="1" strokeOpacity="0.5" />
          <circle className="hv-pulse hv-pulse-3" r="0" fill="none" stroke="#0891B2" strokeWidth="1" strokeOpacity="0.5" />
        </g>

        <g strokeLinecap="round" fill="none">
          <path id="hv-r1" d="M 1100 400 Q 900 350 720 420" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path id="hv-r2" d="M 1100 400 Q 1260 260 1420 200" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path id="hv-r3" d="M 1100 400 Q 1040 600 940 720" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path id="hv-r4" d="M 1100 400 Q 1240 520 1380 620" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path id="hv-r5" d="M 1100 400 Q 860 480 600 580" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path id="hv-r6" d="M 1100 400 Q 1140 220 1220 120" stroke="url(#hv-line)" strokeWidth="1.2" />
          <path d="M 720 420 Q 780 560 600 580" stroke="url(#hv-line)" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 1420 200 Q 1340 320 1220 120" stroke="url(#hv-line)" strokeWidth="0.8" strokeOpacity="0.6" />
          <path d="M 940 720 Q 1160 700 1380 620" stroke="url(#hv-line)" strokeWidth="0.8" strokeOpacity="0.6" />
        </g>

        <path className="hv-flow" d="M 80 820 Q 500 700 900 760 T 1560 700" stroke="#0D9488" strokeOpacity="0.4" strokeWidth="1" fill="none" />
        <path className="hv-flow" d="M 40 120 Q 400 200 820 140 T 1560 180" stroke="#0891B2" strokeOpacity="0.35" strokeWidth="1" fill="none" style={{ animationDuration: "22s" }} />

        <g>
          <circle cx="1100" cy="400" r="6" fill="#0D9488" />
          <circle cx="1100" cy="400" r="14" fill="none" stroke="#0D9488" strokeOpacity="0.3" />
          <circle cx="1100" cy="400" r="26" fill="none" stroke="#0D9488" strokeOpacity="0.15" />
          <circle className="hv-node" cx="720" cy="420" r="4" fill="#1E2761" />
          <circle className="hv-node hv-node-2" cx="1420" cy="200" r="4" fill="#0891B2" />
          <circle className="hv-node hv-node-3" cx="940" cy="720" r="4" fill="#0D9488" />
          <circle className="hv-node hv-node-4" cx="1380" cy="620" r="4" fill="#1E2761" />
          <circle className="hv-node hv-node-5" cx="600" cy="580" r="4" fill="#0891B2" />
          <circle className="hv-node hv-node-6" cx="1220" cy="120" r="4" fill="#0D9488" />
        </g>

        <g fill="#0D9488">
          <circle r="3" className="hv-particle" style={{ offsetPath: "path('M 720 420 Q 900 350 1100 400')", animationDuration: "3.2s" }} />
          <circle r="3" className="hv-particle" style={{ offsetPath: "path('M 1420 200 Q 1260 260 1100 400')", animationDuration: "4s", animationDelay: "0.6s" }} />
          <circle r="3" className="hv-particle" style={{ offsetPath: "path('M 940 720 Q 1040 600 1100 400')", animationDuration: "3.6s", animationDelay: "1.2s" }} />
          <circle r="3" fill="#0891B2" className="hv-particle" style={{ offsetPath: "path('M 1380 620 Q 1240 520 1100 400')", animationDuration: "4.4s", animationDelay: "1.8s" }} />
          <circle r="3" fill="#0891B2" className="hv-particle" style={{ offsetPath: "path('M 600 580 Q 860 480 1100 400')", animationDuration: "5s", animationDelay: "0.3s" }} />
          <circle r="3" className="hv-particle" style={{ offsetPath: "path('M 1220 120 Q 1140 220 1100 400')", animationDuration: "3.8s", animationDelay: "2.2s" }} />
        </g>

        <g transform="translate(80,500)">
          <path
            className="hv-ecg-path"
            d="M 0 60 L 120 60 L 140 60 L 155 30 L 170 90 L 185 20 L 200 70 L 220 60 L 400 60 L 420 60 L 435 40 L 450 80 L 470 60 L 700 60"
            stroke="#0D9488"
            strokeWidth="1.2"
            fill="none"
            strokeOpacity="0.65"
          />
        </g>
      </svg>
    </div>
  );
}
