# GYAN — V1 Review & V2 Direction
**Version:** logged 2026-07-11 · from Saugat's first-viewer walkthrough of v1.0
**Overall:** 4/5. Strong foundation, far beyond hand-built. Needs a real second pass to reach
world-class / award-winning. Verdict: promising start, lots still to do.

> Review method: Saugat walked it as a first-time enterprise viewer (CTO lens), reacting live.
> Treat every point below as a requirement for V2 unless we explicitly renegotiate it.

---

## GLOBAL RULES (apply everywhere)
1. **NO EM DASHES. ANYWHERE.** Hard rule. Use periods, commas, or restructure. (Repeated many times.)
2. **Kill the AI-slop voice.** Copy must read like a polished human presentation, not GPT output.
   Professional, enterprise, cohesive. Set scenes and problems deliberately.
3. **Standalone story.** The site must NOT reference the thesis / study / "Q16" / "40-question bank"
   mid-scroll. A visitor scrolls and simply understands the product. Mention the thesis ONLY at the
   very end ("derived from research, request it to read more").
4. **Less reading, more show.** Especially the hero: first screen = tagline only. Reading begins on scroll.
5. **Brighter, bluer.** Current palette reads steely-gray, not blue. Push blue/white/red saturation and
   brightness. It must feel bright and clean (Google-clean), not bland/gray.
6. **Legible 3D.** Right now the isometric models "look like random blocks." Every scene must be a
   recognizable, LABELED thing (a hospital, a labeled pipeline, named capability buildings with logos).
   Add notations / labels / callouts so the viewer knows what they're looking at.
7. **Text cards: LEFT side, smaller, never blocking the focal animation.** One-sided flow like VECTR.
   Current cards are bigger than VECTR's and sometimes sit on the right and cover the building we're following.
8. **No VECTR rip-offs.** Windmills must go (direct copy). Find original ambient/atmosphere instead.

## POSITIVES (keep / protect)
- The scroll movement and feel when descending. Good.
- "A confident wrong answer is worse than no answer." Keep.
- "LLMs hallucinate." Keep.
- Color of the copy, the font. Likes it. "Gives Google." (Clean modern aesthetic is the target.)
- Header: GYAN top-left, nav (Story / Evidence / Capabilities / About). Good.
- Ambient background animation that continues is fine IN PRINCIPLE (just not windmills, not the harsh dots).
- "The difference was never the answer. It was the proof." Likes the line (but reposition, see Split).
- Outro: "One brain across the stack. Every answer carries its evidence. Every action leaves a trail.
  Intelligence you can prove." Likes it. Keep.
- About/footer: request-thesis CTA, LinkedIn, demo teaser, "every pixel is code" note. All fine.

---

## SECTION-BY-SECTION

### Hero (§0)
- "Both systems can answer" is CONFUSING. Viewer doesn't know what the two systems are. Reads as a riddle.
- "Only one can prove it" / "Intelligence you can prove" = liked. Keep the "prove" idea.
- Must be enterprise-facing from the very first glimpse. Rework the tagline for instant clarity.
- Remove the paragraph of sub-copy from the first screen. Tagline first; explanation on scroll.
- Colors too gray. Windmills = remove. Dotted blue grid = remove from default state (see Interactivity).
- 3D reads as random blocks; make it meaningful.

### Interactivity (NEW requirement)
- The glowing blue dot-grid must NOT be always-on. It should appear ONLY on interaction
  (click / drag / hover), not constantly. Currently too strong, hurts the eyes.
- Capability buildings (§8) should be CLICKABLE. Click a building → advanced tooltip → lists that
  integration's capabilities. Put real LOGOS on top (Google, Gmail, Drive, Notion, Slack, etc.).

### Stakes (§1) — mostly liked, light edits
- Reword: instead of "In most settings that's an inconvenience," name the sectors:
  "In sectors like healthcare, finance, and compliance it is a liability, where decisions rest on
  figures that must trace back to source records." (Remove em dashes.)
- Shrink the text block toward VECTR proportions (currently too big).

### Header
- "Request the thesis" button has blue text on a black background = bad contrast. Fix (white text on dark,
  or restyle entirely).

