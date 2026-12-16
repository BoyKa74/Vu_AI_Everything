#!/usr/bin/env python3
"""Check catalog links for dead, archived or renamed sources.

Usage:
    GITHUB_TOKEN=... python3 scripts/check_links.py [--report link-report.md]

The command always exits 0 after a completed check, even when problems are
found, so it can run on a schedule without failing builds. GitHub repo links
are checked through the GitHub API; other URLs get a conservative HEAD/GET
probe. The weekly link-health workflow uses the report to open or update a
tracking issue.
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "assets" / "data.js"
TOKEN = os.environ.get("GITHUB_TOKEN", "").strip()
TIMEOUT = 15
WEB_WORKERS = 8
USER_AGENT = "ai-everything-link-health"
NON_REPO_ROOTS = {
    "apps", "codespaces", "collections", "explore", "features", "issues",
    "login", "marketplace", "notifications", "orgs", "pulls", "search",
    "settings", "sponsors", "topics", "trending",
}


def load_items():
    text = DATA_FILE.read_text(encoding="utf-8")
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        raise ValueError("assets/data.js does not contain a catalog object")
    catalog = json.loads(text[start:end + 1])
    return catalog["items"]


def github_target(url):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme != "https" or parsed.netloc.lower() not in ("github.com", "www.github.com"):
        return None
    parts = [part for part in parsed.path.split("/") if part]
    if len(parts) < 2 or parts[0].lower() in NON_REPO_ROOTS:
        return None
    repo = parts[1]
    if repo.endswith(".git"):
        repo = repo[:-4]
    return parts[0], repo


def github_headers():
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
    }
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    return headers


def result(kind, detail):
    return kind, detail


def check_github(owner, repo):
    quoted_owner = urllib.parse.quote(owner)
    quoted_repo = urllib.parse.quote(repo)
    api = f"https://api.github.com/repos/{quoted_owner}/{quoted_repo}"
    request = urllib.request.Request(api, headers=github_headers())
    try:
        with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
            data = json.load(response)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            return result("dead", f"GitHub repo not found (404): {owner}/{repo}")
        if exc.code in (403, 429):
            remaining = exc.headers.get("X-RateLimit-Remaining")
            if exc.code == 429 or remaining == "0":
                return result("error", "GitHub API rate limit reached")
        return result("error", f"GitHub API HTTP {exc.code}")
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        return result("error", f"GitHub API request failed: {exc}")
    except json.JSONDecodeError:
        return result("error", "GitHub API returned invalid JSON")
    full_name = data.get("full_name") or f"{owner}/{repo}"
    if data.get("archived"):
        return result("archived", "Repository is archived")
    if full_name.lower() != f"{owner}/{repo}".lower():
        return result("renamed", f"Renamed to {full_name}")
    return result("ok", "")


def web_probe(url, method, extra_headers=None):
    headers = {"User-Agent": USER_AGENT, "Accept": "*/*"}
    if extra_headers:
        headers.update(extra_headers)
    request = urllib.request.Request(url, headers=headers, method=method)
    with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
        return response.status


def check_web(url):
    try:
        status = web_probe(url, "HEAD")
        if status < 400:
            return result("ok", "")
        return result("error", f"HTTP {status}")
    except urllib.error.HTTPError as exc:
        if exc.code in (404, 410):
            return result("dead", f"HTTP {exc.code}")
        if exc.code not in (403, 405, 429, 501):
            return result("error", f"HTTP {exc.code}")
        try:
            status = web_probe(url, "GET", {"Range": "bytes=0-0"})
            if status < 400:
                return result("ok", "")
            return result("error", f"HTTP {status}")
        except urllib.error.HTTPError as retry_exc:
            if retry_exc.code in (404, 410):
                return result("dead", f"HTTP {retry_exc.code}")
            return result("error", f"HTTP {retry_exc.code}")
        except (urllib.error.URLError, TimeoutError, OSError) as retry_exc:
            return result("error", f"Request failed: {retry_exc}")
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        return result("error", f"Request failed: {exc}")


def run_checks(items):
    results = []
    github_items = []
    web_items = []
    for item in items:
        target = github_target(item["url"])
        if target:
            github_items.append((item, target))
        else:
            web_items.append(item)

    for item, (owner, repo) in github_items:
        kind, detail = check_github(owner, repo)
        results.append({
            "id": item.get("id"),
            "name": item.get("name"),
            "url": item["url"],
            "kind": kind,
            "detail": detail,
        })

    def check_one(item):
        kind, detail = check_web(item["url"])
        return {
            "id": item.get("id"),
            "name": item.get("name"),
            "url": item["url"],
            "kind": kind,
            "detail": detail,
        }

    with ThreadPoolExecutor(max_workers=WEB_WORKERS) as pool:
        results.extend(pool.map(check_one, web_items))
    return results, len(github_items), len(web_items)


def cell(value):
    return str(value or "").replace("|", "\\|").replace("\n", " ").strip()


def build_report(results, github_count, web_count):
    counts = Counter(entry["kind"] for entry in results)
    lines = [
        "# Link health report",
        "",
        "Automated check of the catalog URLs. Fix dead links in `assets/data.js`, "
        "mark entries whose source is gone with `status: deprecated`, or confirm "
        "archived/renamed sources are still the right target.",
        "",
        f"- Generated: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        f"- Checked: {len(results)} links ({github_count} GitHub repos, {web_count} web URLs)",
        f"- Dead links: {counts['dead']}",
        f"- Renamed repos: {counts['renamed']}",
        f"- Archived repos: {counts['archived']}",
        f"- Unreachable / skipped: {counts['error']}",
        "",
    ]
    sections = [
        ("dead", "Dead links"),
        ("renamed", "Renamed repos"),
        ("archived", "Archived repos"),
        ("error", "Unreachable / skipped (not counted as dead)"),
    ]
    for kind, title in sections:
        rows = [entry for entry in results if entry["kind"] == kind]
        lines.append(f"## {title}")
        lines.append("")
        if not rows:
            lines.append("None.")
        else:
            lines.append("| Resource | URL | Detail |")
            lines.append("| --- | --- | --- |")
            for entry in sorted(rows, key=lambda item: (item["name"] or "").lower()):
                lines.append(
                    f"| {cell(entry['name'])} | {cell(entry['url'])} | {cell(entry['detail'])} |"
                )
        lines.append("")
    summary = counts, len(results), github_count, web_count
    return "\n".join(lines), summary


def main():
    parser = argparse.ArgumentParser(description="Check catalog link health.")
    parser.add_argument("--report", help="Optional path for a markdown report.")
    args = parser.parse_args()

    try:
        items = load_items()
    except Exception as exc:
        print(f"ERROR: cannot load catalog: {exc}")
        return 1

    if not TOKEN:
        print("INFO: GITHUB_TOKEN is not set; GitHub API requests are rate-limited.")

    results, github_count, web_count = run_checks(items)
    report, summary = build_report(results, github_count, web_count)
    counts, total, _, _ = summary

    if args.report:
        Path(args.report).write_text(report + "\n", encoding="utf-8")

    print(
        f"Checked {total} links ({github_count} GitHub repos, {web_count} web URLs): "
        f"{counts['dead']} dead, {counts['renamed']} renamed, "
        f"{counts['archived']} archived, {counts['error']} unreachable/skipped."
    )

    output_path = os.environ.get("GITHUB_OUTPUT")
    if output_path:
        findings = counts["dead"] + counts["renamed"] + counts["archived"]
        with open(output_path, "a", encoding="utf-8") as output:
            output.write(f"findings_count={findings}\n")
            output.write(f"dead_count={counts['dead']}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
