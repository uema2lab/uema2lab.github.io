// Extra entries for the site search (al_search / ninja-keys): Japanese pages and Japanese news.
// Merged into ninja.data after the theme's own search data has loaded.
(function () {
  var extra = [{
      id: "ja-page-1",
      title: "受賞・講演",
      description: "受賞、招待講演、メディア掲載、学会活動",
      keywords: "受賞、招待講演、メディア掲載、学会活動 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/activities.html"; },
    },{
      id: "ja-page-2",
      title: "アクセス",
      description: "所在地・連絡先",
      keywords: "所在地・連絡先 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/contact.html"; },
    },{
      id: "ja-page-3",
      title: "日本語",
      description: "東京理科大学 植松研究室 — 情報検索、検索拡張生成（RAG）、大規模データマイニングの研究室です。",
      keywords: "東京理科大学 植松研究室 — 情報検索、検索拡張生成（RAG）、大規模データマイニングの研究室です。 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/"; },
    },{
      id: "ja-page-4",
      title: "配属希望の方へ",
      description: "研究室配属・大学院進学を考えている皆さんへ",
      keywords: "研究室配属・大学院進学を考えている皆さんへ 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/join.html"; },
    },{
      id: "ja-page-5",
      title: "メンバー",
      description: "植松研究室のメンバー",
      keywords: "植松研究室のメンバー 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/members.html"; },
    },{
      id: "ja-page-6",
      title: "ニュース",
      description: "研究室からのお知らせ",
      keywords: "研究室からのお知らせ 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-page-7",
      title: "業績",
      description: "論文・国際会議・研究報告・特許（新しい順）",
      keywords: "論文・国際会議・研究報告・特許（新しい順） 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/publications.html"; },
    },{
      id: "ja-page-8",
      title: "研究内容",
      description: "情報検索を軸に、索引・ランキングから検索拡張生成（RAG）まで",
      keywords: "情報検索を軸に、索引・ランキングから検索拡張生成（RAG）まで 日本語",
      section: "日本語ページ",
      handler: function () { window.location.href = "/ja/research.html"; },
    },{
      id: "ja-news-1",
      title: "研究室のウェブサイトを公開しました。",
      description: "2026.12.05",
      keywords: "研究室のウェブサイトを公開しました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-2",
      title: "論文「GenQER: Strategy Selection versus Integration for Generative Query Expansion and Rer...",
      description: "2026.12.05",
      keywords: "論文「GenQER: Strategy Selection versus Integration for Generative Query Expansion and Reranking」（Aira Hayashi, Miki Enoki, Masaaki Tsuchida, Yukio Uematsu, Masato Oguchi）が IMCOM 2027 に採択されました。2027年1月5日に台北で発表します。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-3",
      title: "植松が、GAIS 第25回 GenAI勉強会／GAIS源内プロジェクト キックオフで「ガバメントAI源内の最新動向」について講演しました。[イベント]",
      description: "2026.11.24",
      keywords: "植松が、GAIS 第25回 GenAI勉強会／GAIS源内プロジェクト キックオフで「ガバメントAI源内の最新動向」について講演しました。[イベント]",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-4",
      title: "学部4年の内藤 大貴さんが、JPHACKS 2026 Award Day でスポンサー賞（三菱重工賞／セキュアサイクル賞）を受賞しました。 [大学のニュース]",
      description: "2026.11.15",
      keywords: "学部4年の内藤 大貴さんが、JPHACKS 2026 Award Day でスポンサー賞（三菱重工賞／セキュアサイクル賞）を受賞しました。:trophy: [大学のニュース]",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-5",
      title: "チーム「tus-nlp」が、EMNLP 2026 の国際 AI コンペティション「LitTraceQA」で Lit3R により第3位に入賞しました。 [大学のニュース]",
      description: "2026.10.29",
      keywords: "チーム「tus-nlp」が、EMNLP 2026 の国際 AI コンペティション「LitTraceQA」で Lit3R により第3位に入賞しました。:trophy: [大学のニュース]",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-6",
      title: "第25回情報科学技術フォーラム（FIT2026）で、「正誤判定のための取得条文の十分性評価に基づく反復的なクエリ拡張戦略」「店頭販促カタログを対象とした商品スキーマ推定に基づ...",
      description: "2026.09.02",
      keywords: "第25回情報科学技術フォーラム（FIT2026）で、「正誤判定のための取得条文の十分性評価に基づく反復的なクエリ拡張戦略」「店頭販促カタログを対象とした商品スキーマ推定に基づくエージェント型検索システムの開発」の2件を発表しました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-7",
      title: "AERA DIGITAL に、企業のエンジニアが1年生に生成 AI の原理を教える授業の記事が掲載され、植松がコメントしました。",
      description: "2026.07.16",
      keywords: "AERA DIGITAL に、企業のエンジニアが1年生に生成 AI の原理を教える授業の記事が掲載され、植松がコメントしました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-8",
      title: "新設された創域情報学部 情報理工学科（野田キャンパス）の研究室になりました。",
      description: "2026.04.01",
      keywords: "新設された創域情報学部 情報理工学科（野田キャンパス）の研究室になりました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-9",
      title: "学部4年の大谷 呼幸さんと山根 彩莉さんが、情報処理学会 第88回全国大会で学生奨励賞を受賞しました。 [大学のニュース]",
      description: "2026.03.23",
      keywords: "学部4年の大谷 呼幸さんと山根 彩莉さんが、情報処理学会 第88回全国大会で学生奨励賞を受賞しました。:trophy: [大学のニュース]",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-10",
      title: "言語処理学会 第32回年次大会（NLP2026）で、日本の法令に関する多肢選択式質問応答データセット LawQA-JP を公開・発表しました（論文）。植松はテーマセッション3...",
      description: "2026.03.11",
      keywords: "言語処理学会 第32回年次大会（NLP2026）で、日本の法令に関する多肢選択式質問応答データセット LawQA-JP を公開・発表しました（論文）。植松はテーマセッション3「法ドメインにおける言語処理」のオーガナイザも務めました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-11",
      title: "PC-Webzine に、生成 AI で変わる Web 検索についての植松のインタビューが掲載されました。",
      description: "2026.01.28",
      keywords: "PC-Webzine に、生成 AI で変わる Web 検索についての植松のインタビューが掲載されました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-12",
      title: "TREC 2025（RAG トラック）で Keystone-Docs RAG: Coverage-Aware Few-Document Augmentation via Na...",
      description: "2025.12.11",
      keywords: "TREC 2025（RAG トラック）で Keystone-Docs RAG: Coverage-Aware Few-Document Augmentation via Narrative Decomposition を発表しました。",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-13",
      title: "植松 幸生が東京理科大学に准教授として着任し、植松研究室がスタートしました。",
      description: "2025.04.01",
      keywords: "植松 幸生が東京理科大学に准教授として着任し、植松研究室がスタートしました。:tada:",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },{
      id: "ja-news-14",
      title: "植松が言語処理学会 第31回年次大会（NLP2025）で「複数のLLMを用いた法令QAタスクのGround Truth Curation」を発表しました。[論文]",
      description: "2025.03.12",
      keywords: "植松が言語処理学会 第31回年次大会（NLP2025）で「複数のLLMを用いた法令QAタスクのGround Truth Curation」を発表しました。[論文]",
      section: "ニュース",
      handler: function () { window.location.href = "/ja/news.html"; },
    },];

  function merge() {
    var ninja = document.querySelector("ninja-keys");
    if (!ninja || ninja.__labMerged) return;
    ninja.data = (ninja.data || []).concat(extra);
    ninja.__labMerged = true;
  }
  window.addEventListener("load", merge);
  window.labSearchMerge = merge;
})();
