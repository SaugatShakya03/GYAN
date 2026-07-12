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
- **Floor:** replace random zigzags with ONE curated geometric quarter-arc curve (VECTR's W→S sweep).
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

## STILL DEFERRED
- Real click-to-reveal tooltips on every capability (beyond the two modal moments above).
- GitHub Pages deploy + final mobile/perf pass.
- Interactive product-demo simulator (Phase 2).