### Meridian (§2)
- Card appears on the RIGHT and blocks the first checkpoint building. Move to LEFT; never cover the focal model.
- Turn the scattered buildings INTO a coherent HEALTHCARE FACILITY (it is Meridian Health). No random scatter.
- Copy screams AI. Rewrite as a professional, scene-setting problem statement. Length is fine; phrasing isn't.
  Must feel cohesive, like a confident presenter setting up the problem.

### Camera / journey feel
- Camera sits too high/far: you can barely see the red line move, and you lose sight of the building.
- A separate building bobs in the distance with nothing happening near it (dead motion). Avoid empty focus.
- Text cards risk covering the very animation we are following. Frame each beat so the model + line + card coexist.

### Node 01 "The Ask" (§3)
- Remove ALL thesis jargon: "Q16," "40-question bank," "multi-hop query," "drop one filter, 3,035 → 18,269."
  A CTO does not care and it breaks immersion. Keep it SHORT and punchy: what can it do, in plain terms.

### Node 02 "Retrieve" (§4)
- The data-line/head travels ONTO and BLOCKS the O2 building. Reframe so it does not occlude the target.
- Next target is empty space, so the following model "appears from nowhere." Ensure continuity.
- "The question becomes evidence," "document IDs," "Claude calls the server" = not landing for a lay viewer.
- Desired: a clear FLOW / DIAGRAM feel with small callouts ("here's what happens here, then here"), so the
  pipeline is legible step by step. Make the mechanism visible, not narrated abstractly.

### Node 03 "Prove" (§5)
- "Every claim leaves a trail," "Enterprise Response Framework" = not making sense as-is. Make it concrete/visual.

### Split (§6)
- "Different physics" is wrong word. Use "architecture." (e.g., "Same model. Same question. Different architecture.")
- "The difference was never the answer. It was the proof." = liked, but move it ABOVE the baseline/Gyan detail,
  not below it. Lead with the line.
- NEW: add a side note answering the obvious objection: "People always ask, won't AI just get accurate enough
  that this stops mattering?" Answer: accuracy was never the problem. This is a different category (provability).

### Evidence (§7)
- "The gap isn't incremental. It's categorical." = liked. Pair it with the accuracy-vs-category framing above.

### Agentic (§8)
- "Answers are the beginning. Gyan executes." = disliked. Rewrite.
- Live Today (green) / On the Roadmap (blue) = liked concept.
- Reorganize: put all GREEN (live) buildings on one side, all BLUE (roadmap) on the other. Hover/click a
  building to reveal what it is and its capabilities (advanced tooltip / expandable). Logos on top.
- "Sense / Reason / Execute / Govern / Orchestrate" = reads as empty jargon. Replace with clear, concrete
  language a non-technical exec instantly understands. Show the tools (Gmail, Drive, Notion, Slack) by logo.

### Outro (§9) + About (§10)
- Outro liked. Keep. Remove any em dashes in it and the footer.
- About/footer content fine.

---

## LOCKED DECISIONS (2026-07-11)
1. **Hero tagline = Direction A:** headline `Enterprise answers you can prove.`
   Sub (revealed on scroll only): *AI that retrieves the evidence, cites its sources, and leaves an
   audit trail.* First screen shows the headline alone.
2. **Ambient (windmill replacement) = deferred, build in Blender.** Remove windmills in V2. Design a
   custom, original ambient/atmosphere and any hero props via the Blender MCP (now connected), export
   GLB, load in R3F. No VECTR-style windmills.
3. **Interactivity = STAGED.** V2 = copy + literal scenes + camera + palette overhaul. V3 = deep
   interactivity (click-to-reveal capability buildings, interaction-only dot-grid, tooltips).
   (Dot-grid should still be calmed WAY down in V2 even before it becomes interactive.)
4. **Scenes = LITERAL + real logos.** Recognizable hospital for Meridian; real brand logos (Gmail,
   Drive, Notion, Slack, etc.) on capability buildings. Concreteness sells the CTO.
5. Voice samples approved in principle (Hero A, Meridian "proof problem" rewrite, Stakes rewrite).

