import Link from "next/link";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

export default function DoctorsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">
            For Doctors · タイミー型マッチング
          </span>
          <h1>
            空き時間を、<em>最高の医療</em>に。
          </h1>
          <p className="page-hero-lede">
            Medixusは、登録医師が空き時間にオンライン診療で参加できる、タイミー型の医師マッチングプラットフォーム。30秒でマッチング、従量課金で報酬が発生します。
          </p>
          <div className="page-hero-en">
            On-demand Doctor Network · Open for Registration
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">How It Works</span>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,48px)",
                color: "var(--navy-900)",
                marginTop: 16,
                letterSpacing: "-0.02em",
              }}
            >
              3ステップで、診療開始。
            </h2>
          </div>
          <div className="how-steps">
            <div className="how-step reveal">
              <div className="how-step-num">01</div>
              <div className="how-step-title">登録・審査</div>
              <div className="how-step-desc">
                医師免許・専門科を登録。簡易な審査を経て、医師プロフィールが承認されます。
              </div>
            </div>
            <div className="how-step reveal reveal-delay-1">
              <div className="how-step-num">02</div>
              <div className="how-step-title">稼働予定を設定</div>
              <div className="how-step-desc">
                対応可能な時間帯・診療科を設定。アプリで通知を受け取る準備が整います。
              </div>
            </div>
            <div className="how-step reveal reveal-delay-2">
              <div className="how-step-num">03</div>
              <div className="how-step-title">通知 → 承諾 → 診療</div>
              <div className="how-step-desc">
                混雑した店舗から通知が届く。承諾すると30秒以内にオンライン診療がスタート。
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">Earnings</span>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,48px)",
                color: "var(--navy-900)",
                marginTop: 16,
                letterSpacing: "-0.02em",
              }}
            >
              稼働した分だけ、報酬に。
            </h2>
            <p
              style={{
                marginTop: 16,
                color: "var(--ink-600)",
                lineHeight: 1.8,
              }}
            >
              従量課金モデル。1件単位で報酬が発生し、稼働が月給を圧迫することはありません。副業としても、主業としても。
            </p>
          </div>

          <div className="earnings-card reveal">
            <span
              className="inline-badge teal"
              style={{
                background: "rgba(45,212,191,0.15)",
                color: "var(--teal-400)",
              }}
            >
              Estimated Earnings
            </span>
            <div className="earnings-grid">
              <div>
                <div className="earn-num">
                  8,000<span className="u">円/件</span>
                </div>
                <div className="earn-label">1診療あたり標準報酬</div>
              </div>
              <div>
                <div className="earn-num">
                  30<span className="u">秒</span>
                </div>
                <div className="earn-label">マッチングまでの平均時間</div>
              </div>
              <div>
                <div className="earn-num">
                  15<span className="u">分</span>
                </div>
                <div className="earn-label">1診療あたりの目安時間</div>
              </div>
            </div>
          </div>

          <div className="feature-list reveal" style={{ marginTop: 72 }}>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">完全フリーランス型</div>
                <div className="feature-desc">
                  シフト・常勤不要。本業の合間や夜間など、都合に合わせて稼働可能。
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
                <div className="feature-title">自宅から参加可能</div>
                <div className="feature-desc">
                  PCとWebカメラがあればOK。通勤・移動不要のオンライン診療。
                </div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M4 11l4 4 10-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">AI問診データを共有</div>
                <div className="feature-desc">
                  患者の問診結果はAIで事前整理。初見でもスムーズに診療開始。
                </div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M11 3v18M3 11h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="feature-title">診療科目の選択制</div>
                <div className="feature-desc">
                  ご自身の専門・得意分野のみ対応。研修医・若手医師のサポートも対応。
                </div>
              </div>
            </div>
          </div>

          <div className="cta-card reveal" style={{ marginTop: 72 }}>
            <div>
              <h3>登録医師募集中</h3>
              <p>
                一緒に「医療のオートスケーリング」を実現しませんか。事前登録はスマホ1分で完了します。
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary">
              医師として事前登録 →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
