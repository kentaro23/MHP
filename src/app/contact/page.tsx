"use client";

import { useState, FormEvent } from "react";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

const PURPOSES = [
  "一般のお問い合わせ",
  "医師として登録",
  "投資・IR",
  "取材・メディア",
  "採用に応募",
  "その他",
] as const;

export default function ContactPage() {
  const [purpose, setPurpose] = useState<(typeof PURPOSES)[number]>(PURPOSES[0]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("デモフォームです。実稼働時は送信されます。");
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">Contact</span>
          <h1>
            お気軽に、<em>お問い合わせ</em>ください。
          </h1>
          <p className="page-hero-lede">
            患者・医師・投資家・取材・採用。どんなご相談も歓迎します。2営業日以内にご返信いたします。
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info reveal">
              <span
                className="inline-badge teal"
                style={{
                  background: "rgba(45,212,191,0.15)",
                  color: "var(--teal-400)",
                }}
              >
                Get in Touch
              </span>
              <h3
                style={{
                  fontSize: 28,
                  marginTop: 20,
                  letterSpacing: "-0.01em",
                  color: "white",
                }}
              >
                直接連絡先
              </h3>
              <div className="ci-item">
                <div className="ci-label">General</div>
                <div className="ci-value">hello@medixus.jp</div>
                <div className="ci-sub">一般的なご相談・お問い合わせ</div>
              </div>
              <div className="ci-item">
                <div className="ci-label">Investors</div>
                <div className="ci-value">ir@medixus.jp</div>
                <div className="ci-sub">投資・IRに関するお問い合わせ</div>
              </div>
              <div className="ci-item">
                <div className="ci-label">Press</div>
                <div className="ci-value">press@medixus.jp</div>
                <div className="ci-sub">取材・メディアご協力</div>
              </div>
              <div className="ci-item">
                <div className="ci-label">Address</div>
                <div className="ci-value">Tokyo, Japan</div>
                <div className="ci-sub">
                  詳細住所はご連絡後にお伝えします
                </div>
              </div>
            </div>

            <div className="contact-form-card reveal reveal-delay-1">
              <form className="form-stack" onSubmit={handleSubmit}>
                <div>
                  <label
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--navy-700)",
                      marginBottom: 10,
                      display: "block",
                    }}
                  >
                    お問い合わせ種別
                    <span
                      className="req"
                      style={{ color: "var(--orange-600)" }}
                    >
                      *
                    </span>
                  </label>
                  <div className="purpose-grid">
                    {PURPOSES.map((p) => (
                      <label
                        key={p}
                        className={`purpose-tag${purpose === p ? " active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="purpose"
                          checked={purpose === p}
                          onChange={() => setPurpose(p)}
                        />
                        <span className="purpose-dot" />
                        {p}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>
                      お名前<span className="req">*</span>
                    </label>
                    <input type="text" placeholder="山田 太郎" required />
                  </div>
                  <div className="form-field">
                    <label>ご所属</label>
                    <input type="text" placeholder="会社名・病院名など" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>
                      メールアドレス<span className="req">*</span>
                    </label>
                    <input type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="form-field">
                    <label>電話番号</label>
                    <input type="tel" placeholder="任意" />
                  </div>
                </div>
                <div className="form-field">
                  <label>
                    お問い合わせ内容<span className="req">*</span>
                  </label>
                  <textarea placeholder="詳細をご記入ください。" required />
                </div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    fontSize: 12,
                    color: "var(--ink-600)",
                    lineHeight: 1.7,
                  }}
                >
                  <input type="checkbox" required style={{ marginTop: 3 }} />
                  プライバシーポリシーに同意します
                </label>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ justifyContent: "center", padding: "14px 24px" }}
                >
                  送信する →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