## TOOLING PLAN
- **Blender MCP** (connected): model original low-poly hospital + ambient props/assets for V2/V3;
  export GLB → load via drei useGLTF. Removes reliance on primitive "random blocks."
- **VECTR recon:** capture exact scroll pacing, camera fidelity, fonts, colors, and loaded 3D assets.
  Options (see chat): (a) in-app browser network/DOM inspection [no setup, best for a WebGL site],
  (b) Firecrawl MCP or free playground [good for copy/structure, limited for compiled WebGL].

## VECTR TEARDOWN (browser recon, 2026-07-11) — the fidelity target
Confirmed stack (from vendor bundle + DOM):
- **Framework:** Astro (static). **Render:** raw **Three.js** (WebGLRenderer, BufferGeometry).
- **Scroll:** **Lenis** + **GSAP ScrollTrigger** (same trio we already use; R3F is Three.js under the hood → we are architecturally aligned).
- **3D assets:** the ENTIRE world is pre-modeled GLB, NOT procedural:
  - `nuclear_staffing_noHumans.glb` (~2.1 MB) = the whole isometric city/scene.
  - `workers.glb` (~0.41 MB) = the little people.
  - Loaded via **GLTFLoader + DRACOLoader** (Draco-compressed, `draco_decoder.wasm`).
- **Font:** **Roboto** (this is the "gives Google" feel Saugat liked — Roboto is Google's typeface).
- **Colors:** page base `#D0E1EB` (light blue, NOT gray), text `#050419` (near-black navy).
- **Scroll length:** ~9,300px (~13 screens) at 1280×720. One `<canvas>`.

### Implications for V2 (critical)
1. **Model the scene, don't primitive it.** Our "random blocks" problem is exactly because we built
   from primitives while VECTR loads a crafted GLB. V2: build the hospital + props in **Blender (MCP)**,
   export **Draco-compressed GLB**, load with `useGLTF`/`DRACOLoader`. This is THE fidelity unlock.
2. **Palette fix is concrete:** move base toward `#D0E1EB` (true light blue), text `#050419`. Ours read
   steely because it was too desaturated + tone mapping. Match these.
3. **Typography option:** Roboto delivers the clean "Google" feel Saugat liked. Consider Roboto for body
   (keep a stronger display face for headlines, or test Roboto throughout).
4. Our engine choice (R3F + GSAP + Lenis) already matches VECTR. Keep it. The gap was ASSETS, not tech.

## V2 SPLIT INTO 2 FABLE SESSIONS (locked 2026-07-12)
**Session 1 — copy, camera, palette, line (build on existing primitive geometry, no Blender):**
- Full copy rewrite: kill AI-voice, em dashes, all thesis jargon (Q16/40-question/multi-hop mentions
  removed from mid-scroll; research mentioned once at the very end). Presenter tone throughout.
- Hero = Direction A: `Enterprise answers you can prove.` Tagline-only first screen.
- Palette → base `#D0E1EB`, text `#050419` (VECTR-matched true light blue). Test Roboto.
- Camera: pull closer so line + focal model always both visible; no dead empty-space beats.
- Cards: always LEFT, smaller (VECTR proportions), never occlude the model being followed.
- **Data-line → gold fiber-optic beam.** Multi-strand (not one line), shimmer/glitter travel shader,
  zig-zag path, reads as light/fiber-optics rather than a flat coral tube. Replaces coral entirely.
- Ambient replacement for windmills = shader/particle light-motes (pure code, no Blender needed).
- Windmills removed.
- Interactive dot-grid dimming (calm default, no Blender needed) — do in Session 1 if time allows.

**Session 2 — Blender-modeled assets:**
- Model the Meridian hospital (recognizable healthcare building, labeled massing) in Blender via MCP.
- Model capability/journey buildings as needed.
- Export Draco-compressed GLB, load via useGLTF/DRACOLoader, swap in for primitive geometry.
- Logos on capability buildings = still V3, NOT this session.

## STATUS
- v1.0 committed + tagged in git. V2 work starts on a branch off v1.0.
- Blender MCP confirmed LIVE and connected (2026-07-12).
- Next: Session 1 build on Fable Ultracode. This doc + build-plan.md drive it.
