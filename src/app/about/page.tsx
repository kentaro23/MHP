import Link from "next/link";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">About Medixus</span>
          <h1>
            医療を、<em>インフラ</em>に。
            <br />
            次世代のヘルスケアを、日本から。
          </h1>
          <p className="page-hero-lede">
            Medixusは、医療のオートスケーリングを実現するAIスタートアップです。物理クリニックとAI医師マッチングOSの両輪で、スケールしない医療を、インフラに変えていきます。
          </p>
          <div className="page-hero-en">Established 2026 · Tokyo · Seed Stage</div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">Mission</span>
              <h2>私たちのミッション</h2>
            </div>
            <div>
              <p>
                日本の医療は、世界最高水準の質を持ちながら、アクセス・待ち時間・医師偏在という構造的な課題に直面しています。クリニック開業には5,000万円が必要で、一部の医師しか挑戦できない。都市部は混雑し、地方は医師不足に苦しむ。
              </p>
              <p>
                Medixusは、この構造そのものを変えます。AIで開業コストを95%圧縮し、需要変動には医師をオンデマンドでマッチング。医療という「スケールしない」サービスを、水道・電気のように「当たり前にある」インフラへ。これが私たちのミッションです。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alt">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">Timeline</span>
              <h2>沿革とロードマップ</h2>
              <p>Seedから、日本中の街にMedixus Zeroが立ち並ぶ未来まで。</p>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">2026.Q1</div>
                <div className="timeline-dot" />
                <div>
                  <div className="timeline-title">Medixus創業</div>
                  <div className="timeline-desc">
                    CEO健太郎(北里大学医学部在学)を中心に創業。シード2,000万円調達準備。
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2026.Q3</div>
                <div className="timeline-dot" />
                <div>
                  <div className="timeline-title">
                    1号店「Medixus Zero 渋谷」開院
                  </div>
                  <div className="timeline-desc">
                    460万円開業モデルの実証。AI問診・トリアージ・事務オートメーション運用開始。
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2027</div>
                <div className="timeline-dot" />
                <div>
                  <div className="timeline-title">Medixus OS β版リリース</div>
                  <div className="timeline-desc">
                    医師マッチングOSの本格運用。10店舗展開。
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2028</div>
                <div className="timeline-dot" />
                <div>
                  <div className="timeline-title">シリーズA調達・50店舗</div>
                  <div className="timeline-desc">
                    首都圏を中心に展開加速。登録医師1,000名規模。
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2030</div>
                <div className="timeline-dot" />
                <div>
                  <div className="timeline-title">300店舗 / 売上100億円</div>
                  <div className="timeline-desc">
                    全国主要都市に展開。医療インフラとしての地位確立。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="team">
        <div className="container">
          <div style={{ maxWidth: 720 }} className="reveal">
            <span className="eyebrow">Team</span>
            <h2
              style={{
                fontSize: "clamp(32px,4.5vw,56px)",
                letterSpacing: "-0.02em",
                color: "var(--navy-900)",
                marginTop: 16,
              }}
            >
              医師 × AIネイティブ
              <br />
              次世代の医療を作るチーム。
            </h2>
          </div>

          <div className="team-grid">
            <div className="team-card reveal">
              <div className="team-portrait">
                <div className="team-initials">K</div>
              </div>
              <div className="team-body">
                <div className="team-role">CEO / Founder</div>
                <div className="team-name">健太郎</div>
                <div className="team-name-en">Kentaro</div>
                <p className="team-bio">
                  北里大学医学部在学。医学生 × AIネイティブ ×
                  小資本で、従来5,000万円のクリニック開業を460万円に圧縮する実証モデルを構築。
                </p>
              </div>
            </div>
            <div className="team-card reveal reveal-delay-1">
              <div className="team-portrait">
                <div
                  className="team-initials"
                  style={{
                    background:
                      "linear-gradient(120deg,var(--teal-400),var(--cyan-400))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  —
                </div>
              </div>
              <div className="team-body">
                <div className="team-role">CTO</div>
                <div className="team-name">募集中</div>
                <div className="team-name-en">Currently Hiring</div>
                <p className="team-bio">
                  Medixus OSを一緒に作る技術リーダーを募集中。AI ×
                  ヘルスケアで社会基盤を作る挑戦に、共に挑みましょう。
                </p>
              </div>
            </div>
            <div className="team-card reveal reveal-delay-2">
              <div className="team-portrait">
                <div
                  className="team-initials"
                  style={{
                    background:
                      "linear-gradient(120deg,var(--teal-400),var(--cyan-400))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  —
                </div>
              </div>
              <div className="team-body">
                <div className="team-role">Clinical Lead</div>
                <div className="team-name">募集中</div>
                <div className="team-name-en">Currently Hiring</div>
                <p className="team-bio">
                  医療現場と製品開発をつなぐリーダー。臨床経験を持ち、新しい医療の形を一緒に設計してくれる方を求めています。
                </p>
              </div>
            </div>
          </div>

          <div className="cta-card reveal" style={{ marginTop: 64 }}>
            <div>
              <h3>創業メンバーを募集しています</h3>
              <p>
                Engineer / Designer / Clinical Lead / Operations
                Lead。医療を変える挑戦に、一緒に挑みませんか。
              </p>
            </div>
            <Link href="/careers" className="btn btn-primary">
              採用情報を見る →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
