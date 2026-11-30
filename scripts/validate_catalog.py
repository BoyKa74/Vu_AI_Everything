#!/usr/bin/env python3
"""Validate the static catalog data before merging a contribution."""

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "assets" / "data.js"

REQUIRED_TOP = ["domains", "types", "facets", "items"]
REQUIRED_ITEM = ["id", "name", "desc", "descEn", "url", "owner", "repo", "categories", "types", "meta"]
ARRAY_FACETS = {"platforms", "deployment", "ai", "languages"}
META_KEYS = {
    "pricing", "license", "provider", "platforms", "ai", "deployment",
    "popularity", "verification", "security", "difficulty", "languages",
    "status", "updated",
}
ICON_KINDS = {"avatar", "brand", "letter", "image"}

errors = []
warnings = []


def error(message):
    errors.append(message)


def warn(message):
    warnings.append(message)


def load_data():
    text = DATA_FILE.read_text(encoding="utf-8")
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        raise ValueError("assets/data.js does not contain a catalog object")
    return json.loads(text[start:end + 1])


def check_icon(item):
    icon = item.get("icon")
    if icon is None:
        return
    kind = icon.get("t")
    if kind not in ICON_KINDS:
        error(f"{item['name']}: unknown icon kind {kind!r}")
    if kind == "brand" and not icon.get("slug"):
        error(f"{item['name']}: brand icon needs a slug")
    if kind == "letter" and not icon.get("text"):
        error(f"{item['name']}: letter icon needs text")
    if kind == "image" and not icon.get("src"):
        error(f"{item['name']}: image icon needs src")


def main():
    try:
        data = load_data()
    except Exception as exc:
        print(f"ERROR: cannot parse assets/data.js: {exc}")
        return 1

    for key in REQUIRED_TOP:
        if key not in data:
            error(f"missing top-level key: {key}")
    if errors:
        print_errors()
        return 1

    domains = data["domains"]
    types = data["types"]
    facets = data["facets"]
    items = data["items"]

    domain_ids = set()
    category_ids = set()
    category_owner = {}
    if not domains:
        error("no domains")
    for domain in domains:
        for key in ["id", "name", "code", "categories"]:
            if not domain.get(key):
                error(f"domain missing {key}: {domain!r}")
        did = domain.get("id")
        if did in domain_ids:
            error(f"duplicate domain id: {did}")
        domain_ids.add(did)
        cats = domain.get("categories") or []
        if not cats:
            error(f"domain {did} has no categories")
        for cat in cats:
            for key in ["id", "name", "code"]:
                if not cat.get(key):
                    error(f"category missing {key} in domain {did}")
            cid = cat.get("id")
            if cid in category_ids:
                error(f"duplicate category id: {cid}")
            category_ids.add(cid)
            category_owner[cid] = did

    type_ids = set()
    for resource_type in types:
        for key in ["id", "name", "short", "nameVi", "color"]:
            if not resource_type.get(key):
                error(f"resource type missing {key}: {resource_type!r}")
        tid = resource_type.get("id")
        if tid in type_ids:
            error(f"duplicate resource type id: {tid}")
        type_ids.add(tid)

    facet_by_id = {}
    for facet in facets:
        for key in ["id", "name", "nameVi", "options"]:
            if not facet.get(key):
                error(f"facet missing {key}: {facet!r}")
        fid = facet.get("id")
        if fid in facet_by_id:
            error(f"duplicate facet id: {fid}")
        facet_by_id[fid] = facet
        option_ids = set()
        for option in facet.get("options") or []:
            for key in ["id", "name", "nameVi"]:
                if not option.get(key):
                    error(f"facet {fid} option missing {key}")
            oid = option.get("id")
            if oid in option_ids:
                error(f"duplicate option in facet {fid}: {oid}")
            option_ids.add(oid)
        if not option_ids:
            error(f"facet {fid} has no options")

    if set(facet_by_id) != META_KEYS:
        error(f"facets and item meta keys differ: facets={sorted(facet_by_id)}")
    if not items:
        error("no items")

    seen_ids = set()
    seen_names = set()
    seen_urls = set()
    used_types = set()
    used_categories = set()
    for item in items:
        label = item.get("name") or item.get("id") or "<unnamed item>"
        for key in REQUIRED_ITEM:
            if key not in item:
                error(f"{label}: missing {key}")
        if not item.get("name"):
            error(f"{label}: empty name")
        if not item.get("desc") or not item.get("descEn"):
            error(f"{label}: both Vietnamese and English descriptions are required")
        if not item.get("owner") or not item.get("repo"):
            error(f"{label}: owner/repo are required")
        if item.get("id") in seen_ids:
            error(f"{label}: duplicate id {item.get('id')}")
        seen_ids.add(item.get("id"))
        if item.get("name") in seen_names:
            error(f"{label}: duplicate name")
        seen_names.add(item.get("name"))
        if item.get("url") in seen_urls:
            error(f"{label}: duplicate url")
        seen_urls.add(item.get("url"))

        url = item.get("url") or ""
        parsed = urlparse(url)
        if parsed.scheme != "https" or not parsed.netloc:
            error(f"{label}: url must be an absolute https URL")
        if not re.match(r"^[A-Za-z0-9_.-]+$", item.get("owner") or ""):
            error(f"{label}: invalid owner")
        if not re.match(r"^[A-Za-z0-9_.-]+$", item.get("repo") or ""):
            error(f"{label}: invalid repo")

        cats = item.get("categories") or []
        if not cats:
            error(f"{label}: at least one category is required")
        if len(cats) != len(set(cats)):
            error(f"{label}: duplicate categories")
        for cid in cats:
            if cid not in category_ids:
                error(f"{label}: unknown category {cid}")
            used_categories.add(cid)

        item_types = item.get("types") or []
        if not item_types:
            error(f"{label}: at least one resource type is required")
        if len(item_types) != len(set(item_types)):
            error(f"{label}: duplicate resource types")
        for tid in item_types:
            if tid not in type_ids:
                error(f"{label}: unknown resource type {tid}")
            used_types.add(tid)

        meta = item.get("meta") or {}
        if set(meta) != META_KEYS:
            error(f"{label}: meta keys do not match the 13 filters")
        for fid, facet in facet_by_id.items():
            if fid not in meta:
                continue
            value = meta[fid]
            option_ids = {o["id"] for o in facet.get("options", [])}
            if fid in ARRAY_FACETS:
                if not isinstance(value, list) or not value:
                    error(f"{label}: meta.{fid} must be a non-empty array")
                    continue
                for single in value:
                    if single not in option_ids:
                        error(f"{label}: meta.{fid} has invalid value {single}")
            else:
                if not isinstance(value, str) or value not in option_ids:
                    error(f"{label}: meta.{fid} has invalid value {value!r}")

        check_icon(item)

    for type_id in type_ids - used_types:
        warn(f"resource type has no items: {type_id}")
    empty_categories = len(category_ids - used_categories)
    if empty_categories:
        warn(f"{empty_categories}/{len(category_ids)} specialties have no resources yet (displayed as 'being updated')")

    print(
        f"Checked {len(items)} resources, {len(domains)} fields, "
        f"{len(category_ids)} specialties, {len(type_ids)} resource types, "
        f"{len(facet_by_id)} filters."
    )
    for message in warnings:
        print(f"WARN: {message}")
    if errors:
        print_errors()
        return 1
    print("OK: catalog is valid.")
    return 0


def print_errors():
    for message in errors:
        print(f"ERROR: {message}")
    print(f"{len(errors)} error(s).")


if __name__ == "__main__":
    sys.exit(main())
