import Link from "next/link";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

export default function IRPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">Investor Relations · Seed Round</span>
          <h1>
            医療インフラに、<em>投資する</em>。
          </h1>
          <p className="page-hero-lede">
            Medixusは現在、シードラウンド2,000万円を調達中です。医療という最後の巨大な非効率市場を、再定義します。
          </p>
          <div className="page-hero-en">
            Seed 2,000万円 · Investor Materials Available
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">Revenue Plan</span>
              <h2>
                売上計画
                <br />
                0.5億 → 100億。
              </h2>
              <p>
                1号店での実証後、2028年までに50店舗、2030年に300店舗。物理クリニック × 医師マッチングOSの両輪で、非線形成長を実現します。
              </p>
            </div>
            <div className="chart-card">
              <div className="chart-title">Revenue Forecast (JPY 億)</div>
              <div className="chart-sub">2026 — 2030 · Annual</div>
              <div className="ir-chart">
                <div className="ir-bar-wrap">
                  <div className="ir-bar" style={{ height: "4%" }}>
                    <span className="ir-bar-val">0.5</span>
                  </div>
                  <span className="ir-bar-yr">2026</span>
                </div>
                <div className="ir-bar-wrap">
                  <div className="ir-bar pending" style={{ height: "12%" }}>
                    <span className="ir-bar-val">3</span>
                  </div>
                  <span className="ir-bar-yr">2027</span>
                </div>
                <div className="ir-bar-wrap">
                  <div className="ir-bar pending" style={{ height: "32%" }}>
                    <span className="ir-bar-val">15</span>
                  </div>
                  <span className="ir-bar-yr">2028</span>
                </div>
                <div className="ir-bar-wrap">
                  <div className="ir-bar pending" style={{ height: "62%" }}>
                    <span className="ir-bar-val">45</span>
                  </div>
                  <span className="ir-bar-yr">2029</span>
                </div>
                <div className="ir-bar-wrap">
                  <div
                    className="ir-bar"
                    style={{
                      height: "95%",
                      background:
                        "linear-gradient(180deg,var(--teal-500),var(--cyan-600))",
                    }}
                  >
                    <span className="ir-bar-val">100</span>
                  </div>
                  <span className="ir-bar-yr">2030</span>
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
              <span className="eyebrow">Market Size</span>
              <h2>
                日本の医療市場。
                <br />
                44兆円のディスラプション。
              </h2>
              <p>
                日本の医療費は年間44兆円。外来診療領域(SAM)は12兆円。Medixusが2030年に狙うSOMは3,000億円規模。AIとタイミー型マッチングで、まだ誰も触れていない市場を切り拓きます。
              </p>
            </div>
            <div>
              <div className="tam-circles">
                <div className="tam-circle tam-tam">
                  TAM <div className="tam-value">¥44T</div>
                </div>
                <div className="tam-circle tam-sam">
                  SAM <div className="tam-value">¥12T</div>
                </div>
                <div className="tam-circle tam-som">
                  SOM <div className="tam-value">¥300B</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">Use of Funds</span>
              <h2>
                資金使途
                <br />
                Seed 2,000万円。
              </h2>
              <p>
                1号店の開業実証・Medixus OSβ版開発・創業チーム組成が主な使途。12ヶ月の滑走路で、プロダクト × 市場の適合を証明します。
              </p>
            </div>
            <div>
              <div className="use-of-funds">
                <div className="uf-row">
                  <div className="uf-cat">1号店開業</div>
                  <div className="uf-bar">
                    <div className="uf-bar-fill" style={{ width: "46%" }} />
                  </div>
                  <div className="uf-amt">920万円</div>
                  <div className="uf-pct">46%</div>
                </div>
                <div className="uf-row">
                  <div className="uf-cat">OS開発</div>
                  <div className="uf-bar">
                    <div className="uf-bar-fill" style={{ width: "30%" }} />
                  </div>
                  <div className="uf-amt">600万円</div>
                  <div className="uf-pct">30%</div>
                </div>
                <div className="uf-row">
                  <div className="uf-cat">人件費</div>
                  <div className="uf-bar">
                    <div className="uf-bar-fill" style={{ width: "15%" }} />
                  </div>
                  <div className="uf-amt">300万円</div>
                  <div className="uf-pct">15%</div>
                </div>
                <div className="uf-row">
                  <div className="uf-cat">運転資金</div>
                  <div className="uf-bar">
                    <div className="uf-bar-fill" style={{ width: "9%" }} />
                  </div>
                  <div className="uf-amt">180万円</div>
                  <div className="uf-pct">9%</div>
                </div>
                <div className="uf-row">
                  <div className="uf-cat">合計</div>
                  <div />
                  <div className="uf-amt">2,000万円</div>
                  <div className="uf-pct">100%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-card reveal" id="deck" style={{ marginTop: 80 }}>
            <div>
              <h3>詳細資料をリクエスト</h3>
              <p>
                Pitch Deck・財務計画・PMFロードマップ等。NDA締結の上でご提供します。
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary">
              IR問い合わせ →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
