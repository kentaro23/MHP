"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

const LINKS = [
  { href: "/about", label: "About", key: "about" },
  { href: "/clinics", label: "Clinics", key: "clinics" },
  { href: "/doctors", label: "Doctors", key: "doctors" },
  { href: "/ir", label: "IR", key: "ir" },
  { href: "/news", label: "News", key: "news" },
  { href: "/careers", label: "Careers", key: "careers" },
];

function activeKey(pathname: string): string {
  if (pathname === "/" || pathname === "") return "index";
  const seg = pathname.split("/").filter(Boolean)[0] || "index";
  return seg;
}

export default function SiteNav() {
  const pathname = usePathname();
  const active = activeKey(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lang, setLang] = useState<"ja" | "en">("ja");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("medixus.lang") as "ja" | "en" | null;
      if (saved) {
        setLang(saved);
        document.documentElement.setAttribute("data-lang", saved);
      }
    } catch {}
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  function setLangValue(next: "ja" | "en") {
    setLang(next);
    document.documentElement.setAttribute("data-lang", next);
    try {
      localStorage.setItem("medixus.lang", next);
    } catch {}
  }

  return (
    <header className={`site-nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <LogoMark />
          <span className="nav-logo-text">MEDIXUS</span>
        </Link>
        <nav className="nav-links">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className={active === l.key ? "active" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="lang-switch">
            <button
              className={`lang-btn${lang === "ja" ? " active" : ""}`}
              onClick={() => setLangValue("ja")}
              type="button"
            >
              JA
            </button>
            <span className="lang-sep">/</span>
            <button
              className={`lang-btn${lang === "en" ? " active" : ""}`}
              onClick={() => setLangValue("en")}
              type="button"
            >
              EN
            </button>
          </div>
          <Link href="/contact" className="btn btn-primary nav-cta">
            お問い合わせ
          </Link>
        </div>
        <button
          className={`nav-burger${drawerOpen ? " open" : ""}`}
          aria-label="menu"
          onClick={() => setDrawerOpen((o) => !o)}
          type="button"
        >
          <span />
          <span />
        </button>
      </div>
      <div className={`nav-drawer${drawerOpen ? " open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.key} href={l.href}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="btn btn-primary">
          お問い合わせ
        </Link>
      </div>
    </header>
  );
}
