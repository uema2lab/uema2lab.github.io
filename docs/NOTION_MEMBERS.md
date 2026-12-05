# Notion からメンバー情報を同期する

メンバーページ（`/members/`）は `_data/members.yml` から生成されます。
このファイルは GitHub Actions（`.github/workflows/notion-sync.yml`）が毎日 03:00 (JST) に Notion のデータベースから自動生成し、
変更があればコミットしてサイトを再デプロイします。Actions タブから手動実行（Run workflow）もできます。

## 1. Notion にメンバーデータベースを作る

以下の列（プロパティ）を持つデータベースを作成します。列名は英語・日本語どちらでも構いません（`bin/notion_sync_members.py` の `PROPERTY_MAP` 参照）。
サイトは英語なので、**Name には英語表記**を入れてください。

- **Name**（名前）: タイトル。サイトに大きく表示される名前（例: Taro Rika）
- **Name (JA)**（氏名）: テキスト。日本語表記（小さく併記）
- **Role**（役職）: セレクト。`Professor` / `Associate Professor` / `Assistant Professor` / `Researcher` / `D1`〜`D3` / `M1` `M2` / `B3` `B4` / `Visiting Researcher` / `Alumni` など（`修士2年` などの日本語の値でも可）
- **Research Topic**（研究テーマ）: テキスト。カードに表示。卒業生は Thesis として表に表示
- **Photo**（写真）: ファイル。自動で縮小して `assets/img/members/` に保存
- **Email**（メール）: メール。公開してよい場合のみ
- **Website**（Webサイト） / **GitHub**: URL
- **Year**（年度）: 数値。入学年度、卒業生は卒業年度
- **Next**（進路）: テキスト。卒業生の進路
- **Order**（表示順）: 数値。小さいほど先に表示（空欄は後ろ）
- **Public**（公開）: チェックボックス。**ON の人だけサイトに載ります**

「Role」の値とメンバーページ上のセクション（Faculty / Doctoral Students / Master's Students …）の対応は
`_pages/members.html` の front matter `groups:` で変更できます。どのセクションにも含まれない Role の人は表示されないので、
新しい Role を作ったら `groups:` にも追加してください。
教員（PI）のプロフィールは `_pages/members.html` に直接書いてあるので、Notion には登録しないでください。

## 2. Notion インテグレーションを作る

1. <https://www.notion.so/profile/integrations> で「新しいインテグレーション」を作成（種類: 内部）。
2. 表示される「内部インテグレーションシークレット」を控える。
3. メンバーデータベースのページ右上「…」→「接続」から、作成したインテグレーションを追加する。
4. データベースの URL `https://www.notion.so/<workspace>/<32桁のID>?v=...` の 32 桁部分がデータベース ID。

## 3. GitHub に設定する

リポジトリの Settings → Secrets and variables → Actions で以下を登録します。

- **Secrets** タブ: `NOTION_TOKEN` = インテグレーションシークレット
- **Variables** タブ: `NOTION_MEMBERS_DATABASE_ID` = データベース ID

その後 Actions → 「Sync members from Notion」→ Run workflow で初回同期を実行します。

## ローカルで試す

```bash
pip install requests pyyaml pillow
NOTION_TOKEN=ntn_xxx NOTION_MEMBERS_DATABASE_ID=xxxxxxxx python3 bin/notion_sync_members.py
```
