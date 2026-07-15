# GYAN — Master Handoff (read this first)
**Last updated:** 2026-07-14 · at git tag **v3.6** · by Claude (Opus 4.8)

> You are a fresh Claude session picking up an in-progress project. This document is
> the single source of truth. Read it top to bottom before doing anything. Then read
> the other docs in `docs/` as needed. Do NOT assume anything not written here or in the code.

---

## 0. HOW TO BOOTSTRAP THIS PROJECT (first 5 minutes)
1. Read this whole file.
2. Skim `docs/session3-blueprint.md` (checkpoint spec), `docs/session3-copy.md` (copy), `docs/v2-feedback.md` (user's design law).
3. `cd "site" && npm install` if node_modules is missing.
4. To see the current state, use the **screenshot harness** (Section 9) — do NOT trust the in-app browser preview for the 3D (it goes blank; see gotchas).
5. Check `git log --oneline` and `git tag` for history. Current tip = `v3.6` on `main`.

---

## 1. WHAT THIS IS
A single-page, award-style **3D scroll website** showcasing Saugat Shakya's Independent Study:
**GYAN**, an agentic **MCP-RAG architecture** for verifiable enterprise intelligence. It is a
**portfolio piece for job-hunting** — the audience is a **CEO / CTO / senior data-science recruiter**.
A glowing gold "data beam" travels through a bright isometric world, parking at 5 checkpoints that
tell the product story. Built as a real-time WebGL site (React Three Fiber), inspired by vectrfl.com.

**Owner:** Saugat Shakya, data scientist, College of Wooster '26. Email saugatshakya03@gmail.com,
LinkedIn linkedin.com/in/saugat-shakya-mr2003. He came up with GYAN in April 2025 after Google Cloud
Next '25 and built it independently over the year.

---

## 2. LIVE URLS & DEPLOY PIPELINE
- **Live site (Vercel, primary):** https://gyan-kappa.vercel.app
- **GitHub repo:** https://github.com/SaugatShakya03/GYAN (branch `main`) — currently PUBLIC.
- **GitHub Pages (secondary, still active):** https://saugatshakya03.github.io/GYAN/
- **Vercel project:** name `gyan`, team `sshakyaportfolio` (Hobby), **Root Directory = `site`**, framework Vite.
- **To publish any change:** `git push origin main` → Vercel auto-rebuilds in ~1 min. GitHub Pages
  also rebuilds via `.github/workflows/deploy.yml`.
- `gh` CLI is installed and authed as SaugatShakya03 (scopes: repo, workflow). You can run `gh` commands.
- **`vercel.app` subdomains are a shared global namespace** — plain `gyan.vercel.app` was taken, hence
  `gyan-kappa`. Renaming = Vercel dashboard → project → Settings → Domains (user action, browser).
- Saugat also has a SECOND project on the same Vercel account: **SQL Trainer** (`sql-gym`,
  https://sql-gym-liard.vercel.app) — separate repo, not this codebase.

**Deploy workflow with Saugat:** build locally → run the screenshot harness → show him screenshots →
he approves → `git push`. Do NOT push without approval unless he says "push".

---

## 3. REPO MAP
```
IS-MCP-RAG-Website/
  site/                     # the Vite app (this is the deployed root)
    src/
      main.tsx              # entry; sets data-pal on <html>; StrictMode REMOVED (see gotchas)
      App.tsx               # composes sections + <Overlays/>
      lib/
        store.ts            # ⭐ journeyAt() phase engine + scrollState (mutable, no re-renders)
        map.ts              # ⭐ NODES, LINE_POINTS (beam path), FORK_POINTS, CAM_KEYS
        palette.ts          # 3-way pastel palette (?pal=lavender|cream|mint), default lavender
        ui.ts               # openWorksWith() event + 3D tooltip store
        useScroll.ts        # Lenis + GSAP ScrollTrigger; exposes window.__gyan* debug handles
        useReveal.ts        # fade-in-on-scroll helper
      three/
        Scene.tsx           # <Canvas> + Bloom (peaks when beam parked)
        World.tsx           # assembles the world + lighting
        CameraRig.tsx       # ⭐ zoom-invariant camera; parks at checkpoints; rides beam on travel
        DataLine.tsx        # ⭐ gold fiber-optic beam (4 strands, glitter shader), tip, sparkles, forks
        DotFloor.tsx        # shader dot-grid floor, glows near beam head
        pieces.tsx          # ⭐ all checkpoint 3D pieces + TIPS map (tooltip copy)
        kit.tsx             # KitModel (Kenney GLB loader), LogoBillboard (+hover tooltip), TextBadge, Road
        map.ts              # (listed above)
      sections/
        Header.tsx          # nav (Story modal, Works-with, jump links) + StoryModal
        Hero.tsx            # GYAN wordmark, headline, descriptor
        Stakes.tsx          # "A confident wrong answer is worse than no answer"
        Checkpoints.tsx     # ⭐ the 5-checkpoint list UI + InsideModal + ProofModal + clickable rows
        Agentic.tsx         # Capabilities section (5 groups) + Works-with logo strip
        Outro.tsx           # cinematic outro ("Intelligence you can prove")
        About.tsx           # "Meet the creator" + CTAs
        Overlays.tsx        # ⭐ Works-with modal (INTEGRATIONS data) + tooltip host (app-level)
      styles/global.css     # ⭐ all CSS + design tokens (:root vars)
    public/
      headshot.jpg, story1.jpg, story2.jpg
      logos/*.svg           # brand + custom (vectordb.svg, rag.svg) icons
      models/hospital.glb   # Blender-modeled hospital
      models/kit/*.glb      # cherry-picked Kenney assets (+ Textures/colormap.png — REQUIRED)
    _shot.mjs               # screenshot harness runner (lives in site/ for node_modules resolution)
    vite.config.ts          # base:'./'  (relative paths for any host)
    vercel.json             # framework vite, build/output config
  tools/
    shot.mjs                # harness source (shots -> tools/shots/, gitignored)
  docs/                     # ⭐ this file + blueprints/copy/feedback
  _asset-inbox/             # raw Kenney kits (GITIGNORED, local only, ~74MB)
  assets/                   # source headshot.JPG, story1.png, story2.png (unoptimized originals)
  .github/workflows/deploy.yml  # GitHub Pages Action (will FAIL if repo made private — delete then)
```
⭐ = the files you'll touch most.

---

## 4. TECH STACK
- **Vite + React 19 + TypeScript**
- **@react-three/fiber + drei + postprocessing** (WebGL / bloom)
- **GSAP + ScrollTrigger** (scroll timeline) · **Lenis** (smooth scroll)
- **Kenney CC0 kits** for 3D assets (city, factory, cars, characters, roads) — imported via `KitModel`
- **Blender MCP** available for custom modeling (must have Blender app open + addon running)
- **puppeteer-core + system Chrome** for the screenshot harness
- Build: `npm run build` (tsc -b && vite build). Typecheck-clean is required before every commit.

---

## 5. DESIGN SYSTEM (exact — consistency is LAW here)
Saugat repeatedly demands **homogeneity**. One system, no stray colors.

**Palette (CSS tokens in global.css `:root`):**
- `--bg #ece6f6` — porcelain LAVENDER (this is a PASTEL; it must not read gray). cream/mint via `?pal=`.
- `--ink #16131f` — near-black text.
- `--accent #ea4335` — **Google RED**. THE brand accent (prove., header dot, kickers, links, CTAs).
  Cobalt blue was fully RETIRED — do not reintroduce blue.
- `--gold #e8b23a` / `--data #c9920e` — the gold beam / data motion. All 3D glows are GOLD.
- `--ok #16b37f` — "Live today" green (status only).
- `--road #8a8397` — "On the roadmap" neutral gray.
- **3D palette** (palette.ts `PAL`): bg/ground/hemiBottom/kit per theme; kit buildings render bright white.

**Fonts:** display = **Space Grotesk** (most headings); body = **Roboto** (Google feel, liked);
mono = **JetBrains Mono** (kickers/labels). The LAST PAGE (Outro + About) uses **Roboto** headings
(Saugat wanted it "all Google font"). GYAN wordmark: the **N is BLACK** everywhere (was gold — removed).

**Motion:** the gold beam is luminous, **pulses/breathes when parked, never static**. Bloom PEAKS when
parked at a checkpoint (Saugat LIKES the bloom — never dim it; brighten buildings instead if it overpowers).

---

## 6. CODE ARCHITECTURE (how it actually works)
- **`store.ts / journeyAt(p)` is the heart.** Given global scroll progress `p` (0..1), it returns the
  beam tip position, whether it's parked or traveling, which camera keys to blend, and which checkpoint
  is active. Rule: **beam PARKS at each checkpoint while its card is shown; travels only between.**
  `scrollState` is a plain mutable object (NOT React state) read every frame — no re-renders.
- **Camera (`CameraRig.tsx`)** is ZOOM-INVARIANT: `zoom *= size.width/1440` so the SAME ~65.5 world
  units are visible at any window size or browser magnification (Saugat's hard requirement — browser
  zoom must not change framing). Parks at `CAM_KEYS[checkpoint]`, rides the beam tip during travel.
- **World spread:** nodes run x=0 → x=-206 (`map.ts NODES`) so the beam visibly travels. Path
  `LINE_POINTS` = flowing arcs with straight geometric "docking" at each port (this is "Option C").
- **The 5 checkpoints:** cp1 Meridian Health (hospital) → cp2 The Gyan Server → cp3 Citation Protocol
  (ring) → cp4 Integrations (fork campus) → cp5 Response with Provenance (handoff). A "Claude glyph"
  waypoint sits between cp1 and cp2.
- **Checkpoint UI (`Checkpoints.tsx`):** fixed bottom-left list (01–05, VECTR-style); active row's card
  expands; rows are now CLICKABLE to jump. Two modals: InsideModal (the technical architecture, from
  the thesis) and ProofModal (the stats).
- **Works-with modal + tooltips (`Overlays.tsx` + `lib/ui.ts`):** one modal, opened from 3 places (nav,
  capabilities logo strip, cp4 button) via a global `gyan:works-with` event. 3D logos show hover
  tooltips (copy lives in `pieces.tsx TIPS`).
- **Debug handles** (exposed on window by useScroll/CameraRig): `__gyan` (scrollState), `__gyanLenis`,
  `__journeyAt`, `__cam`. The harness uses these to jump/inspect.

---

## 7. CONTENT / NARRATIVE (the story + the hard facts)
Persona: **a senior executive** (gender-NEUTRAL, "they" — was "Chief Compliance Officer/she", changed)
at **Meridian Health** (fictional stand-in). They ask a plain-language question; we follow it through
the architecture and back out as a proven report.

**Real numbers (never invent others; these are from the thesis):**
- Citation traceability: **0.0 → 3.95 / 4.0** (baseline scored 0 on all 40 questions).
- **Wilcoxon z = 4.78, p < 0.0001** (the primary significant finding).
- **Zero hallucinations** from GYAN; baseline had 1.
- Accuracy ~**98.75%** (NOT statistically significant vs baseline — that's fine, the win is provability).
- Dataset: **55,500** synthetic healthcare records; **40** questions; model held constant =
  **Claude Sonnet 4.6**; vector DB = **ChromaDB**; McNemar + Wilcoxon tests.
- The showpiece question (Q16): high-risk patients = 3 simultaneous filters; baseline silently dropped
  2 filters (18,269 vs the correct 3,035 cohort). "The difference was never the answer. It was the proof."

**Copy voice law:** presenter-grade, human, NO em dashes, no thesis jargon mid-scroll, every capability
tagged Live/Roadmap, never overclaim. Footer states "No AI-generated imagery. Every pixel is code."

---

## 8. SAUGAT'S PREFERENCES (accumulated — treat as requirements)
1. **NO EM DASHES. EVER.** Periods/commas/restructure.
2. **Consistency/homogeneity is paramount.** One palette, one font system, one light.
3. **Pastel lavender base** (must READ as lavender, not gray/steely).
4. **Google RED accent**, cobalt blue retired. **GYAN's N is black.**
5. **Keep the bloom.** If it overpowers, brighten the buildings — do NOT cut bloom.
6. **Google font feel** (Roboto). Big display can stay Space Grotesk except the last page.
7. **Honesty:** Live vs Roadmap tags on everything; don't overclaim to a CTO.
8. **Beam parks at checkpoints;** camera zoom-invariant; districts should feel like intentional complexes.
9. **Presenter voice, no AI-slop.** Gender-neutral persona.
10. **Workflow:** build → harness screenshots → he approves → push. He reviews visually, catches proportion/aesthetic issues.
11. **Model usage:** he switches models. Use **Opus** for planning/content/low-risk visual/CSS; reserve
    **Fable** for heavy asset/Blender builds (his Fable weekly budget is limited). He'll tell you which model he's on.
12. He wants it to look **award-winning** (Awwwards-tier). Bar is high. He's a thoughtful, detailed reviewer.

---

## 9. ⭐ VERIFICATION WORKFLOW — THE SCREENSHOT HARNESS (critical)
The in-app browser preview pane **goes "hidden" and returns BLANK screenshots for the WebGL scene**
(Chrome throttles rAF on hidden tabs). This wasted many cycles. The fix, which WORKS:
```
cd site
npx vite build                                   # produce dist/
(cd dist && python3 -m http.server 4173 &)       # serve it
node _shot.mjs http://localhost:4173             # headless Chrome -> tools/shots/*.png
```
`_shot.mjs` drives system Chrome headless (always renders), jumps to hero + all 5 checkpoints + both
modals + works-with + story, and writes deterministic PNGs to `tools/shots/`. Then `Read` those PNGs.
This is how you SELF-VERIFY every change. Always run it before showing Saugat or pushing.
(Requires `puppeteer-core`, already a devDependency. System Chrome path is hardcoded in the script.)

---

## 10. VERSION HISTORY (git tags)
- v1.0 foundation · v2.0-s1/s2 (copy+palette / beam-follow+hospital) · v3.0 journey engine + checkpoints
- v3.1 lavender+red+hero · v3.2 districts (Kenney assets, roads, cars) · v3.3 proportion pass (measured GLB bboxes)
- v3.4 screenshot harness + technical modal · v3.5 homogeneous palette + hero + integrations modal
- **v3.6 (current):** Works-with everywhere, clickable checkpoints, 3D tooltips, cp2 icons, story photos, GYAN copy

---

## 11. ⭐ TODO / UPCOMING WORK (prioritized)
**A. THE BIG FABLE TASK (next major build):** make each checkpoint district a **"complete complex"** —
   intentional, enclosed, coherent compounds (not scattered buildings), and **swap/upgrade the buildings
   for each district**. Saugat explicitly named this the next big Fable task. Order he wants: **hospital → cp2 → cp5.**

**B. OPEN DESIGN QUESTIONS (I asked, he has NOT answered — get answers before building A):**
   - Hospital (cp1): rebuild cleaner in Blender vs compose from kit? How loud is the red cross / "Meridian
     Health" sign? Animate the ambulance driving in?
   - cp2 server: labels as ground platforms/nameplates vs floating tags? Enclose the compound? Visualize
     internal gold data-flow pulses into the core?
   - cp5 ending (he's unsure how to end it): options I proposed — (a) report handed to executive, (b) wide
     "journey complete" shot, (c) **beam loops back to Meridian** (answer returns to where the question
     started — my pick). Plus: end with a CTA or stay cinematic?

**C. DEPLOY HYGIENE:** Saugat wants the repo **private** (Vercel serves fine from private). That's HIS
   action (GitHub Settings → Danger Zone → Change visibility). Once private, **delete
   `.github/workflows/deploy.yml`** (GitHub Pages breaks on private and will email failures).

**D. VERIFY "LIVE" CLAIMS:** GitHub, Vercel, n8n are marked **Live** in the integrations list per Saugat's
   instruction. If they weren't actually built into the MCP server, a sharp CTO could probe — confirm or
   move to Roadmap. (Genuinely built/tested: ChromaDB RAG, Google Drive, Gmail draft, Google Calendar
   create, Notion, web search, branded slide decks, Sheets. Roadmap: Slack, Jira, webhooks, SharePoint,
   SQL warehouse, multi-agent, HIPAA/SOX/GDPR.)

**E. SMALLER:** wordmark treatment (deferred, he wants to think on it) · mini-characters FBX→GLB
   (deferred) · interactive product-demo simulator (Phase 2, clickable "do X" flows) · custom domain
   (optional, cleaner than gyan-kappa) · README.md + LICENSE + Open-Graph share image (see Section 13).

---

## 12. NUANCES & GOTCHAS
- **In-app preview pane → blank WebGL screenshots.** Use the harness (Section 9). This is the #1 trap.
- **StrictMode is intentionally removed** (main.tsx): its dev double-mount creates/destroys extra WebGL
  contexts and exhausts them alongside HMR.
- **`vite base './'`** — keep it; makes assets load on any host (Pages/Vercel).
- **Kenney GLBs need `Textures/colormap.png`** next to them (staged in `public/models/kit/Textures/`).
  Kit materials are overridden to ONE white material → you'll see ~5 harmless "Couldn't load
  colormap.png" console warnings; ignore them.
- **GLB sizes matter:** cars shipped ~3x oversized once. There's a python bbox-measuring approach used in
  v3.3 (extract accessor min/max × node scale) — measure before scaling new assets.
- **`_asset-inbox/` is gitignored** (74MB raw kits, local only). Processed assets live in `site/public`.
- **launch.json** has a `gyan` dev-server config (npm dev, port 5173) — used by the in-app preview only.
- Blender MCP needs the Blender app OPEN with the addon panel running, or calls fail "Could not connect".
- The `?pal=cream` / `?pal=mint` query params preview the other palettes live (default is lavender).

---

## 13. PROFESSIONAL BEST PRACTICES STILL MISSING (recommend to Saugat)
1. **Open-Graph / link-preview image + meta** — BIGGEST gap for a portfolio link. When he shares
   gyan-kappa.vercel.app on LinkedIn/email, there's no rich preview card. Add `og:image` (a 1200×630
   render of the hero), `og:title`, `og:description`, Twitter card meta in `index.html`. High ROI.
2. **README.md at repo root** — first thing a recruiter/dev sees on GitHub. One good screenshot + what it is + stack.
3. **LICENSE** — for a portfolio piece, "All rights reserved" (proprietary) is fine; decide deliberately.
4. **Vercel Analytics** (one click in dashboard) — see who's viewing, from where.
5. **WebGL error boundary** around `<Canvas>` — old GPUs/blocked WebGL should get a graceful static
   fallback, not a blank page.
6. **Real mobile-device test** (not just responsive CSS) — the 3D on a mid phone; consider a lighter
   scene or static hero on small screens. `prefers-reduced-motion` fallback already exists.
7. **Code-split the Scene chunk** (~1MB) if load feels slow — already lazy-loaded; could split further.
8. Keep tagging versions (he already does — excellent) and keep the screenshot harness (pro move).

---

## 14. KICKOFF PROMPT FOR THE NEXT CHAT (paste this)
> Read `docs/HANDOFF.md` in full, then `docs/session3-blueprint.md`, `docs/session3-copy.md`, and
> `docs/v2-feedback.md`. This is the GYAN 3D-scroll portfolio site (React Three Fiber). Current state is
> git tag v3.6 on main, deployed to Vercel (gyan-kappa.vercel.app) which auto-deploys on push. Before
> changing anything, run the screenshot harness (HANDOFF Section 9) to see the current state — do NOT
> trust the in-app preview for WebGL. Follow Saugat's preferences (HANDOFF Section 8) exactly, especially:
> no em dashes, homogeneous palette, keep the bloom, honesty on Live/Roadmap. Then ask me which task from
> HANDOFF Section 11 to work on, and which model I'm on (Opus for planning/content, Fable for heavy assets).
