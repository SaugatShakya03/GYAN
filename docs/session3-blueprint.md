# GYAN — Session 3 Blueprint (Checkpoint Map + Interaction Model)
**Version:** 1.0 · **Date:** 2026-07-12 · decided with Saugat on Opus 4.8
**Grounded in:** Saugat's IS poster + System Architecture diagram (Query → UI → MCP Server
[RAG pipeline + Vector DB + LLM + Citation Protocol + Agentic Integrations w/ OAuth] → Response
With Provenance).

> Core idea: the site is a TECHNICAL BLUEPRINT told as the path of one question. A Chief
> Compliance Officer at Meridian Health asks their enterprise-connected LLM a question; we follow
> it through the architecture and back out as a proven report ("Response with Provenance").

## Narrative persona
- Asker = **Meridian Health's Chief Compliance Officer** (ties to the audit/provenance thesis).
- Question = the real high-risk-patient query (Emergency admission + abnormal results + above-average
  billing). Grounded in the actual evaluation.

## THE TRANSITION MODEL (VECTR-matched — this is the rhythm)
- Fixed **checkpoint list bottom-left** (`01 … 05`). Active item = white rounded box + full
  description; inactive = number + short title only. Scrolling re-highlights down the list.
  **Cards never fly off and vanish** — they cross-fade / the list re-highlights.
- **Beam parks at the asset while its card is active**; the asset's "port" **blooms** (à la VECTR's
  grid lighting around the central cube). Travel happens only BETWEEN checkpoints.
