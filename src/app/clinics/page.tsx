import Link from "next/link";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

export default function ClinicsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">Medixus Zero · AI Clinic</span>
          <h1>
            5,000万円のクリニックを、<em>460万円</em>で。
          </h1>
          <p className="page-hero-lede">
            Medixus Zeroは、AIが問診・トリアージ・事務を担う次世代のAIクリニック。開業コスト95%削減、医師一人で運営可能。2030年までに全国300店舗展開。
          </p>
          <div className="page-hero-en">
            Autonomous AI Clinic · Launching Summer 2026
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">Cost Revolution</span>
              <h2>
                開業コスト、
                <br />
                95%削減。
              </h2>
              <p>
                従来のクリニック開業には5,000万円の初期投資が必要でした。設備・内装・人件費・医事事務システム — 全てが医師の挑戦を阻む壁でした。Medixus Zeroは、AIでこの壁を壊します。
              </p>
            </div>
            <div className="cost-compare">
              <div className="cost-card">
                <div className="cost-label">Traditional Clinic</div>
                <div className="cost-title">従来の開業</div>
                <div className="cost-amount">
                  5,000<span className="unit">万円</span>
                </div>
                <div className="cost-breakdown">
                  <div className="cost-row"><span>内装・設備</span><span className="v">¥20M</span></div>
                  <div className="cost-row"><span>医療機器</span><span className="v">¥15M</span></div>
                  <div className="cost-row"><span>電子カルテ・事務</span><span className="v">¥8M</span></div>
                  <div className="cost-row"><span>人件費(初期)</span><span className="v">¥7M</span></div>
                </div>
              </div>
              <div className="cost-card highlight">
                <div className="cost-label">Medixus Zero</div>
                <div className="cost-title">AIクリニック</div>
                <div className="cost-amount">
                  460<span className="unit">万円</span>
                </div>
                <div className="cost-delta">↓ 95% 削減</div>
                <div className="cost-breakdown">
                  <div className="cost-row"><span>コンパクト内装</span><span className="v">¥2.0M</span></div>
                  <div className="cost-row"><span>AI問診端末</span><span className="v">¥1.2M</span></div>
                  <div className="cost-row"><span>Medixus OS (SaaS)</span><span className="v">¥0.8M</span></div>
                  <div className="cost-row"><span>初期運転資金</span><span className="v">¥0.6M</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">How It Works</span>
              <h2>
                AIが、
                <br />
                クリニックを動かす。
              </h2>
              <p>
                受付・問診・トリアージ・事務・会計。従来は複数のスタッフと紙が介在した業務を、AIとアプリが一貫して担います。医師は診療だけに集中できます。
              </p>
            </div>
            <div>
              <div className="ar-diagram">
                <div className="ar-grid">
                  <div className="ar-item">
                    <div className="ar-item-icon">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <rect x="6" y="4" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M10 10h8M10 14h8M10 18h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="ar-item-title">AI問診</div>
                    <div className="ar-item-sub">Smart Triage</div>
                  </div>
                  <div className="ar-item">
                    <div className="ar-item-icon">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M14 8v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="ar-item-title">自動受付</div>
                    <div className="ar-item-sub">Check-in</div>
                  </div>
                  <div className="ar-item">
                    <div className="ar-item-icon">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M4 14h6l2-6 4 12 2-6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="ar-item-title">症状解析</div>
                    <div className="ar-item-sub">AI Scoring</div>
                  </div>
                  <div className="ar-item">
                    <div className="ar-item-icon">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <rect x="5" y="6" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M5 10h18M10 16h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="ar-item-title">自動会計</div>
                    <div className="ar-item-sub">Checkout</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="book">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">For Patients</span>
            <h2
              style={{
                fontSize: "clamp(32px,4.5vw,56px)",
                color: "var(--navy-900)",
                letterSpacing: "-0.02em",
                marginTop: 16,
              }}
            >
              来院・予約
            </h2>
            <p
              style={{
                marginTop: 16,
                color: "var(--ink-600)",
                lineHeight: 1.8,
              }}
            >
              スマホで数タップ。予約・問診・決済までアプリ内で完結します。混雑時はオンライン診療に自動で切替。
            </p>
          </div>

          <div className="feature-list reveal">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <rect x="4" y="3" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M8 3v-1M14 3v-1M4 8h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">アプリで予約・問診</div>
                <div className="feature-desc">
                  来院前にすべて完結。クリニック到着時には診察準備完了。
                </div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">待ち時間を可視化</div>
                <div className="feature-desc">
                  リアルタイムで混雑状況を把握。予測待ち時間を常に表示。
                </div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <rect x="3" y="6" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="11" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <div className="feature-title">オンライン切替</div>
                <div className="feature-desc">
                  混雑時はオンライン診療に自動で誘導。自宅から受診可能。
                </div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M3 11l4 4 12-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">自動決済・処方</div>
                <div className="feature-desc">
                  診察後の決済・処方箋発行まで自動化。調剤薬局と連携配送も。
                </div>
              </div>
            </div>
          </div>

          <div className="cta-card reveal" style={{ marginTop: 72 }}>
            <div>
              <h3>
                1号店「Medixus Zero 渋谷」
                <br />
                2026年夏、開院予定
              </h3>
              <p>
                オープン前に事前登録いただくと、優先予約・オープン特典をご案内します。
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary">
              事前登録する →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
