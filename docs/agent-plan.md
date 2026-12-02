# Agent plan — website (thothcraft.com) — runs AFTER the three repo agents

Start only when these PRs are merged to `main`:
Brain `agent/brain-edge-profile` (thothcraft-brain), IoT
`agent/iot-sense-node` (thothcraft-iot), Apps `agent/apps-edge-first`
(thothcraft-apps). You own **only** `Thothcraft/website`. Docs content lives in
`Thothcraft/whispy/docs` (docs.thothcraft.com) — you may update it in a
separate PR to that repo for consistency, nothing else there.

Read first: https://docs.thothcraft.com/#/project/README,
`#/project/requirements`, `#/project/design`, and the per-repo
requirements/design pages under `#/repos/*`.

## Context (current state)

- Vite + React SPA (`src/`), deployed on Vercel from `main`; `dist/` is
  tracked in git — rebuild and commit it with every change (`npm run build`).
- Domains: `thothcraft.com` (→ `www.thothcraft.com`) on this project;
  `docs.thothcraft.com` is a **different** Vercel project (repo `whispy`,
  root `docs`); hub is `hub.thothcraft.com` (Railway, repo `thothcraft-apps`
  root `web/hub`); API `api.thothcraft.com` (Railway, thothcraft-brain).
- Downloads: `src/pages/Download.tsx` reads `releases?per_page=20` from
  `Thothcraft/thothcraft-iot` (node, image, firmware) and
  `Thothcraft/thothcraft-apps` (desktop `desktop-v*`, mobile `mobile-v*`) and
  picks the newest asset per platform regex. If `thothcraft-apps` is private
  its assets are not publicly downloadable — check, and fall back to the
  release page link.
- Install scripts `public/install`, `install.sh`, `install.ps1` pip-install
  `whispy` from `Thothcraft/whispy` and the node from
  `thothcraft-iot#subdirectory=firmware/room-node`.
- Pages: Home, Product, Hardware, Plans, Download, Docs (link hub), Skill,
  Legal. Brand: monochrome line-art cell mark (`src/components/brand/CellLogo.tsx`),
  watch palette cream `#F4F1E9`, rust `#A3502E`, stone `#8A8474`, dim `#3A372E`.

## Goals

Make the site describe and ship the **new architecture**:
edge brain (mini PC) + sense nodes + wearables + thin cloud + apps on all
platforms; five repos (apps, iot, brain, whispy SDK, website).

## Tasks

1. **Architecture section** (Home + Product): replace cloud-centric copy with
   the edge/cloud/sense split; diagram matching `#/project/design`; "private
   by default, local-first, open source" value props; list the open-source
   stack (Ollama, faster-whisper, Piper, Syncthing, Home Assistant, ...).
2. **Products**: Room node, Edge brain (new — mini PC requirements: x86-64,
   30+ GB RAM, optional GPU; what runs on it), thothWatch, thothBuds,
   omi necklace (record-only — only product named "omi"), apps.
3. **Download page**: add an **Edge brain** card (install via
   `thothcraft-brain/deploy/edge` Docker Compose — link the README; asset
   none) and **macOS app** card (link apps releases or "coming soon"); verify
   every card resolves a working link with the real release feeds; Windows
   card = `thothcraft-windows-setup-*.exe` from apps releases; Android card =
   apk from `mobile-v*`.
4. **StackSection / Docs page links**: every link points to an existing URL
   (repo paths in the consolidated repos or docs.thothcraft.com hash routes).
   Write a link checker `scripts/check-links.mjs` that extracts absolute
   URLs from `src/` and `public/` and HEADs them (allow 200/301/302; GitHub
   private repo links may 404 — list them separately).
5. **Interfaces showcase**: Home · Timeline · Tasks · Files · Devices ·
   Context, with the capability map (files/notes/passwords, chat/whisper/
   Piper, occupancy/activity/localization, office, initiator, smart home,
   browsing, coding).
6. **Plans page**: keep billing links to `hub.thothcraft.com`; describe that
   the edge brain is self-hosted (no per-token cost) and cloud plans cover
   relay/sync/accounts.
7. **SEO/meta**: titles/descriptions per page; `index.html` OG tags;
   sitemap.
8. **Docs site (separate PR to whispy)**: if the merged agents changed
   contracts, re-run `docs/tools/sync-repo-docs.sh` and update
   `docs/project/design.md`.

## Tests / verification

- `npm run build` passes with no TS errors; `npx eslint src` clean.
- `node scripts/check-links.mjs` → zero broken public links.
- Manual: `npm run preview`, open `/`, `/download`, `/product`, `/plans`,
  `/docs`; Download shows real tags (`v*` from iot, `desktop-v*` from apps)
  and working asset URLs; mobile/desktop layouts render (Chrome devtools
  375 px and 1440 px).
- Lighthouse performance ≥ 80 on `/` (three.js chunk lazy-loaded).

## Rules

- Branch `agent/website-architecture`; PR to `main` (merge commit).
- Don't change Vercel/DNS settings; list needed changes in the PR.
- Keep brand: monochrome line-art cell mark, watch palette, no new logos.
- Commit the rebuilt `dist/` in the same PR.
