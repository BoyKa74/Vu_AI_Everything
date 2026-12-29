#!/usr/bin/env python3
"""Fetch hot AI GitHub repos and stage catalog updates for a pull request.

Used by .github/workflows/trending-sync.yml. Never pushes to main; the
workflow commits the output to a bot branch and opens/updates a PR for review.
"""

import argparse
import json
import os
import re
import sys
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "assets" / "data.js"
README_FILE = ROOT / "README.md"
INDEX_FILE = ROOT / "index.html"
AGENTS_FILE = ROOT / "AGENTS.md"
LLMS_FILE = ROOT / "llms.txt"
TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()
USER_AGENT = "ai-everything-trending-sync"

PERIODS = [("day", 1), ("week", 7), ("month", 30), ("year", 365)]
PERIOD_VI = {"day": "hôm nay", "week": "tuần này", "month": "tháng này", "year": "năm nay"}

BLOCK_RE = re.compile(
    r"\b(nsfw|porn\w*|xxx|hentai|futanari|futa|onlyfans|nude|nudes|nudi\w*|aimbot|wallhack|"
    r"mod[\s-]?menu|jailbreak|anti[\s-]?detect\w*|keylogger|stealer|malware|phishing|"
    r"fuck\w*|f-ck|sex)\b",
    re.I,
)

AI_RE = re.compile(
    r"\b(ai|a\.i\.|artificial[\s-]intelligence|llm|llms|gpt|chatgpt|openai|anthropic|claude|gemini|copilot|"
    r"agent|agents|agentic|mcp|rag|embedding|embeddings|diffusion|flux|neural|machine[\s-]learning|"
    r"deep[\s-]learning|transformer|transformers|inference|fine[\s-]?tun\w*|prompt|prompts|hugging[\s-]?face|"
    r"llama|qwen|deepseek|mistral|multimodal|computer[\s-]vision|nlp|genai|generative|speech|tts|"
    r"transcri\w*|whisper|vllm|ollama|autonomous|langchain|langgraph|semantic[\s-]search|text-to-\w+|"
    r"image-to-\w+|video-to-\w+|vision|voice)\b",
    re.I,
)


def load_catalog():
    text = DATA_FILE.read_text(encoding="utf-8")
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        raise ValueError("assets/data.js does not contain a catalog object")
    return json.loads(text[start:end + 1])


