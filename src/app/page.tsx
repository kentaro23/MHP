import Link from "next/link";
import CountUp from "@/components/CountUp";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";
import { ArrowIcon } from "@/components/Logo";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVisualNetwork />
        <div className="container hero-content">
          <div className="hero-eyebrow reveal">
            <span className="hero-eyebrow-dot" />
            <span className="hero-eyebrow-text">Medixus Inc.</span>
            <span className="hero-eyebrow-sep">·</span>
            <span>Seed Stage · Tokyo, JP</span>
          </div>

          <h1 className="hero-title reveal reveal-delay-1">
            <span className="line">すべての人に、</span>
            <span className="line">
              <em>最高の医療</em>を。
            </span>
            <span className="en-sub">Healthcare, as infrastructure.</span>
          </h1>

          <p className="hero-lede reveal reveal-delay-2">
            Medixusは「医療のオートスケーリング」を実現するAIスタートアップです。
            <br />
            自社AIクリニック網と、30秒で医師をマッチングするOSで、
            <br />
            いつでも、どこでも、誰でも、必要な医療にアクセスできる社会をつくります。
          </p>

          <div className="hero-actions reveal reveal-delay-3">
            <Link href="/about" className="btn btn-primary">
              Medixusについて
              <ArrowIcon />
            </Link>
            <Link href="/doctors" className="btn btn-secondary">
              医師として参加する
            </Link>
            <Link href="/ir" className="btn btn-ghost">
              投資家向け資料 →
            </Link>
          </div>

          <div className="coming-soon reveal reveal-delay-4">
            <span>1号店「Medixus Zero 渋谷」2026年夏オープン予定</span>
          </div>
        </div>

        <div className="hero-meta">
          <div className="hero-meta-marks">
            <div className="hero-meta-item">LAT 35.6595° N</div>
            <div className="hero-meta-item">LON 139.7006° E</div>
          </div>
          <div className="hero-meta-marks">
            <div className="hero-meta-item">v1.0 · 2026</div>
          </div>
        </div>

        <div className="scroll-cue">
          <span>SCROLL</span>
          <span className="scroll-cue-line" />
        </div>
      </section>

      <section className="metrics-row">
        <div className="container">
          <div className="metrics-grid">
            <div className="metric reveal">
              <div className="metric-value">
                <CountUp value={30} duration={1200} />
                <span className="suffix">秒</span>
              </div>
              <div className="metric-label">医師マッチング時間</div>
              <div className="metric-en">Matching Time</div>
            </div>
            <div className="metric reveal reveal-delay-1">
              <div className="metric-value">
                <CountUp value={95} duration={1400} />
                <span className="suffix">%</span>
              </div>
              <div className="metric-label">クリニック開業コスト削減</div>
              <div className="metric-en">Cost Reduction</div>
            </div>
            <div className="metric reveal reveal-delay-2">
              <div className="metric-value">
                <CountUp value={300} duration={1600} />
                <span className="suffix">店舗</span>
              </div>
              <div className="metric-label">2030年までの展開目標</div>
              <div className="metric-en">Clinics by 2030</div>
            </div>
            <div className="metric reveal reveal-delay-3">
              <div className="metric-value">
                <CountUp value={100} duration={1800} />
                <span className="suffix">億円</span>
              </div>
              <div className="metric-label">2030年 売上計画</div>
              <div className="metric-en">Revenue Target</div>
            </div>
          </div>
        </div>
      </section>

      <section className="vision-strip">
        <div className="container vision-strip-content">
          <div className="vision-label reveal">— Our Vision —</div>
          <div className="vision-quote reveal reveal-delay-1">
            医療は、<span className="accent">スケールしない</span>。<br />
            だから私たちは、<br />
            医療を<span className="accent">インフラ</span>にする。
          </div>
          <div className="vision-quote-en reveal reveal-delay-2">
            Medicine doesn&apos;t scale. So we&apos;re making it infrastructure.
          </div>
        </div>
      </section>

      <section className="autoscale" id="autoscale">
        <div className="container">
          <div className="section-title reveal">
            <div className="section-title-label">
              <span className="section-title-num">01 /</span>
              <span className="section-title-en">Autoscaling</span>
            </div>
            <div>
              <h2>
                待ち時間を、<em>30秒</em>で解決する。
              </h2>
              <p className="section-lede">
                混雑してきたら、AIが即座に検知。登録医師がオンライン診療でジョインし、キャパシティが
                <em
                  style={{
                    fontStyle: "normal",
                    color: "var(--navy-700)",
                    fontWeight: 700,
                  }}
                >
                  その場でスケール
                </em>
                する。セブンイレブン × タイミーの医療版。
              </p>
            </div>
          </div>

          <div className="flow-diagram">
            <div className="flow-step reveal">
              <div className="flow-step-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flow-step-num">STEP 01</div>
              <div className="flow-step-title">待ち時間 15分超過</div>
              <div className="flow-step-desc">院内センサーと予約システムが、リアルタイムで滞留を検知。</div>
              <div className="flow-step-time">Detection</div>
              <div className="flow-connector" />
            </div>
            <div className="flow-step reveal reveal-delay-1">
              <div className="flow-step-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path
                    d="M4 11 L9 11 L11 6 L13 16 L15 11 L18 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flow-step-num">STEP 02</div>
              <div className="flow-step-title">Medixus OSが判定</div>
              <div className="flow-step-desc">
                AIが症状・科目・医師の稼働状況を即座に解析。最適なマッチング候補を抽出。
              </div>
              <div className="flow-step-time">AI Scoring</div>
              <div className="flow-connector" />
            </div>
            <div className="flow-step reveal reveal-delay-2">
              <div className="flow-step-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M5 6h12v9H8l-3 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <circle cx="9" cy="10" r="0.8" fill="currentColor" />
                  <circle cx="12" cy="10" r="0.8" fill="currentColor" />
                  <circle cx="15" cy="10" r="0.8" fill="currentColor" />
                </svg>
              </div>
              <div className="flow-step-num">STEP 03</div>
              <div className="flow-step-title">登録医師に通知</div>
              <div className="flow-step-desc">
                条件に合致する医師全員に、同時プッシュ。タイミー型の従量課金。
              </div>
              <div className="flow-step-time">Push Notify</div>
              <div className="flow-connector" />
            </div>
            <div className="flow-step reveal reveal-delay-3">
              <div className="flow-step-icon">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M7.5 11l2.5 2.5 4.5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flow-step-num">STEP 04</div>
              <div className="flow-step-title">30秒でマッチング</div>
              <div className="flow-step-desc">
                最速で承諾した医師がオンライン診療にジョイン。患者の待ち時間は増えない。
              </div>
              <div className="flow-step-time">Online Join</div>
            </div>
          </div>
        </div>
      </section>

      <section className="pillars">
        <div className="container">
          <div className="section-title reveal">
            <div className="section-title-label">
              <span className="section-title-num">02 /</span>
              <span className="section-title-en">Two Sides, One OS</span>
            </div>
            <div>
              <h2>
                物理とソフトウェア、<em>両輪で</em>医療を拡張する。
              </h2>
              <p className="section-lede">
                Medixusは、AIクリニックという「物理インフラ」と、医師マッチングOSという「ソフトウェア」を両輪で運営。単体のソリューションでは到達不可能なスケールを実現します。
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            <div className="pillar reveal">
              <span className="pillar-badge">01 · Physical</span>
              <h3>
                Medixus Zero
                <br />
                AIクリニック
              </h3>
              <div className="pillar-en">Autonomous Clinic</div>
              <p>
                従来5,000万円かかったクリニック開業を<strong>460万円</strong>
                に圧縮。AIが問診・トリアージ・事務を担い、医師一人で運営可能な次世代クリニック。2030年までに300店舗展開。
              </p>
              <Link href="/clinics" className="pillar-cta">
                Medixus Zeroを見る
                <ArrowIcon />
              </Link>
            </div>
            <div className="pillar reveal reveal-delay-1">
              <span className="pillar-badge">02 · Software</span>
              <h3>
                Medixus OS
                <br />
                医師マッチング
              </h3>
              <div className="pillar-en">On-demand Doctor Network</div>
              <p>
                医師不足時に30秒でオンライン医師をマッチング。登録医師は空き時間に稼働し従量課金で報酬を得る、
                <strong>タイミー型</strong>の全く新しい働き方。
              </p>
              <Link href="/doctors" className="pillar-cta">
                登録医師として参加
                <ArrowIcon />
              </Link>
            </div>
            <div className="pillar reveal reveal-delay-2">
              <span className="pillar-badge">03 · Patient</span>
              <h3>
                患者体験
                <br />
                待ち時間ゼロ
              </h3>
              <div className="pillar-en">Zero-wait Care</div>
              <p>
                予約・問診・決済までスマホで完結。混雑時はオンライン診療に自動で切替。必要なときに必要な医療へ、最短距離でアクセス。
              </p>
              <Link href="/clinics#book" className="pillar-cta">
                来院・予約を見る
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="news-preview">
        <div className="container">
          <div className="section-title reveal">
            <div className="section-title-label">
              <span className="section-title-num">03 /</span>
              <span className="section-title-en">News & Press</span>
            </div>
            <div>
              <h2>News</h2>
              <p className="section-lede">
                最新のプレスリリース・メディア掲載・採用情報など。
              </p>
            </div>
          </div>
          <div className="news-list reveal">
            <Link href="/news" className="news-item">
              <div className="news-date">2026.04.12</div>
              <div className="news-tag teal">Press</div>
              <div className="news-title">
                Medixus、シードラウンドで2,000万円の資金調達を実施
              </div>
              <div className="news-chev">→</div>
            </Link>
            <Link href="/news" className="news-item">
              <div className="news-date">2026.03.28</div>
              <div className="news-tag">Update</div>
              <div className="news-title">
                1号店「Medixus Zero 渋谷」2026年夏オープン決定
              </div>
              <div className="news-chev">→</div>
            </Link>
            <Link href="/news" className="news-item">
              <div className="news-date">2026.03.10</div>
              <div className="news-tag orange">Hiring</div>
              <div className="news-title">
                創業メンバー募集開始(Engineer / Designer / Clinical Lead)
              </div>
              <div className="news-chev">→</div>
            </Link>
            <Link href="/news" className="news-item">
              <div className="news-date">2026.02.22</div>
              <div className="news-tag">Media</div>
              <div className="news-title">
                CEO 健太郎、日経BP「次世代の医療リーダー」特集に掲載
              </div>
              <div className="news-chev">→</div>
            </Link>
          </div>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Link href="/news" className="btn btn-secondary">
              すべてのニュースを見る →
            </Link>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <div className="final-cta-inner">
            <div className="reveal">
              <h2>
                医療を、
                <br />
                <span className="accent">インフラ</span>に。
              </h2>
              <div className="final-cta-en">Healthcare, as infrastructure.</div>
            </div>
            <div className="final-cta-links reveal reveal-delay-1">
              <Link href="/doctors" className="final-cta-link">
                <div className="final-cta-link-text">
                  <div className="final-cta-link-label">医師として参加する</div>
                  <div className="final-cta-link-desc">For Doctors</div>
                </div>
                <div className="final-cta-link-arrow">→</div>
              </Link>
              <Link href="/ir" className="final-cta-link">
                <div className="final-cta-link-text">
                  <div className="final-cta-link-label">投資家向け資料</div>
                  <div className="final-cta-link-desc">For Investors</div>
                </div>
                <div className="final-cta-link-arrow">→</div>
              </Link>
              <Link href="/careers" className="final-cta-link">
                <div className="final-cta-link-text">
                  <div className="final-cta-link-label">採用情報</div>
                  <div className="final-cta-link-desc">Join Our Team</div>
                </div>
                <div className="final-cta-link-arrow">→</div>
              </Link>
              <Link href="/contact" className="final-cta-link">
                <div className="final-cta-link-text">
                  <div className="final-cta-link-label">お問い合わせ</div>
                  <div className="final-cta-link-desc">Get in Touch</div>
                </div>
                <div className="final-cta-link-arrow">→</div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
