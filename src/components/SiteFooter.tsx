import Link from "next/link";
import { LogoMark } from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="nav-logo" style={{ pointerEvents: "none" }}>
              <LogoMark />
              <span className="nav-logo-text">MEDIXUS</span>
            </div>
            <p className="footer-tagline">医療を、インフラに。</p>
            <p className="footer-caption en">Healthcare, as infrastructure.</p>
          </div>
          <div className="footer-cols">
            <div>
              <div className="footer-col-title">Company</div>
              <Link href="/about">About</Link>
              <Link href="/about#team">Team</Link>
              <Link href="/news">News</Link>
              <Link href="/careers">Careers</Link>
            </div>
            <div>
              <div className="footer-col-title">Service</div>
              <Link href="/clinics">Medixus Zero</Link>
              <Link href="/doctors">Doctors</Link>
              <Link href="/clinics#book">予約</Link>
            </div>
            <div>
              <div className="footer-col-title">Investors</div>
              <Link href="/ir">IR Overview</Link>
              <Link href="/ir#deck">Pitch Deck</Link>
              <Link href="/contact">Contact IR</Link>
            </div>
            <div>
              <div className="footer-col-title">Contact</div>
              <Link href="/contact">お問い合わせ</Link>
              <a href="mailto:hello@medixus.jp">hello@medixus.jp</a>
            </div>
          </div>
        </div>
        <div className="footer-base">
          <div className="footer-meta">
            <span>© 2026 Medixus, Inc.</span>
            <span className="mono" style={{ color: "var(--ink-400)" }}>
              v1.0 · Tokyo, JP
            </span>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">特定商取引法</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