def clean_text(value, limit):
    text = unicodedata.normalize("NFC", str(value or ""))
    text = "".join(ch for ch in text if unicodedata.category(ch) not in ("Cc", "Cf") or ch == " ")
    text = text.replace("<", "").replace(">", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text[:limit].strip()


def repo_text(repo):
    return (
        (repo.get("name") or "") + " " + (repo.get("description") or "") + " " +
        " ".join(str(topic) for topic in (repo.get("topics") or []))
    ).lower()


def is_ai_repo(repo):
    return bool(AI_RE.search(repo_text(repo)))


def is_blocked_repo(repo):
    name = str(repo.get("name") or "")
    if not name or name.startswith("."):
        return True
    return bool(BLOCK_RE.search(repo_text(repo)))


def api_get_json(url):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": USER_AGENT}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def fetch_period(days):
    since = (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%d")
    query = f"created:>={since} fork:false archived:false"
    url = (
        "https://api.github.com/search/repositories?q="
        + urllib.parse.quote(query)
        + "&sort=stars&order=desc&per_page=100"
    )
    data = api_get_json(url)
    matches = []
    for repo in data.get("items", []):
        if len(matches) >= 30:
            break
        if is_blocked_repo(repo):
            continue
        if is_ai_repo(repo):
            matches.append(repo)
    return matches


def repo_key_from_url(url):
    try:
        parsed = urllib.parse.urlparse(url)
        if parsed.scheme != "https" or parsed.netloc.replace("www.", "") != "github.com":
            return ""
        parts = [part for part in parsed.path.split("/") if part]
        if len(parts) < 2:
            return ""
        repo = parts[1][:-4] if parts[1].endswith(".git") else parts[1]
        return (parts[0] + "/" + repo).lower()
    except Exception:
        return ""


def existing_index(items):
    keys = set()
    names = set()
    next_number = 1
    for item in items:
        key = repo_key_from_url(item.get("url", ""))
        if key:
            keys.add(key)
        if item.get("owner") and item.get("repo"):
            keys.add((str(item["owner"]) + "/" + str(item["repo"])).lower())
        if item.get("name"):
            names.add(str(item["name"]).lower())
        match = re.fullmatch(r"res-(\d+)", str(item.get("id", "")))
        if match:
            next_number = max(next_number, int(match.group(1)) + 1)
    return keys, names, next_number


def infer_categories(text, category_ids):
    cats = []

    def add(cid):
        if cid in category_ids and cid not in cats:
            cats.append(cid)

    if re.search(r"\bmcp\b", text):
        add("automation-mcp-integration")
    if re.search(r"\b(agent|agents|agentic|autonomous|multi-agent)\b", text):
        add("automation-ai-agent-development")
    if re.search(r"\b(coding|coder|code generation|ide|cursor|claude code|codex|copilot)\b", text):
        add("automation-ai-coding-agents")
    if re.search(r"\b(chatbot|chat bot|telegram|discord|slack|whatsapp)\b", text):
        add("automation-chatbot-development")
    if re.search(r"\b(video|shorts|reels|tiktok|youtube|lip sync)\b", text):
        add("video-ai-video-generation")
    if re.search(r"\b(image|photo|diffusion|flux|midjourney|stable diffusion|text-to-image)\b", text):
        add("image-text-to-image")
    if re.search(r"\b(voice|speech|tts|audio|music|sound)\b", text):
        add("audio-voice-generation")
    if re.search(r"\b(seo|geo|generative engine|search console|ai overview)\b", text):
        add("developer-seo-geo-engineer")
    if re.search(r"\b(security|pentest|vulnerability|hack|malware|red team)\b", text):
        add("cybersecurity-penetration-testing")
    if re.search(r"\b(browser|scrape|crawler|chrome extension)\b", text):
        add("automation-browser-automation")
    if re.search(r"\b(fine-tune|finetune|training|dataset|machine learning|deep learning|model|models|inference|llm)\b", text):
        add("developer-ai-engineer")
    if "developer-ai-engineer" not in cats:
        add("developer-ai-engineer")
    return cats[:4]


def infer_types(text, type_ids):
    types = []

    def add(tid):
        if tid in type_ids and tid not in types:
            types.append(tid)

    if re.search(r"\bmcp\b", text):
        add("mcp-server")
    if re.search(r"\b(skill|skills)\b", text):
        add("ai-skill")
    if re.search(r"\b(agent|agents|agentic)\b", text):
        add("ai-agent")
    if re.search(r"\b(plugin|plugins)\b", text):
        add("plugin")
    if re.search(r"\b(extension|extensions)\b", text):
        add("extension")
    if re.search(r"\bsdk\b", text):
        add("sdk")
    if re.search(r"\bapi\b", text):
        add("api")
    if re.search(r"\blibrary\b", text):
        add("library")
    if re.search(r"\bframework\b", text):
        add("framework")
    if not types:
        add("ai-tool")
    add("github-repo")
    return types[:3]


def vn_number(value):
    return f"{int(value):,}".replace(",", ".")


def vietnamese_description(repo, period, types, type_by_id):
    labels = []
    for tid in types:
        if tid == "github-repo":
            continue
        entry = type_by_id.get(tid)
        if entry:
            labels.append(entry.get("nameVi") or entry.get("name") or "")
    topics = [clean_text(topic, 30).replace("-", " ").replace("_", " ") for topic in (repo.get("topics") or [])]
    topics = [topic for topic in topics if topic][:5]
    parts = [f"Repo GitHub đang hot {PERIOD_VI.get(period, 'gần đây')} ({', '.join(labels) if labels else 'AI'})"]
    if topics:
        parts.append("chủ đề: " + ", ".join(topics))
    if repo.get("language"):
        parts.append("ngôn ngữ " + clean_text(repo.get("language"), 40))
    stars = int(repo.get("stargazers_count") or 0)
    if stars:
        parts.append(vn_number(stars) + " sao")
    return " · ".join(parts) + "."


def updated_value(catalog):
    for facet in catalog.get("facets", []):
        if facet.get("id") == "updated":
            options = [option.get("id") for option in facet.get("options", []) if option.get("id")]
            current = datetime.now(timezone.utc).strftime("%Y-%m")
            if current in options:
                return current
            if options:
                return options[0]
    return "2026-12"


def build_item(repo, period, catalog, category_ids, type_ids, type_by_id, names, next_number):
    owner = str((repo.get("owner") or {}).get("login") or "").strip()
    name = clean_text(repo.get("name"), 80)
    url = str(repo.get("html_url") or "")
    if not re.match(r"^[A-Za-z0-9_.-]+$", owner) or not re.match(r"^[A-Za-z0-9_.-]+$", name):
        return None
    if not url.startswith("https://github.com/"):
        return None
    text = repo_text(repo)
    categories = infer_categories(text, category_ids)
    types = infer_types(text, type_ids)
    desc_en = clean_text(repo.get("description"), 600) or f"{name} — GitHub trending repository ({period})."
    desc_vi = vietnamese_description(repo, period, types, type_by_id)
    license_info = repo.get("license") or {}
    spdx = license_info.get("spdx_id") if isinstance(license_info, dict) else None
    license_value = "open-source" if spdx and spdx != "NOASSERTION" else "proprietary"
    stars = int(repo.get("stargazers_count") or 0)
    popularity = "high" if stars >= 1000 else "medium" if stars >= 200 else "niche"
    ai_values = ["any"]
    if re.search(r"\bmcp\b", text):
        ai_values.append("mcp")
    unique = name
    if unique.lower() in names:
        unique = f"{name} ({owner})"
    n = 2
    while unique.lower() in names:
        unique = f"{name} ({owner} {n})"
        n += 1
    tags = []
    for topic in repo.get("topics") or []:
        cleaned = re.sub(r"[^a-z0-9._-]+", "-", str(topic).lower()).strip("-")[:24]
        if cleaned and cleaned not in tags:
            tags.append(cleaned)
        if len(tags) >= 4:
            break
    for tag in ("auto-trending", f"trending-{period}"):
        if tag not in tags:
            tags.insert(0 if tag == "auto-trending" else len(tags), tag)
    return {
        "name": unique,
        "desc": desc_vi,
        "descEn": desc_en,
        "url": url,
        "owner": owner,
        "repo": name,
        "categories": categories,
        "types": types,
        "tags": tags,
        "meta": {
            "pricing": "free",
            "license": license_value,
            "provider": "community",
            "platforms": ["cross-platform"],
            "ai": ai_values,
            "deployment": ["local"],
            "popularity": popularity,
            "verification": "official",
            "security": "unaudited",
            "difficulty": "intermediate",
            "languages": ["en"],
            "status": "active",
            "updated": updated_value(catalog),
        },
        "id": f"res-{next_number}",
    }


def append_items_to_data(items):
    text = DATA_FILE.read_text(encoding="utf-8")
    tail = "\n  ]\n};"
    index = text.rfind(tail)
    if index == -1:
        raise ValueError("cannot locate the end of the items array")
    block = ",\n" + ",\n".join(
        "\n".join("    " + line for line in json.dumps(item, indent=2, ensure_ascii=False).splitlines())
        for item in items
    )
    DATA_FILE.write_text(text[:index] + block + text[index:], encoding="utf-8")


def empty_specialties(catalog):
    all_cats = set()
    for domain in catalog.get("domains", []):
        for category in domain.get("categories", []):
            all_cats.add(category.get("id"))
    used = set()
    for item in catalog.get("items", []):
        for category in item.get("categories", []):
            used.add(category)
    return len(all_cats - used), len(all_cats)


def update_static_counts(catalog, new_count):
    empty, total_categories = empty_specialties(catalog)

    text = README_FILE.read_text(encoding="utf-8")
    text = re.sub(
        r"\*\*\d+ resources across 23 fields and 487 specialties\*\*",
        f"**{new_count} resources across 23 fields and 487 specialties**",
        text,
    )
    text = re.sub(r"\*\*\d+ tài nguyên\*\*", f"**{new_count} tài nguyên**", text)
    README_FILE.write_text(text, encoding="utf-8")

    text = INDEX_FILE.read_text(encoding="utf-8")
    text = re.sub(r"A living catalog of \d+ AI skills", f"A living catalog of {new_count} AI skills", text)
    text = re.sub(r"A living catalog of \d+ AI resources", f"A living catalog of {new_count} AI resources", text)
    text = re.sub(r"\b\d+ AI resources across 23 fields", f"{new_count} AI resources across 23 fields", text)
    text = re.sub(r'<b id="stat-resources">\d+</b>', f'<b id="stat-resources">{new_count}</b>', text)
    INDEX_FILE.write_text(text, encoding="utf-8")

    text = LLMS_FILE.read_text(encoding="utf-8")
    text = re.sub(r"with \d+ resources, 23 fields", f"with {new_count} resources, 23 fields", text)
    LLMS_FILE.write_text(text, encoding="utf-8")

    text = AGENTS_FILE.read_text(encoding="utf-8")
    text = re.sub(r"^- \d+ resources\.$", f"- {new_count} resources.", text, flags=re.M)
    text = re.sub(r"^- \d+ specialties are still empty", f"- {empty} specialties are still empty", text, flags=re.M)
    text = re.sub(
        r"- \*\*Open data work\.\*\* \d+/\d+",
        f"- **Open data work.** {empty}/{total_categories}",
        text,
    )
    AGENTS_FILE.write_text(text, encoding="utf-8")


def markdown_cell(value):
    return str(value or "").replace("|", "\\|").replace("\n", " ").strip()


def write_report(path, added, old_count, new_count, per_period):
    lines = [
        "# Trending sync report",
        "",
        f"- Added: {len(added)} new AI repos",
        f"- Catalog: {old_count} → {new_count} resources",
        f"- Source: GitHub Search API, top AI results per period (day / week / month / year), max {per_period} new per period",
        "",
        "| Repo | Name | Period | Stars | Categories |",
        "| --- | --- | --- | --- | --- |",
    ]
    for row in added:
        lines.append(
            "| {url} | {name} | {period} | {stars} | {cats} |".format(
                url=markdown_cell(row["url"]),
                name=markdown_cell(row["name"]),
                period=markdown_cell(row["period"]),
                stars=row["stars"],
                cats=markdown_cell(", ".join(row["categories"])),
            )
        )
    lines.append("")
    Path(path).write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Add hot AI GitHub repos to assets/data.js (for a PR).")
    parser.add_argument("--per-period", type=int, default=5, help="Max new repos added per period (default 5).")
    parser.add_argument("--report", default="sync-report.md", help="Markdown report output path.")
    parser.add_argument("--dry-run", action="store_true", help="Fetch and report only; do not modify files.")
    args = parser.parse_args()
    per_period = max(1, min(int(args.per_period), 20))

    try:
        catalog = load_catalog()
    except Exception as exc:
        print(f"ERROR: cannot load catalog: {exc}")
        return 1

    category_ids = {
        category.get("id")
        for domain in catalog.get("domains", [])
        for category in domain.get("categories", [])
    }
    type_by_id = {entry.get("id"): entry for entry in catalog.get("types", [])}
    type_ids = set(type_by_id)
    keys, names, next_number = existing_index(catalog.get("items", []))
    old_count = len(catalog.get("items", []))

    added = []
    report_rows = []
    failures = 0
    for period, days in PERIODS:
        try:
            repos = fetch_period(days)
        except Exception as exc:
            failures += 1
            print(f"WARN: {period} fetch failed: {exc}")
            continue
        count = 0
        for repo in repos:
            if count >= per_period:
                break
            full_name = str(repo.get("full_name") or "").lower()
            if not full_name or full_name in keys:
                continue
            keys.add(full_name)
            item = build_item(repo, period, catalog, category_ids, type_ids, type_by_id, names, next_number)
            if not item:
                continue
            next_number += 1
            names.add(item["name"].lower())
            added.append(item)
            report_rows.append({
                "url": item["url"],
                "name": item["name"],
                "period": period,
                "stars": int(repo.get("stargazers_count") or 0),
                "categories": item["categories"],
            })
            count += 1

    if failures == len(PERIODS):
        print("ERROR: all GitHub Search requests failed")
        return 1

    new_count = old_count + len(added)
    write_report(args.report, report_rows, old_count, new_count, per_period)

    if not added:
        print("No new trending repos found.")
        output = os.environ.get("GITHUB_OUTPUT")
        if output:
            with open(output, "a", encoding="utf-8") as handle:
                handle.write("added_count=0\n")
        return 0

    print(f"Prepared {len(added)} new AI repos ({old_count} -> {new_count}).")
    for row in report_rows:
        print(f"- [{row['period']}] {row['name']} <{row['url']}> ({row['stars']} stars)")

    if not args.dry_run:
        append_items_to_data(added)
        catalog["items"].extend(added)
        update_static_counts(catalog, new_count)

    output = os.environ.get("GITHUB_OUTPUT")
    if output:
        with open(output, "a", encoding="utf-8") as handle:
            handle.write(f"added_count={len(added)}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