- Rhythm: light arrives → asset blooms → card shows → read → scroll → light travels to next.
  (v2.0-s2 bug: light is mid-flight when cards show. Re-syncing this is Session 3's #1 job.)

## CHECKPOINT SPINE (5 asset-checkpoints; ○ = text interlude)
- ○ **Hero** — "Enterprise answers you can prove." Beam **ignites + twinkles** at origin.
- ○ **Stakes** — "A confident wrong answer is worse than no answer." Beam visible/alive here.
- ● **01 Meridian Health** (hospital, already modeled) — the CCO asks a plain-language question;
  no SQL, no dashboard. Beam leaves the hospital → passes a **Claude glyph waypoint** (small pulsing
  labeled marker on the path, NOT a new building — "the query enters the LLM") → heads to the server.
- ● **02 The Gyan MCP Server** (hero asset; import + reskin) — the brain. Beam enters, whole building
  **blooms**. A **"Look inside ↗"** prompt opens a **2D animated overlay of Saugat's poster
  architecture diagram** (Query → UI → RAG pipeline → Vector DB [55,500 records] → LLM → Citation),
  palette-matched. Close to return to scroll. (Decided: 2D animated diagram, NOT a 3D interior.)
- ● **03 Citation Protocol** (six-tower ring; custom model) — beam hits the ring center → **all six
  towers sync and fire into the middle tower** → "every claim gets a receipt." A pulsing
  **"Proof it works ↗"** affordance sits here → opens the **evidence panel** (merges old Split +
  Evidence): baseline vs Gyan **0/4 vs 4/4**, **z = 4.78, p < 0.0001**, zero hallucinations,
  98.75% accuracy, one line on McNemar + Wilcoxon. Opt-in depth for the skeptical exec.
- ● **04 Agentic Integrations** (fork + kiosks; import + reskin) — beam forks; **Gmail, Google Drive,
  Google Docs, Google Sheets, Google Calendar, Notion** kiosks with **real logos** light up. OAuth 2.0.
  "From answers to action." Live/Roadmap tags stay.
- ● **05 Response with Provenance** (report asset; import/model) — **bloom moment**; the **handoff
  document** assembles and travels back to the stakeholder. The payoff.
- ○ **Outro → About** — "Intelligence you can prove." Unchanged.

## INTERACTION MODULES (net-new for Session 3+)
1. **Claude glyph waypoint** — pulsing marker on the beam path (01 → 02); flares as the query passes.
2. **MCP "Look inside"** — click checkpoint 02 → modal/overlay animating the poster diagram.
3. **"Proof it works"** — pulsing prompt at 03 → expandable evidence panel (was Split + Evidence).
   (Note: could also live just after checkpoint 05; default is at 03. Confirm placement in build.)

## TECH / POLISH DECISIONS
- **Camera zoom bug:** framing is currently coupled to viewport pixel width (browser magnification
  silently zooms the world). DECOUPLE it — framing must be constant regardless of Chrome zoom
  (VECTR only scales type). Also set the DEFAULT camera FURTHER OUT (assets read clustered now;
  more distance = the beam travels farther = smoother, and room for card + animation to coexist).
- **Checkpoint sync:** beam progress must be re-anchored so light PARKS at each checkpoint during its
  card dwell and travels only during transitions.
- **Floor / light-path:** replace random zigzags. LOCKED = **Option C**: elegant flowing arcs
  (VECTR-style curated curves) as the main language, snapping to clean geometric angles right at each
  port where the beam "docks" into an asset. Premium on the open road, technical at the checkpoints.
  The floor guide-curve echoes this path.
- **Checkpoint list UI:** build the bottom-left `01–05` list with VECTR transition behavior.
- **Asset sourcing:** IMPORT low-poly packs (Poly Haven / Sketchfab via Blender MCP), reskin to
  palette. Custom-model only the hospital (done) + the protocol ring. Avoid modeling everything.
- **Beam:** keep the gold fiber-optic look; ensure it's visible/twinkling from the Stakes beat.

## SESSION 3 BUILD ORDER (when Fable resets)
1. Fix camera: decouple from zoom + push default out + re-sync beam-parks-at-checkpoint.
2. Build the bottom-left checkpoint-list UI (VECTR transitions), wire to the 5 checkpoints.
3. Re-map sections to the 5-checkpoint spine (fold Claude into 01; merge Split+Evidence into the
   "Proof it works" panel).
4. Floor quarter-arc curve.
5. Import + reskin server, kiosks, report assets; place at checkpoints; add port-bloom on beam entry.
6. Claude glyph waypoint + six-tower sync animation.
7. MCP "Look inside" 2D animated diagram overlay.
8. Logos on integration kiosks.
9. Verify (zoom-independence, checkpoint sync, mobile) → screenshots. No deploy without go-ahead.

## CAPABILITY ACCURACY FIX (Saugat, 2026-07-12) — required in Session 3
Gmail = DRAFTS emails (live), not sends. Calendar = CREATES events (live), not confirms/RSVPs.
Sending and confirming always require a human. Frame this as a trust/governance feature ("nothing
leaves the building without a human"), not a limitation.
- **Fix live site copy** (currently wrong, carried over from v2.0-s1/s2):
  - `site/src/sections/Agentic.tsx:33` — `'Gmail, read + send'` → `'Gmail, read + draft'`
  - `site/src/sections/Agentic.tsx:78` — "sends the email" → "drafts the email"
  - Add a Calendar capability line: `'Google Calendar, create events'` (live), with the
    human-in-the-loop note surfaced near the capability list, not buried.
- Session 3 copy draft (`session3-copy.md`) already corrected to match.
- `logos/google-calendar.svg` already sourced; default it to whichever tag matches (LIVE, per this
  clarification — Calendar creation was confirmed working, unlike the earlier draft's uncertainty).

## PERFORMANCE — a first-class requirement (Saugat, 2026-07-12)
The site currently feels sluggish/unpolished. Target: **rock-solid 60 FPS, aim 75–120** where the
display allows. Smoothness is as important as visuals.
- Cap/scale DPR sensibly; instance repeated geometry (buildings, kiosks, motes, people); minimize
  draw calls and material count; frustum-cull; keep bloom cost bounded (mipmap blur, limited levels).
- Prefer cheap materials; bake shadows as blob decals (already doing). Lazy-load heavy assets.
- Consider on-demand rendering where the scene is idle, but the beam must keep animating when parked
  (see beam spec) so likely keep an always-on loop that is highly optimized.
- Draco-compress all imported GLBs; decimate high-poly imports in Blender before export.

## BEAM VISION — luminous, ethereal, alive (not a flat line)
Current beam reads static: a yellow tube with a white pulse sliding through. Overhaul to feel
volumetric and ethereal:
- **Layered glow:** bright white-gold core + soft gold halo + additive bloom, so it reads as LIGHT,
  not a painted tube. Lean on postprocessing bloom around the beam specifically.
- **Traveling:** energetic luminous flow + sparkle particles drifting along/off the beam.
- **Parked at a checkpoint:** the tip **continuously pulses/breathes and sparkles**; the beam does
  NOT go static. The asset's port glows in sync (shared pulse). Ethereal, "alive."
- **Between checkpoints (mid-scroll, not yet arrived):** the tip pauses + sparkles; whole line stays
  animated/luminous rather than freezing.
This is a shader + particles + targeted-bloom job (build task, not an import).

## ASSET SOURCING GUIDE (Saugat shops while points reset)
Drop everything into `_asset-inbox/<subfolder>/` (see its README). Prefer CC0, CC-BY ok.
Formats: glb/gltf preferred; fbx/obj/blend fine (all route through Blender → Draco GLB export).

Top sources (cohesive low-poly, free):
- **Kenney.nl** (kenney.nl/assets) — CC0. City Kit (Commercial/Suburban), Nature Kit. Best cohesion.
- **Quaternius** (quaternius.com) — CC0. Ultimate Modular buildings, Sci-Fi, Nature, people.
- **Poly Pizza** (poly.pizza) — one-off low-poly props, mostly CC0/CC-BY.
- **Sketchfab** (sketchfab.com) — filter Downloadable + CC0/CC-BY. Great for a specific "server/HQ".
- **Poly Haven** (polyhaven.com) — CC0 HDRIs (for lighting) + some models.

Vision per asset (search terms):
- server/    → "low poly data center", "sci-fi HQ building", "low poly tech campus" (monolith w/ core)
- kiosks/    → "low poly modular buildings", "low poly city kit", "low poly pods/pavilion"
- buildings/ → "low poly city pack", "low poly buildings" (world filler at distance)
- people/    → "low poly people/characters" (optional upgrade)
- props/     → "low poly trees", "low poly plants" (ambient)
- document/  → "low poly document/paper/certificate" (optional; may model procedurally)
- logos/     → official brand SVGs: Gmail, Drive, Docs, Sheets, Calendar, Notion (simpleicons.org
               or each brand's press/brand page). SVG preferred, transparent PNG ok.
- hdri/      → "studio soft" / "overcast" HDRI, 1–2k (optional, nicer lighting)

## STILL DEFERRED
- Real click-to-reveal tooltips on every capability (beyond the two modal moments above).
- GitHub Pages deploy + final mobile/perf pass.
- Interactive product-demo simulator (Phase 2).
