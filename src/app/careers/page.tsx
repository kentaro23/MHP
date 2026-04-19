import Link from "next/link";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

const VALUES = [
  {
    num: "01 · PATIENT FIRST",
    title: "患者を、中心に。",
    desc: "すべての意思決定の基準は「患者にとって本当にいいか」。技術も事業も、そこから逆算する。",
  },
  {
    num: "02 · SHIP FAST",
    title: "速く、届ける。",
    desc: "医療を変えるために、完璧を待たず、小さく早く届けて学ぶ。Doneが Perfectに勝る。",
  },
  {
    num: "03 · BUILD INFRA",
    title: "インフラを、作る。",
    desc: "目の前の課題解決だけでなく、100年使われる基盤を作る覚悟で設計する。",
  },
];

const ROLES = [
  {
    dept: "Engineering",
    type: "Full-time · Tokyo",
    title: "Software Engineer (Founding)",
    desc: "Medixus OSのフルスタック開発。AI/ML・医療データ・リアルタイムマッチング基盤を一緒に設計。",
  },
  {
    dept: "Design",
    type: "Full-time · Tokyo",
    title: "Product Designer (Founding)",
    desc: "患者アプリ・医師アプリ・クリニック端末のUX全体を設計。医療らしいUIを再発明する。",
  },
  {
    dept: "Clinical",
    type: "Full-time · Tokyo",
    title: "Clinical Lead (MD)",
    desc: "臨床経験を持つ医師として、プロダクトと医療現場の橋渡し。品質と安全性を担保。",
  },
  {
    dept: "Operations",
    type: "Full-time · Tokyo",
    title: "Operations Lead",
    desc: "1号店オペレーション設計、多店舗展開プレイブック作成、事業推進全般。",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">Careers · We&apos;re Hiring</span>
          <h1>
            医療を変える仲間を、<em>探しています</em>。
          </h1>
          <p className="page-hero-lede">
            Medixusは、医療を「インフラ」に変える挑戦の始まりの段階です。創業メンバーとして、ゼロから未来を設計する仲間を求めています。
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">Our Values</span>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,48px)",
                color: "var(--navy-900)",
                marginTop: 16,
                letterSpacing: "-0.02em",
              }}
            >
              私たちが大切にしていること。
            </h2>
          </div>
          <div className="values">
            {VALUES.map((v, i) => (
              <div
                key={v.num}
                className={`value-card reveal${i > 0 ? ` reveal-delay-${i}` : ""}`}
              >
                <div className="value-num">{v.num}</div>
                <div className="value-title">{v.title}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">Open Roles</span>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,48px)",
                color: "var(--navy-900)",
                marginTop: 16,
                letterSpacing: "-0.02em",
              }}
            >
              募集中のポジション
            </h2>
          </div>
          <div className="role-list">
            {ROLES.map((r, i) => (
              <Link
                key={r.title}
                href="/contact"
                className={`role reveal${i > 0 ? ` reveal-delay-${i}` : ""}`}
              >
                <div>
                  <div className="role-dept">{r.dept}</div>
                  <div className="role-type">{r.type}</div>
                </div>
                <div>
                  <div className="role-title">{r.title}</div>
                  <div className="role-desc">{r.desc}</div>
                </div>
                <div className="role-arrow">→</div>
              </Link>
            ))}
          </div>
          <div
            style={{
              marginTop: 40,
              textAlign: "center",
              color: "var(--ink-600)",
              fontSize: 13,
            }}
          >
            ポジション一覧にない方も、お気軽に
            <Link
              href="/contact"
              style={{ color: "var(--teal-600)", fontWeight: 600 }}
            >
              ご相談ください
            </Link>
            。
          </div>
        </div>
      </section>
    </>
  );
}
