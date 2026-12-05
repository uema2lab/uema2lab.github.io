---
layout: about
title: 日本語
permalink: /ja/
nav: true
nav_order: 8
lang: ja
en_url: /
subtitle: >
  情報検索・大規模データ研究室<br>
  <a href="https://www.tus.ac.jp/" target="_blank" rel="noopener">東京理科大学</a> 創域情報学部 情報理工学科

selected_papers: false
social: true

announcements:
  scrollable: true
  limit: 5
---

<style>
  .ja-subnav { display: flex; flex-wrap: wrap; gap: .3rem 1.1rem; align-items: center; font-size: .9rem; padding: .55rem 0; margin-bottom: 1.5rem;
    border-top: 1px solid var(--global-divider-color); border-bottom: 1px solid var(--global-divider-color); }
  .ja-subnav a { color: var(--global-text-color); }
  .ja-subnav a.active { color: var(--global-theme-color); font-weight: 600; }
  .ja-subnav .lang-en { margin-left: auto; font-size: .82rem; }
</style>
<nav class="ja-subnav" aria-label="日本語ページ">
  {% for l in site.data.ja_nav %}
    <a href="{{ l.url | relative_url }}" class="{% if page.url == l.url %}active{% endif %}">{{ l.title }}</a>
  {% endfor %}
  <a class="lang-en" href="{{ page.en_url | default: '/' | relative_url }}" lang="en"><i class="fa-solid fa-globe"></i> English</a>
</nav>

<style>
  .lab-lead { font-size: 1.08rem; line-height: 1.9; }
  .pillar-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0 2rem; }
  .pillar { display: block; padding: 1rem 1.1rem; border-radius: .6rem; border: 1px solid var(--global-divider-color);
    background: var(--global-card-bg-color); color: var(--global-text-color) !important; text-decoration: none !important; transition: border-color .15s; }
  .pillar:hover { border-color: var(--global-theme-color); }
  .pillar .pillar-icon { font-size: 1.5rem; color: var(--global-theme-color); }
  .pillar h3 { font-size: 1.02rem; margin: .45rem 0 .35rem; font-weight: 600; }
  .pillar p { font-size: .85rem; margin: 0; color: var(--global-text-color-light); }
</style>

<p class="lab-lead">
植松研究室では、<strong>大規模データから必要な情報を見つけ出し、適切な形で提示する技術</strong>を研究しています。中心となる分野は<strong>情報検索（Information Retrieval）</strong>です。検索エンジンの索引・ランキングのアルゴリズムから、大規模言語モデル（LLM）の回答を検索で根拠づける<strong>検索拡張生成（RAG）</strong>まで、アルゴリズムの研究からシステム・アプリケーションの開発まで一貫して取り組む、実用志向の研究室です。
</p>

## 研究テーマ

<div class="pillar-grid">
  <a class="pillar" href="{{ '/ja/research.html' | relative_url }}#rag">
    <div class="pillar-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
    <h3>検索拡張生成（RAG）</h3>
    <p>LLM が正確で根拠のある回答を生成できるよう、必要十分な文書を選び出す技術。</p>
  </a>
  <a class="pillar" href="{{ '/ja/research.html' | relative_url }}#qa">
    <div class="pillar-icon"><i class="fa-solid fa-book-open-reader"></i></div>
    <h3>根拠に基づく質問応答</h3>
    <p>学術論文を検索・関連付け・読解し、根拠を示しながら質問に答える技術。</p>
  </a>
  <a class="pillar" href="{{ '/ja/research.html' | relative_url }}#search">
    <div class="pillar-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
    <h3>検索エンジンと索引技術</h3>
    <p>転置索引・近接スコアリング・ランキングなど、高速・省メモリで高精度な全文検索。</p>
  </a>
  <a class="pillar" href="{{ '/ja/research.html' | relative_url }}#mining">
    <div class="pillar-icon"><i class="fa-solid fa-chart-line"></i></div>
    <h3>大規模データマイニング</h3>
    <p>ユーザ行動データや運用データから、異常検知・予測・意思決定支援を行う技術。</p>
  </a>
</div>

## トピックス

- 生成型クエリ拡張とリランキングに関する論文<em>GenQER</em>が **IMCOM 2027**（台北、2027年1月）に採択されました。
- **TREC 2025 RAG トラック**に参加し、ナラティブを観点ごとに分解して少数の「キーストーン文書」で生成を補強する<em>Keystone-Docs RAG</em>を提案しました。[[論文]](https://trec.nist.gov/pubs/trec34/papers/tus.rag.pdf)
- 学術論文に対する根拠付き質問応答システム<em>Lit3R</em>（Retrieve–Relate–Read）が、EMNLP 2026 の国際 AI コンペティション「LitTraceQA」で**第3位**に入賞しました。[[論文]](https://aclanthology.org/2026.groundlm-1.89/)
- 日本の法令に関する多肢選択式質問応答データセット<em>LawQA-JP</em>を、言語処理学会年次大会で2年連続発表しました（NLP2025、NLP2026）。[[論文]](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/TS3-12.pdf)
- 情報処理学会 全国大会で学生奨励賞を2件、JPHACKS 2026 でスポンサー賞を受賞しました。[[受賞・講演]]({{ '/ja/activities.html' | relative_url }})

## 教員

**植松 幸生**（准教授・博士（工学））<br>
NTT 研究所、スタンフォード大学 InfoLab 客員研究員、ノキア、デジタル庁などで約 20 年にわたり検索技術とデータサイエンスの研究開発に従事し、2025 年に東京理科大学に着任。[プロフィール →]({{ '/ja/members.html' | relative_url }}#pi)

## ニュース

{% include news.liquid limit=true %}
