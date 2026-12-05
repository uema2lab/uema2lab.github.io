#!/usr/bin/env python3
"""Notion のメンバーデータベースから _data/members.yml を生成する。

使い方:
    NOTION_TOKEN=secret_xxx NOTION_MEMBERS_DATABASE_ID=xxxxxxxx python3 bin/notion_sync_members.py

- 「Public（公開）」チェックボックスが ON のメンバーだけを書き出します（列が無い場合は全員）。
- 写真（files 列）は Notion の一時 URL が 1 時間で失効するため、
  assets/img/members/ にダウンロードしてリポジトリに保存します。
- 依存: requests, PyYAML（Pillow があれば写真を縮小します）
"""

from __future__ import annotations

import datetime as dt
import mimetypes
import os
import sys
from pathlib import Path

import requests
import yaml

ROOT = Path(__file__).resolve().parent.parent
OUT_YAML = ROOT / "_data" / "members.yml"
OUT_META = ROOT / "_data" / "members_meta.yml"
IMG_DIR = ROOT / "assets" / "img" / "members"
IMG_URL_PREFIX = "/assets/img/members"
PHOTO_MAX_PX = 480

API = "https://api.notion.com/v1"
NOTION_VERSION = "2025-09-03"

# members.yml のキー → Notion の列名の候補（先頭から順に探す）。英語・日本語どちらの列名でも可。
PROPERTY_MAP = {
    "name": ["Name", "名前"],  # タイトル列（サイトに大きく表示される名前。英語表記推奨）
    "name_ja": ["Name (JA)", "氏名", "日本語名"],
    "role": ["Role", "役職"],  # select（例: Faculty / M2 / B4 / Alumni）
    "affiliation": ["Affiliation", "所属"],  # 研究室外のメンバーのみ（例: 創域情報学部）
    "research": ["Research Topic", "研究テーマ"],
    "email": ["Email", "メール"],
    "website": ["Website", "Webサイト"],
    "github": ["GitHub"],
    "year": ["Year", "年度"],  # number（卒業生は卒業した年。例: 2026年3月卒 → 2026）
    "career": ["Next", "Career", "進路"],  # 卒業生のみ表示
    "order": ["Order", "表示順"],  # number（小さいほど先に表示）
    "image": ["Photo", "写真"],  # files
    "public": ["Public", "公開"],  # checkbox
}

OUTPUT_KEYS = ["name", "name_ja", "role", "affiliation", "research", "email", "website", "github", "image", "year", "career"]


def find_prop(props: dict, key: str) -> dict | None:
    for col in PROPERTY_MAP[key]:
        if col in props:
            return props[col]
    if key == "name":  # 列名が違ってもタイトル列は必ず 1 つある
        return next((v for v in props.values() if v.get("type") == "title"), None)
    return None


def die(msg: str) -> None:
    print(f"error: {msg}", file=sys.stderr)
    sys.exit(1)


class Notion:
    def __init__(self, token: str):
        self.s = requests.Session()
        self.s.headers.update(
            {
                "Authorization": f"Bearer {token}",
                "Notion-Version": NOTION_VERSION,
                "Content-Type": "application/json",
            }
        )

    def _req(self, method: str, path: str, **kw) -> dict:
        r = self.s.request(method, f"{API}{path}", timeout=30, **kw)
        if r.status_code >= 400:
            die(f"Notion API {method} {path} -> {r.status_code}: {r.text[:500]}")
        return r.json()

    def query_all(self, database_id: str) -> list[dict]:
        # API 2025-09-03 以降、データベースは複数の「データソース」を持つ。最初のデータソースを使う。
        db = self._req("GET", f"/databases/{database_id}")
        sources = db.get("data_sources") or []
        if not sources:
            die("データベースにデータソースが見つかりません。インテグレーションを接続したか確認してください。")
        ds_id = sources[0]["id"]

        results, cursor = [], None
        while True:
            body = {"page_size": 100}
            if cursor:
                body["start_cursor"] = cursor
            data = self._req("POST", f"/data_sources/{ds_id}/query", json=body)
            results.extend(data.get("results", []))
            if not data.get("has_more"):
                return results
            cursor = data.get("next_cursor")


def plain(rich: list[dict]) -> str:
    return "".join(t.get("plain_text", "") for t in rich or []).strip()


