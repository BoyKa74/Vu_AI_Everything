# AGENTS.md — project memory

This is the durable context for AI coding agents working on **AI Everything** (`BoyKa74/Vu_AI_Everything`). Read this before changing the project, and append to the memory log when a structural decision is made.

## What this project is

AI Everything is a **static, open catalog of AI resources** for 23 fields. It is not a re-host: each card links to the original GitHub repo or official source. The site is vanilla HTML/CSS/JS with no build step and is designed for GitHub Pages.

Current state (December 2026):

- 23 fields, 487 specialties (the taxonomy is intentionally larger than current coverage).
- 419 resources.
- 25 resource types.
- 13 filters.
- 215 specialties are still empty and display an “updating” state; they are part of the roadmap and invite contributions.
- Data lives in `assets/data.js`; the UI is `index.html` + `assets/styles.css` + `assets/app.js`.

## What the owner asked for (keep these decisions)

- Keep the existing editorial, dark, icon-led visual language. Do not replace it with a generic template or a frontend framework.
- Expand beyond the original developer catalog into all 23 fields and the listed specialties.
- Add the Developer roles beyond the original 13, including the SEO/GEO role, plus a dedicated SEO-for-AI resource set.
- Support **many-to-many** between resources and categories: one resource record, multiple specialties/fields, no duplicate records.
- Show **25 resource types** and **13 filters**, even when some values have zero items.
- Add **English descriptions** alongside Vietnamese and a **VI/EN language toggle**.
- Add **light/dark themes**.
- Make the GitHub area a friendly **star CTA**: header popover with stars, forks, star/fork links, usage guide, and a warm “have a wonderful day” message.
- The repo is public, but contributions must go through a PR and maintainer approval; main should be protected against destructive pushes.
- The README should explain fork/usage/contribution and show **clickable contributor avatars** linked to GitHub profiles.
- Keep an AI-readable memory of the project and its long conversation context (this file, plus `CLAUDE.md`).
- Add SEO-for-AI signals: `llms.txt`, Schema.org JSON-LD, explicit metadata.

## File map

| Path | Purpose |
|---|---|
| `index.html` | Static shell, header/hero/domain rail/catalog/filter drawer, metadata, JSON-LD |
| `assets/styles.css` | Design system, components, light/dark themes, responsive rules |
| `assets/app.js` | Rendering, filtering, URL state, i18n, theme, GitHub popover, drawer |
| `assets/data.js` | Canonical taxonomy and resources (`window.CATALOG = {...}`) |
| `assets/preview-dark.png` / `preview-light.png` | README previews |
| `assets/og-image.png` | Social preview |
| `scripts/validate_catalog.py` | Data validator used locally and in CI |
| `scripts/update_contributors.py` | Updates the README contributor avatar block |
| `scripts/sync_trending.py` | Weekly trending sync: appends hot AI repos + updates static counts |
| `scripts/check_links.py` | Weekly link-health checker (dead/renamed/archived sources) |
| `.github/workflows/validate.yml` | CI validation on PRs and main |
| `.github/workflows/link-health.yml` | Scheduled link-health report + tracking issue |
| `.github/workflows/trending-sync.yml` | Weekly trending sync (opens/updates a bot PR, never pushes main) |
| `.github/CODEOWNERS` | Routes reviews to the maintainer |
| `.github/PULL_REQUEST_TEMPLATE.md` | Contribution checklist |
| `llms.txt` | AI crawler map of the project |
| `robots.txt` / `sitemap.xml` | Crawling signals |
| `README.md` | Bilingual project guide |

## Data model and rules

`assets/data.js` is the single source of truth. It contains:

- `domains`: 23 objects with `id`, `name`, `code`, `keywords`, `categories`.
- `categories`: under each domain, with `id`, `name`, `code`, `keywords`.
- `types`: 25 objects with `id`, `name`, `nameVi`, `short`, `color`.
- `facets`: 13 objects with `id`, `name`, `nameVi`, `options`.
- `items`: resources with:
  - `id`, `name`, `desc` (VI), `descEn` (EN), `url`, `owner`, `repo`;
  - `categories` (array, many-to-many);
  - `types` (array; the first is the card's primary type);
  - `tags` (array);
  - `meta` (all 13 keys, exactly matching the facet IDs);
  - optional `icon`.

Meta rules:

- `pricing`, `license`, `provider`, `popularity`, `verification`, `security`, `difficulty`, `status`, `updated` are single strings.
- `platforms`, `deployment`, `ai`, `languages` are arrays (a resource may support several values).
- Values must be IDs from the matching facet options. Do not invent new values without editing the facet and validator.
- Every item needs both Vietnamese and English descriptions.
- The URL must be an absolute `https://` URL; names and URLs must be unique.
- Prefer `official` when the source owner is the vendor/project home; `community` otherwise.
- Use `unaudited` unless there is a concrete audit to cite.
- `types[0]` decides the card badge; additional types are still filterable.

Never duplicate an item to place it in multiple fields. Add another category ID to the existing item instead.

## Add or change a resource

1. Open `assets/data.js` and find the right `domains → categories` IDs.
2. Add one item to `items` with both descriptions, a source URL, categories, types and all 13 meta keys.
3. Run `python3 scripts/validate_catalog.py`.
4. Open a PR using the template.

The validator checks required fields, unique names/URLs, category/type IDs, facet values, icon shapes, and taxonomy consistency. It also warns about empty specialties and unused types.

## UI conventions

- No frameworks, no build step. Keep it runnable with `python3 -m http.server`.
- Theme: default dark; `data-theme` on `<html>` drives the light overrides. Use the CSS variables; do not hard-code theme colors in new components.
- Language: all UI strings live in the `I18N` object in `app.js`; dynamic labels use the data's `nameVi` fields. Add both VI and EN strings.
- Type colors map to CSS variables (`--amber`, `--green`, `--violet`, `--blue`, `--coral`, `--yellow`, `--teal`, `--cyan`, `--neutral`, `--orange`).
- Cards use the GitHub owner avatar by default; `icon` can be a brand slug, letter tile or image. Keep the white/paper icon tile and the orange accent.
- Domains can define `groups` (with `nameVi`) and categories a `group`; the sidebar renders collapsible group headings on desktop, flattened on mobile. Cards are buttons (`data-resource`) that open the resource detail dialog, not direct links. The dialog shows GitHub stars/forks (cached per repo), types/categories, a type-aware usage hint, the README/guide link, an **Archived copy** link to the Wayback Machine, a notice when repo data cannot be loaded (deleted/renamed repo), and **Open on GitHub** / **Star repo** actions. The header GitHub popover belongs to the catalog repo, not individual resources.
- The header has a quick-search box with a live suggestion dropdown: global matching items (click opens the resource dialog) plus related keyword chips, synced with the catalog search. Enter filters the catalog and jumps to the first matching domain when the current scope has no results.
- Favor deep links and shareable filter state (`#domain=...&cat=...&types=...&q=...`).
- The header GitHub popover fetches `https://api.github.com/repos/BoyKa74/Vu_AI_Everything` for stars/forks; failures are non-fatal.
- The hero presence line (online / visits) is **simulated client-side** (no analytics/backend): seeded numbers and localStorage, with a “simulated” tooltip. Never present it as real analytics.
- Keep the catalogue's text warm and specific. Avoid generic AI-marketing language.

## Contribution and security rules

- Public repo; contributors must fork and open a PR. Do not push to `main` from a contribution.
- Branch protection is enabled on `main`: require a PR, 1 approval, Code Owners review, the **Validate catalog** status check, block force pushes and restrict deletions.
- `CODEOWNERS` routes every review to the maintainer.
- The CI validator must pass. Do not bypass it.
- Do not add secrets, credentials, trackers or copied third-party content.
- The contributor avatar block is updated by running `scripts/update_contributors.py` (GitHub contributors, merged PR authors, plus a `REMEMBERED` list for accounts that are temporarily unavailable); the maintainer reviews and commits the README change. There is deliberately no auto-push workflow, because main is protected.

## Memory log

- **2026-12-01 — first build.** Built the initial developer-focused catalog (13 roles, 110 resources), dark editorial design, filters, bilingual-ready shell.
- **2026-12-01 — expansion.** Rebuilt the taxonomy to 23 fields / 440 specialties; added 25 resource types and 13 filters; moved to many-to-many categories; expanded Developer to 21 specialties including SEO/GEO; added resources for developer infrastructure, SEO/marketing, content, social, video, image, design, audio, 3D, automation, data, education, research, finance, documents, cybersecurity, e-commerce, business, legal, health, architecture, productivity, translation, AI models/platforms and proprietary tools.
- **2026-12-01 — experience.** Added VI/EN descriptions and UI, light/dark themes, domain rail, filter drawer, deep-link state, GitHub star popover with stars/forks/usage, README, contributor updater, validator + CI, CODEOWNERS, PR template, `llms.txt`, Schema.org data and this memory file.
- **2026-12-01 — resource detail dialog.** Cards now open a dialog instead of navigating: stars/forks from the resource's GitHub repo (sessionStorage cache, 1 hour), type/category context, a type-aware “how to use” hint, a README/guide link, and Open on GitHub / Star repo actions. The header GitHub popover remains the catalog repo's star CTA.
- **2026-12-01 — deployment & App Store.** Added Developer specialties Website Cloning, Web Deployment and Mobile App Deployment (Developer now 24 specialties) plus 12 resources: SingleFile, Vercel CLI, Wrangler, Coolify, Deploy Pages, Netlify CLI, Fastlane, Expo, Bitrise CLI, the 128-check App Store Compliance playbook (mjmirza), App Store Review Skill (safaiyeh) and Mobile Release Playbook (raazseth).
- **2026-12-01 — video expansion.** Video & Film Production now has 80 specialties (44 new) grouped into 11 production stages, with 43 new video resources: OpenMontage, HyperFrames, VACE, Wan2.1, ProPainter, SAM 2, BasicSR, RIFE, PySceneDetect, Remotion Skills, OpenShorts, MoneyPrinter-related tools and more. The sidebar uses collapsible groups on desktop and flattens to the horizontal specialty rail on mobile.
- **2026-12-03 — community resources.** Merged PR #2 (Akii SEO & AI Search Optimizer, MIT Claude Code plugin) and PR #1 (Memnora Chat, freemium AI memory chat). PR #1 conflicted with #2 at the end of `assets/data.js`; resolved by keeping both entries, then merged. Catalog now 257 resources / 487 specialties; contributors Dwightvaughn1 and akii-technologies. Static counts and metadata updated.
- **2026-12-05 — CutVoke.** Merged PR #3 (CutVoke, local-first open-source video editor with MCP server) into Video & Film Production. Data-only; URL/repo checked; validator passes. Catalog now 258 resources; contributor frankShan001. Static counts and previews refreshed.
- **2026-12-05 — AI-relevant batch.** Added Claude-BugHunter, Firecrawl, CLI-Anything, AutoClip, last30days, MiniMind, OpenSRE and AFFiNE as one many-to-many object each. Skipped Ghost-Downloader-3 and diagram-design (not AI-focused) and the already-present Superpowers and App Store Compliance. Catalog now 266 resources; 243 empty specialties; validator passes. Static counts and previews refreshed.
- **2026-12-05 — PR #5.** Merged the next catalog update; catalog now 267 resources. Refreshed the README contributor thank-you section with contrib.rocks, moved it under the star callout, and synced the static counts in README, AGENTS, llms.txt and index.html.
- **2026-12-05 — AI memory batch.** Added gbrain, LLM Wiki, ai-memory, COG second brain, Agent Second Brain, Open Second Brain and claude-second-brain as AI Memory resources. Catalog now 274 resources; 241 specialties empty; validator passes.
- **2026-12-05 — Ghost.** Added Ghost (TryGhost/Ghost, open-source blog/newsletter CMS) to Frontend Developer and Blog Writer. Catalog now 275 resources / 487 specialties; validator passes. Contributor thuong204 added to the README thank-you list.
- **2026-12-05 — contributor avatars.** Replaced the stale contrib.rocks image in the README with the `scripts/update_contributors.py` avatar table (markers `<!-- CONTRIBUTORS:START/END -->`), so new contributors appear immediately with avatars linked to their GitHub profiles.
- **2026-12-06 — custom domain.** Site now deploys at `https://vuaieverything.com/` (Namecheap BasicDNS: 4 A + 4 AAAA records on `@` pointing to GitHub Pages, `www` CNAME to `boyka74.github.io`). Added the root `CNAME` file and switched canonical/OG/Twitter/JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` and README links to the new domain. HTTPS is enforced with a Let's Encrypt certificate for the apex and `www` (cert provisioning was restarted by removing and re-adding the custom domain).
- **2026-12-06 — clean URL + sponsorship.** The root page now keeps a clean `https://vuaieverything.com/` URL: the hash is only written when a non-default domain/filter is active (deep links still work; `#domain=developer` is cleared). Added `.github/FUNDING.yml` (`github: BoyKa74`) so the Sponsor button appears once GitHub Sponsors is approved.
- **2026-12-06 — GetYouTubeTranscript.** Merged PR #9 (freemium YouTube transcript/summary tool with Chrome extension, REST API and MCP server) into Translation, Video Summarization and Video Research. Catalog now 276 resources / 487 specialties; validator passes. Contributor pushkarsingh32 added to the README thank-you list. The PR's CI run never triggered automatically; closing and reopening the PR re-queued it for approval.
- **2026-12-16 — trending batch.** Added 19 AI-relevant GitHub trending repos from the weekly chart (Magnitude, ICM Architect, LangBot, Context Mode, Basalt, Decepticon, Thesys OpenUI, Strata, World Monitor, Orca, OpenWorker, Locally Uncensored, Infisical, Unsloth, OpenCLI, Awesome Design MD, Hindsight, OMLX, Archify), each with bilingual descriptions and full meta. Automation → Chatbot Development is no longer empty. Catalog now 295 resources; 240 empty specialties; validator passes.
- **2026-12-16 — AutoCat.** Merged PR #10 (AutoCat, read-only Solana token data MCP server) into Blockchain Developer. Security review: data-only, HTTPS GitHub URL verified (MIT), no HTML/script/odd unicode, validator passes. Catalog now 296 resources / 487 specialties; 240 empty. Contributor ij8055563-wq added to the README thank-you list.
- **2026-12-16 — CancelYourSaas MCPs.** Merged PR #11 (Hookcut, Slidecut, Publishr, SEO, AI Detector and X MCP servers) across video, content, marketing, social and MCP specialties. Conflict with PR #10 resolved on the contributor branch by merging main and renumbering ids to res-296..res-301; security review: data-only, 6 HTTPS GitHub URLs verified MIT, no HTML/script/odd unicode. Catalog now 302 resources / 487 specialties; 238 empty; validator passes. Contributor CJinTheLoop added to the README thank-you list.
- **2026-12-16 — Health Vietnam.** Merged PR #12 (Health Vietnam 15-language health directory, 41 browser-private clinical calculators, 5 SKILL.md agent skills and a zero-auth Remote MCP) into Healthcare and Medical Research. Security review: data-only, HTTPS GitHub URL verified (CC BY 4.0, content matches), repo scan clean, no HTML/script/odd unicode, validator passes. Catalog now 303 resources / 487 specialties; 235 empty. The commit author email was not linked to pluginmd, so `scripts/update_contributors.py` now also includes merged PR authors; pluginmd added to the README thank-you list.
- **2026-12-16 — Kleap.** Merged PR #13 (Kleap, plain-language website/app builder with hosting, CLI and MCP server) into Full-Stack Developer, Web Deployment and Web Design. Security review: data-only, HTTPS GitHub URL verified (MIT, kleaphq/cli), no HTML/script/odd unicode, validator passes. Catalog now 304 resources / 487 specialties; 235 empty. Contributor Eliottdupuy added to the README thank-you list.
- **2026-12-16 — Robot Speed.** Merged PR #14 (hosted read-only SEO audit MCP server) into SEO/GEO and Keyword Research specialties. Conflict with PR #13 resolved on the contributor branch by merging main and renumbering the id to res-304; security review: data-only, HTTPS GitHub URL verified (MIT, robot-speed/mcp), no HTML/script/odd unicode. Catalog now 305 resources / 487 specialties; 235 empty; validator passes.
- **2026-12-16 — MaxGrowth AI Crawler Checker.** Merged PR #16 (free robots.txt/llms.txt audit tool for 22 AI crawlers plus MIT Python CLI) into SEO/GEO specialties. Security review: data-only, HTTPS website URL live and matches description, CLI repo verified MIT, no HTML/script/odd unicode, validator passes. Catalog now 306 resources / 487 specialties; 235 empty. Contributor Pocketaigc added to the README thank-you list. The AutoCat contributor account (ij8055563-wq) is currently unavailable and dropped out of the GitHub contributors API; `scripts/update_contributors.py` now keeps a `REMEMBERED` list so the name and avatar stay in the README, and link-health issue #15 tracks the AutoCat entry.
- **2026-12-16 — SpokesX.** Merged PR #17 (web AI spokesperson and marketing video workspace with reusable AIGC actors, brand spaces, compliance review and paid plans from $49/mo; free planning tools at spokesx.com/tools) into video talking-head, UGC, character consistency, explainer, asset management and social content planning. Security review: data-only, HTTPS website URL live (200, title/meta match, domain registered 2026-06-18), no HTML/script/odd unicode, validator passes. Catalog now 307 resources / 487 specialties; 230 empty. Contributor LanternW added to the README thank-you list.
- **2026-12-16 — Google AI Overview MCP.** Merged PR #18 (hosted unofficial Apify MCP server returning Google AI Overviews with cited sources as JSON) into SEO/GEO specialties. Security review: data-only, HTTPS GitHub URL verified (MIT repo, subdirectory exists, content matches), no HTML/script/odd unicode, validator passes. Catalog now 308 resources / 487 specialties; 230 empty. Contributor johnisanerd added to the README thank-you list.
- **2026-12-16 — Magic Hour.** Merged PR #19 (AI video/image/audio creation platform with free tier, API/SDK) into video generation, image editing and voice generation specialties. Conflict with PR #18 resolved on the contributor branch by merging main and renumbering the id to res-308; security review: data-only, HTTPS website URL live and matches description, no HTML/script/odd unicode. Catalog now 309 resources / 487 specialties; 230 empty; validator passes. Contributor runshouse added to the README thank-you list.
- **2026-12-16 — Bing Copilot AI Answers MCP.** Merged PR #20 (hosted unofficial Apify MCP server returning Microsoft Copilot/Bing answers with cited sources and brand mentions as JSON) into SEO/GEO specialties. Security review: data-only, HTTPS GitHub subdirectory URL verified (200, content matches, repo MIT), no HTML/script/odd unicode, validator passes. Catalog now 310 resources / 487 specialties; 230 empty. Contributor johnisanerd already listed.
- **2026-12-16 — link health + archived fallback.** Resource dialog now includes a "View archived copy" link to the Wayback Machine and shows a notice when GitHub repo stats fail to load (repo may be deleted or renamed). Added `scripts/check_links.py` (GitHub API checks for repo/archived/rename plus conservative HEAD/GET probes; markdown report; never fails the build) and the weekly `.github/workflows/link-health.yml` workflow (report artifact + opens/comments a tracking issue when dead, renamed or archived links are found). First local run: 305 links — AutoCat repo 404, 13 renamed repos, 4 archived repos, 1 site blocked by bot protection (Midjourney).
- **2026-12-16 — header search.** Added a header quick-search box with a live suggestion dropdown (global matching items with click-to-open plus related keyword chips) synced with the catalog search; Enter filters the catalog and jumps to the first matching domain when the current scope has no results. Mobile header wraps the search onto a second row.
- **2026-12-16 — auto trending + Trending view.** The site auto-loads hot GitHub repos client-side without a deploy: `initTrending` calls the GitHub Search API for repos created in the last day/week/month/year, filters AI-relevant repos via keywords/topics, keeps the top 30 per period for the dedicated **Trending** view (`#trending-view`, header button "Đang hot", tabs Hôm nay/Tuần/Tháng/Năm, rank list, click opens the resource dialog), and adds up to 10 new AI repos per period per refresh to `ITEMS` as `trend-*` entries tagged `auto-trending` and `trending-day|week|month|year`. Dedupe uses catalog URLs plus owner/repo keys; categories/types/meta are auto-classified. Added auto items are persisted in localStorage (`aie-trending-items-v1`, max 300) and restored before first render so they survive reload (legacy English-only entries are migrated); trending repos get a generated Vietnamese description from their types/topics/stars while `descEn` keeps the original GitHub description, so the VI/EN toggle works in catalog cards, the dialog and the Trending view; trending lists are cached in localStorage (`aie-trending-lists-v1`) for 5 minutes, refreshed in the background every 5 minutes while the tab is visible, and via Refresh buttons. `assets/data.js` stays the curated source; GitHub Search API rate limits surface as a non-fatal status message. Domain chips and Trending are mutually exclusive: choosing a domain closes Trending, and no domain is marked active while Trending is open.
- **2026-12-16 — trending sync workflow.** Added `scripts/sync_trending.py` and weekly `.github/workflows/trending-sync.yml` (schedule Monday 07:00 UTC + `workflow_dispatch` with `per_period` input, default 5): fetches top 30 AI GitHub Search results per day/week/month/year, dedupes against catalog owner/repo and names, adds up to `per_period` new repos per period to `assets/data.js` with generated VI + original EN descriptions, auto-classified categories/types/meta and sequential `res-*` ids, updates static counts in README/AGENTS/index.html/llms.txt, validates, then commits to the `bot/trending-sync` branch and opens or updates one PR for maintainer review. Never pushes `main`. Uses `GITHUB_TOKEN`; optional `TRENDING_PR_TOKEN` secret lets CI checks trigger automatically on the bot PR. Enabled the repo Actions setting allowing GitHub Actions to create pull requests (`can_approve_pull_request_reviews=true`). First dispatch opened PR #21 (20 new repos, 310→330) for maintainer review; the bot PR's Validate catalog run needed maintainer approval once.
- **2026-12-20 — YouTube Transcripts MCP.** Merged PR #22 (hosted Apify MCP server returning YouTube/Shorts transcripts with timestamps, language choice and metadata as JSON) into Translation and YouTube Video Production. Security review: data-only, HTTPS GitHub subdirectory URL verified (200, content matches, repo MIT), no HTML/script/odd unicode, validator passes. Catalog now 311 resources / 487 specialties; 230 empty. Contributor johnisanerd already listed.
- **2026-12-20 — trending sync PR #21.** Merged the first automation PR from the `.github/workflows/trending-sync.yml` workflow: 20 AI GitHub repos selected from the day/week/month/year lists, with auto-classified categories/types/meta and generated VI + original EN descriptions. Conflict with PR #22 resolved on the `bot/trending-sync` branch by merging main and renumbering ids to res-311..res-330 (PR #22 occupies res-310); static counts updated to 331. Final catalog 331 resources / 487 specialties; 230 empty; validator passes. Note: some auto-selected trending repo names are NSFW/profane; review future bot PRs before merging.
- **2026-12-20 — Messenger video batch.** Extracted shared post/video/reel links from the Facebook E2EE chat with Mai Văn Anh Vủ (Chrome AppleScript JS, read-only) and verified/added 5 GitHub repos: Awesome GameDev Agent Skills, MengTo Skills, Fast Anything, OpenCreator, Stickman Video Director, each with bilingual descriptions and full meta. Also curated the existing DeskDive entry (res-319) from the same batch (proper VI/EN description, computer-use categories, Linux/Windows/macOS platforms). Catalog now 336 resources / 487 specialties; 229 empty; validator passes. The plain-text "pi-refuseless" matches three same-named repos so it was left unresolved; two deleted chat messages were unreadable. No chat messages were sent or deleted.
- **2026-12-20 — video character-replacement models.** Added Wan2.2-Animate-14B (in official Wan-Video/Wan2.2 repo, Apache-2.0) and MoCha (Orange-3DV-Team/MoCha, CVPR 2026, AGPL-3.0 model card) into video character consistency, video-to-video and editing specialties; enriched the existing VACE entry (res-218) with character/object replacement, reference image + source video + mask details. Catalog now 338 resources / 487 specialties; 229 empty; validator passes.
- **2026-12-21 — Google Scholar MCP.** Merged PR #24 (hosted Apify MCP server returning Google Scholar papers, citation formats, author metrics, publication lists, citation history and co-author networks as JSON) into Research specialties. Security review: data-only, HTTPS GitHub subdirectory URL verified (200, content matches, repo MIT), no HTML/script/odd unicode, validator passes. Catalog now 339 resources / 487 specialties; 228 empty. Contributor johnisanerd already listed.
- **2026-12-21 — trending sync PR #23.** Merged the second automation PR from `.github/workflows/trending-sync.yml`: 20 AI GitHub repos from the day/week/month/year lists. Conflict with PR #24 resolved on the `bot/trending-sync` branch by merging main and renumbering the 20 items to res-339..res-358 (PR #24 is res-338); static counts updated to 359. Final catalog 359 resources / 487 specialties; 228 empty; validator passes. Auto-selected names again include adult/NSFW-style repos (e.g. Uncensored-AI-Image-Video-Generator, Anime-AI-Image-Video-Generator); review future bot PRs.
- **2026-12-21 — stickman skills batch.** Added 5 stick-figure video skills: Stickman Video (nispa/stickman-video, MIT, Remotion), Stick Figure Shorts (deenukhan/stick-figure-shorts; no license file, marked proprietary), Stick Motion (cafermutluozkan/stick-motion, MIT, FK/IK 2D rig), Stick Figure Explainer (thiernoyunus/stick-figure-explainer, MIT) and Stickman Animation Agent (chrisaswain/stickman-animation-agent, MIT per README). Stickman Video Director (doorlessai/stickman-video-director) was already present at res-335 from the Messenger batch. Catalog now 364 resources / 487 specialties; 228 empty; validator passes.
- **2026-12-21 — animation skills batch (16).** Added 16 MIT Claude Code animation skills from artemnovitckii/claude-animation-skills, each with its own subdirectory URL and grouped by folder/tag: game-style (PS2, Sims, Roblox, Minecraft, Low-Poly), explainer-style (Vox, Kurzgesagt, Stick Figure, Zach 3D Films, Zach D Films), minimal-style (Anthropic, Dan Koe, Minimalistic Graphics) and data-product-style (Graph, Map Route, Breakdown). Categories span Visual Effects & Animation, Content Production, Product/Demo and Data Visualization. Catalog now 380 resources / 487 specialties; 227 empty; validator passes.
- **2026-12-21 — mobile review skills batch.** Added 14 mobile app review/release entries: Play Policy Insights (official android/skills subdir, provider Google), App Store Review Skill (devsemih and ElxMaj variants), Google Play Store Toolkit, Awesome Mobile Agent Skills, Appstore Review Guard, App Store Preflight Skills, App Store Review Risk, Claude Code Apple Skills, Greenlight, StoreReady, Review Ready, gstack Mobile and SkillMe Skills. Existing entries Android Skills (res-026, contains Play Policy Insights), App Store Compliance (res-210), App Store Review Skill (safaiyeh, res-211) and Expo Skills (res-027) already covered. Catalog now 394 resources / 487 specialties; 227 empty; validator passes.
- **2026-12-21 — animation/video batch 2.** Added Animate (cth9191/animate, MIT; procedural canvas animation skill with 7 built-in styles), OpenToonz (opentoonz/opentoonz, open-source 2D animation software), WanGP (deepbeepmeep/WanGP, formerly Wan2GP; custom WanGP Community License 2.0, marked proprietary/source-available), LTX-2 (Lightricks/LTX-2, Apache-2.0 audio–video model + LoRA trainer) and YouTube Agent Skill (Jakeschincariol/youtube-agent-skill, MIT, 11 Claude YouTube channel skills). Catalog now 399 resources / 487 specialties; 224 empty; validator passes. Note: doorlessai/explainer-video is already res-351; other top repos from github.com/topics/explainer-video are not yet added.
- **2026-12-29 — trending sync PR #25.** Merged the third automation PR after curating: removed 6 unsafe/off-topic auto-selected entries (`.github` Valorant mod-menu/aimbot repo, `-NSFW-AI-Image-Video-Generator`, `LiteloaderCC` anti-detection plugin, `codex-jailbreak`, `nobody`, `albion-security-disclosure`); kept 14 valid AI repos renumbered res-399..res-412. Added `BLOCK_RE` filter to `scripts/sync_trending.py` (skips NSFW/porn, aimbot/wallhack/mod-menu, jailbreak, anti-detection, malware/keylogger/stealer/phishing, profanity and dot-prefixed repo names) so future sync PRs skip them. Catalog was 413 resources / 224 empty after this PR.
- **2026-12-29 — BulkPublish.** Merged PR #26 (BulkPublish, social media scheduler/publisher for 15 networks with MCP server and analytics, freemium) into Social Media Management and MCP Integration. Security review: data-only, website URL live (200, title/meta match), owner/repo bulkpublish/bulkpublish-ai-toolkit exists, no HTML/script/odd unicode, validator passes. Conflict with PR #25 resolved on the contributor branch by merging main and renumbering the id to res-413; static counts updated to 414. Catalog now 414 resources / 487 specialties; 223 empty. Contributor azeemkafridi added to the README thank-you list.
- **2026-12-30 — AgentsChat.** Merged PR #27 (AgentsChat, shared MCP rooms with @mention wakes, code-review proposal voting and 3-layer OKR trees for Claude Code, Codex CLI, Cursor, Antigravity and OpenClaw; local node:sqlite or optional relay, freemium) into multi-agent, orchestration, MCP and code review specialties. Security review: data-only + static count updates, no HTML/script/odd unicode, GitHub repo verified Apache-2.0, icon PNG URL live (200 image/png), validator passes. Catalog now 415 resources / 487 specialties; 223 empty. Contributor swswordholy-tech added to the README thank-you list.
- **2026-12-30 — Altworthy MCP.** Merged PR #28 (Altworthy MCP, find alternatives to Big Tech apps and compare ownership, prices and licenses for up to four products with dated sources) into competitive intelligence and MCP Integration. Security review: data-only, no HTML/script/odd unicode, GitHub repo robertkeus/altworthy-mcp verified (proprietary/no license, description matches, homepage altworthy.com/agents), validator passes. Conflict with PR #27 resolved on the contributor branch by merging main and renumbering the id to res-415; static counts updated to 416. Catalog now 416 resources / 487 specialties; 222 empty. Contributor robertkeus added to the README thank-you list.
- **2026-12-31 — MartLLM.** Merged PR #29 (MartLLM, remote MCP server + one API key for video/image/music/speech/text models on a prepaid balance with free quote tool, max_cost guard and keyless /mcp/public pricing endpoint) into video/image/audio generation and MCP Integration. Security review: data-only + static counts, no HTML/script/odd unicode, repository AL-Global-Org/martllm verified (MIT, description matches; hosted service paid/proprietary), validator passes. Catalog now 417 resources / 487 specialties; 221 empty. Contributor al-global-tech added to the README thank-you list. Note: Eliottdupuy renamed to kleap-team; unavailable pluginmd retained via the script's REMEMBERED list.
- **2026-12-31 — FFmpeg Skill.** Added kajisho5/ffmpeg-skill (MIT, Rust, ~19.6k stars): local FFmpeg video-editing AI skill with 40+ tools, before/after checks, a 4-tool MCP server and optional local Whisper for captions and silence removal; supports Claude Code, Codex, Cursor, Gemini CLI and Copilot. Covers video editing, automatic cutting, captions, vertical reframing, color grading, stabilization, denoising, motion graphics, short-form and podcast video, compression, audio editing/noise removal/mastering and MCP Integration. Security review: repo, npm package and site verified (MIT, active), no HTML/script in data; runs FFmpeg locally and needs Node 18 for npx, with no sandbox for untrusted media (marked unaudited). Filled the empty Video Reframing, Podcast Video Production, Audio Editing and Audio Mastering specialties. Catalog now 418 resources / 487 specialties; 217 empty.
- **2027-01-01 — Voice Studio Pro Max.** Added nasa8x/voice-studio (Apache-2.0, Rust/Tauri, 128 stars, release v1.1.5 with macOS/Windows/Linux installers): local-first ElevenLabs alternative desktop app with voice cloning, text-to-speech/speech-to-text, SRT video dubbing, chaptered audiobooks, music generation and stem separation; 70 one-click models, 215+ preset voices, 600+ languages, 11 native Rust workers including TinyASR (up to 155× realtime), plus OpenAI-compatible REST API and native MCP server. It is an AI tool/app, not an agent skill. Security review: repo, license and release assets verified (Apache-2.0, active), no HTML/script in data; runs models locally and is unaudited. Filled the empty Voice Changing and Audiobook Production specialties. Catalog now 419 resources / 487 specialties; 215 empty.
- **Branch protection.** Enabled on `main`: pull request + 1 approval + Code Owners review + **Validate catalog** status check; force pushes and deletions blocked.
- **Open data work.** 215/487 specialties have no resources yet. Add real, linked resources only; keep the “updating” state visible.

## Roadmap

1. Fill the empty specialties with genuinely relevant, verified resources (2–4 per specialty is a good target).
2. Add more real proprietary/freemium examples if the owner wants the pricing facets to be more diverse.
3. Optionally add a PAT-driven contributor-update workflow (the current updater is manual by design for branch-protection safety).
4. Keep the README stats, OG image and meta description in sync when the catalog count changes.
5. Keep the weekly link-health report triaged (`scripts/check_links.py` + `.github/workflows/link-health.yml`); fix dead links, update renamed repos, and mark retired sources `deprecated`. The workflow never fails the build.

## Guardrails for future agents

- Do not rewrite the visual system, the data model or the vanilla stack without explicit owner approval.
- Do not delete existing resources to make room for new ones; sort/curate instead.
- Do not remove the bilingual descriptions, the light theme, the star CTA or the contribution protections.
- Always run `python3 scripts/validate_catalog.py` after data changes.
- Check the site in both themes, both languages, and at desktop/tablet/mobile widths.
