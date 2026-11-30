#!/usr/bin/env python3
"""Regenerate the linked contributor avatars block in README.md.

Usage:
    GITHUB_TOKEN=... python3 scripts/update_contributors.py

The token is optional for public repositories, but raises the GitHub API rate
limit and is recommended. The maintainer runs this after merging a PR and
commits the README change (main is protected, so there is no auto-push).
"""

import html
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
README = ROOT / "README.md"
REPO = os.environ.get("GITHUB_REPOSITORY", "BoyKa74/Vu_AI_Everything")
TOKEN = os.environ.get("GITHUB_TOKEN", "")
START = "<!-- CONTRIBUTORS:START -->"
END = "<!-- CONTRIBUTORS:END -->"
PER_ROW = 7


def fetch_contributors():
    url = f"https://api.github.com/repos/{REPO}/contributors?per_page=100"
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "ai-everything-contributors",
    }
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def build_block(contributors):
    cells = []
    for contributor in contributors:
        login = contributor.get("login")
        if not login or login.endswith("[bot]"):
            continue
        profile = contributor.get("html_url") or f"https://github.com/{login}"
        avatar = contributor.get("avatar_url") or f"https://github.com/{login}.png?size=96"
        name = html.escape(login, quote=True)
        cells.append(
            '<td align="center" valign="top"><a href="' + html.escape(profile, quote=True) + '">'
            '<img src="' + html.escape(avatar, quote=True) + '" width="72" height="72" alt="' + name + '">'
            "<br><sub><b>" + name + "</b></sub></a></td>"
        )
    if not cells:
        cells.append(
            '<td align="center" valign="top"><a href="https://github.com/BoyKa74">'
            '<img src="https://github.com/BoyKa74.png?size=96" width="72" height="72" alt="BoyKa74">'
            "<br><sub><b>BoyKa74</b></sub></a></td>"
        )
    rows = []
    for index in range(0, len(cells), PER_ROW):
        rows.append("<tr>" + "".join(cells[index:index + PER_ROW]) + "</tr>")
    return START + "\n<table>\n  " + "\n  ".join(rows) + "\n</table>\n" + END


def main():
    try:
        contributors = fetch_contributors()
    except Exception as exc:
        print(f"ERROR: cannot fetch contributors for {REPO}: {exc}")
        print("Tip: pass GITHUB_TOKEN to avoid the anonymous API rate limit.")
        return 1

    block = build_block(contributors)
    readme = README.read_text(encoding="utf-8")
    if START not in readme or END not in readme:
        print(f"ERROR: contributor markers not found in {README}")
        return 1
    updated = re.sub(
        re.escape(START) + r".*?" + re.escape(END),
        lambda _: block,
        readme,
        count=1,
        flags=re.S,
    )
    if updated == readme:
        print("Contributors are already up to date.")
        return 0
    README.write_text(updated, encoding="utf-8")
    print(f"Updated {README} with {len(contributors)} contributor(s).")
    print("Review the diff and commit the README change.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