def prop_value(prop: dict | None):
    """Notion のプロパティ値を Python の素朴な値に変換する。"""
    if not prop:
        return None
    t = prop.get("type")
    v = prop.get(t)
    if t in ("title", "rich_text"):
        return plain(v) or None
    if t in ("select", "status"):
        return v["name"] if v else None
    if t == "multi_select":
        return ", ".join(o["name"] for o in v) or None
    if t in ("number", "email", "url", "phone_number", "checkbox"):
        return v
    if t == "date":
        return v["start"] if v else None
    if t == "files":
        return v  # list のまま返し、download_photo で処理
    if t == "formula":
        return v.get(v.get("type"))
    if t == "unique_id":
        return v.get("number")
    return None


def download_photo(files: list[dict] | None, page_id: str) -> str | None:
    if not files:
        return None
    f = files[0]
    url = (f.get("file") or f.get("external") or {}).get("url")
    if not url:
        return None
    r = requests.get(url, timeout=60)
    if r.status_code >= 400:
        print(f"warning: 写真のダウンロードに失敗しました ({page_id}): {r.status_code}", file=sys.stderr)
        return None

    IMG_DIR.mkdir(parents=True, exist_ok=True)
    stem = page_id.replace("-", "")
    try:
        from io import BytesIO

        from PIL import Image, ImageOps

        img = ImageOps.exif_transpose(Image.open(BytesIO(r.content))).convert("RGB")
        img.thumbnail((PHOTO_MAX_PX, PHOTO_MAX_PX))
        path = IMG_DIR / f"{stem}.jpg"
        img.save(path, "JPEG", quality=85, optimize=True)
    except ImportError:
        ctype = r.headers.get("Content-Type", "").split(";")[0]
        ext = mimetypes.guess_extension(ctype) or Path(f.get("name", "")).suffix or ".jpg"
        path = IMG_DIR / f"{stem}{'.jpg' if ext == '.jpe' else ext}"
        path.write_bytes(r.content)
    return f"{IMG_URL_PREFIX}/{path.name}"


def to_int(v):
    try:
        return int(v) if v is not None and v != "" else None
    except (TypeError, ValueError):
        return None


def main() -> None:
    token = os.environ.get("NOTION_TOKEN")
    db_id = os.environ.get("NOTION_MEMBERS_DATABASE_ID")
    if not token or not db_id:
        die("環境変数 NOTION_TOKEN と NOTION_MEMBERS_DATABASE_ID を設定してください。")

    pages = Notion(token).query_all(db_id.replace("-", "").strip())
    members, used_images = [], set()

    for page in pages:
        if page.get("in_trash") or page.get("archived"):
            continue
        props = page.get("properties", {})
        get = lambda key: prop_value(find_prop(props, key))  # noqa: E731

        if find_prop(props, "public") is not None and not get("public"):
            continue
        name = get("name")
        if not name:
            continue

        m = {k: get(k) for k in OUTPUT_KEYS if k != "image"}
        m["name"] = name
        m["year"] = to_int(m["year"])
        m["image"] = download_photo(get("image"), page["id"])
        if m["image"]:
            used_images.add(Path(m["image"]).name)
        order = to_int(get("order"))
        members.append((order if order is not None else 9999, m["year"] or 0, name, m))

    members.sort(key=lambda x: x[:3])
    out = [{k: m[k] for k in OUTPUT_KEYS} for *_, m in members]

    # Notion から消えた / 非公開になったメンバーの写真を削除
    if IMG_DIR.exists():
        for p in IMG_DIR.iterdir():
            if p.is_file() and p.name not in used_images and p.name != ".gitkeep":
                p.unlink()

    header = (
        "# このファイルは bin/notion_sync_members.py により Notion から自動生成されます。\n"
        "# 手で編集しても次回の同期で上書きされます。メンバー情報は Notion 側で編集してください。\n"
    )
    new_body = yaml.safe_dump(out, allow_unicode=True, sort_keys=False, default_flow_style=False)
    old = OUT_YAML.read_text(encoding="utf-8") if OUT_YAML.exists() else ""
    if old != header + new_body:
        OUT_YAML.write_text(header + new_body, encoding="utf-8")
        OUT_META.write_text(
            yaml.safe_dump({"synced_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")}),
            encoding="utf-8",
        )
        print(f"updated {OUT_YAML.relative_to(ROOT)} ({len(out)} members)")
    else:
        print(f"no changes ({len(out)} members)")


if __name__ == "__main__":
    main()
