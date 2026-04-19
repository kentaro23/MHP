"use client";

import { useState } from "react";
import HeroVisualNetwork from "@/components/HeroVisualNetwork";

type NewsTag = "Press" | "Update" | "Media" | "Hiring";

const FILTERS = ["All", "Press", "Update", "Media", "Hiring"] as const;
type Filter = (typeof FILTERS)[number];

const ITEMS: {
  date: string;
  tag: NewsTag;
  title: string;
  tagClass?: "teal" | "orange";
}[] = [
  {
    date: "2026.04.12",
    tag: "Press",
    tagClass: "teal",
    title: "Medixus、シードラウンドで2,000万円の資金調達を実施",
  },
  {
    date: "2026.03.28",
    tag: "Update",
    title: "1号店「Medixus Zero 渋谷」2026年夏オープン決定",
  },
  {
    date: "2026.03.10",
    tag: "Hiring",
    tagClass: "orange",
    title: "創業メンバー募集開始(Engineer / Designer / Clinical Lead)",
  },
  {
    date: "2026.02.22",
    tag: "Media",
    title: "CEO 健太郎、日経BP「次世代の医療リーダー」特集に掲載",
  },
  {
    date: "2026.02.01",
    tag: "Press",
    tagClass: "teal",
    title: "Medixus、北里大学医学部との研究協定を締結",
  },
  {
    date: "2026.01.15",
    tag: "Update",
    title: "Medixus OS αプロトタイプ、内部テスト完了",
  },
  {
    date: "2026.01.08",
    tag: "Media",
    title: "MedTech Japan 2026 登壇決定",
  },
];

export default function NewsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = filter === "All" ? ITEMS : ITEMS.filter((i) => i.tag === filter);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <HeroVisualNetwork />
        </div>
        <div className="container">
          <span className="page-hero-eyebrow">News & Press</span>
          <h1>
            Medixusの、<em>いま</em>。
          </h1>
          <p className="page-hero-lede">
            プレスリリース・メディア掲載・製品アップデート。Medixusの最新情報をお届けします。
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="news-filter">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={filter === f ? "active" : undefined}
                onClick={() => setFilter(f)}
                type="button"
              >
                {f}
              </button>
            ))}
          </div>
          <div className="news-list">
            {filtered.map((item) => (
              <a key={item.date + item.title} href="#" className="news-item">
                <div className="news-date">{item.date}</div>
                <div
                  className={`news-tag${item.tagClass ? ` ${item.tagClass}` : ""}`}
                >
                  {item.tag}
                </div>
                <div className="news-title">{item.title}</div>
                <div className="news-chev">→</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
