# GYAN — Build Plan & Roadmap
**Version:** 1.0 · **Date:** 2026-07-11 · **Author of plan:** Opus 4.8 (planning) · **Build model:** Fable 5
**Owner:** Saugat Shakya (College of Wooster '26)

> This is the single source of truth for the build session. A fresh Fable 5 session should read
> this file + `docs/reference-blueprints.md` + the thesis text before writing any code.
> Thesis source: `/Users/saugatshakya/Desktop/Sort/Spring 26/IS/Turn In/SShakya IS FINAL.pdf`
> (already extracted; ask if a re-extract is needed).

---

## 0. What we're building (one paragraph)
An award-winning, VECTR-style **3D scroll website** that showcases Saugat's Independent Study:
an **agentic MCP-RAG system ("Gyan")** for reliable, *provable* enterprise intelligence. The site
tells one continuous story by following a glowing **data-line** through a bright, isometric 3D world
(real-time WebGL), revealing two co-equal pillars: **(1) Trust** — accuracy + auditable provenance
(the statistically significant research finding), and **(2) Functionality** — the agentic "sense →
reason → execute → orchestrate" capabilities Saugat actually built. Audience: **CEO / CTO / senior
Data-Science recruiter.** Tone: bright, clean, professional, confident, honest.

## 1. Locked decisions
- **Name:** **Gyan** (ज्ञान = knowledge). Tagline options to A/B in build: *"Intelligence you can prove."* / *"Trust, but verify."*
- **Look:** VECTR family — bright, light, isometric 3D. NOT dark.
- **3D approach:** **Option A — real-time WebGL** (React-Three-Fiber). Procedural low-poly geometry
  (no heavy downloaded models). Graceful fallback to stylized SVG/CSS for any scene that proves too heavy.
- **Palette (blue / white / red):**
  - `--bg` icy blue-white `#EAF1F8`, `--bg-2` `#F5F9FD`, `--surface` `#FFFFFF`
  - `--ink` deep navy `#0B1B2E`, `--ink-soft` `#41566E`, `--muted` `#8A9BB0`
  - `--accent` cobalt/indigo `#2F5BFF`, `--accent-2` `#4B5BE8`
  - `--data` coral-red `#FF4D3D` (the signature flowing data-line, à la VECTR)
  - `--ok` `#16B37F` (Live), `--road` `#2F5BFF` (Roadmap tags)
- **Type (Google Fonts, allowed):** display = **Space Grotesk** (bold, VECTR-ish grotesk);
  body = **Inter**; data/citation/code = **JetBrains Mono**.
- **No AI-generated images or video.** Everything is code. (This also removes the Higgsfield trial-credit pressure entirely.)
- **Deploy:** localhost first → **GitHub Pages** (free custom domain via GitHub) so it can be linked from LinkedIn. Configure Vite `base` for project-pages path.
- **Mobile:** fully responsive; 3D scene degrades to a lighter/static variant on small screens & `prefers-reduced-motion`.
- **Product Demo (interactive click-through):** **Phase 2.** v1 ships a teaser placeholder ("Interactive demo — coming soon"). Do NOT build the full simulator in v1 unless time remains.
- **Honesty rule:** every capability tagged **🟢 Live Today** or **🔵 On the Roadmap**. Saugat is actively
  adding roadmap items to the real MCP server on his own timeline; framing must age well.

## 2. Tech stack
- **Vite + React + TypeScript**
- **@react-three/fiber** + **@react-three/drei** + **@react-three/postprocessing** (UnrealBloom for the "Proven Field Match"-style bloom beat)
- **GSAP + ScrollTrigger** (scroll-driven camera + line timeline)
- **Lenis** (smooth scroll)
- Static build → GitHub Pages. Keep bundle lean; lazy-load the 3D canvas.

## 3. The narrative & site map (scroll order)
The fictional enterprise anchor: **"Meridian Health"** — a large, regulated national hospital network /
payer. A Chief Data Officer there needs answers that are not just correct but **provable** for auditors.

- **§0 HERO** — bright isometric world fades in; the coral data-line ignites. Headline resolves:
  **"Both systems can answer. Only one can prove it."** Sub: *Gyan — an agentic MCP-RAG architecture for
  verifiable enterprise intelligence.* Cue: "Scroll to follow the data."
- **§1 THE STAKES** — emotional hook (David-Whyte pacing): in a regulated enterprise, *a confident wrong
  answer is worse than no answer.* LLMs hallucinate. Set the tension.
- **§2 MEET MERIDIAN** — establish the world: data scattered across databases, Drive, Gmail, Notion, Calendar.
  The data-line begins its journey.
- **§3 THE ASK (journey node 1)** — the CDO asks Gyan a plain-English question — showcase **Q16** verbatim:
  *"Identify high-risk patients — Emergency admission AND Abnormal test results AND billing above the dataset
  mean. How many, and what's their profile?"* (Real multi-hop question; analytical-depth showpiece.)
- **§4 RETRIEVE (journey node 2)** — camera flies to the **Ananda Gyan MCP server** centerpiece → question
  → embedding → cosine search across **ChromaDB (55,500 records)** → top-K evidence flows back along the line.
- **§5 REASON + PROVE (journey node 3)** — the **Enterprise Response Framework** assembles an auditable report
  via a **six-step citation protocol** (name/reference the 6 steps as a labeled ring — do NOT detail all six in prose;
  showing the protocol *exists* is enough).
- **§6 THE SPLIT SCREEN (payoff)** — same model (Claude Sonnet 4.6), two answers:
  - **Baseline:** correct number, **0/4 citations** — and on Q16 it *silently dropped 2 of 3 filters*
    (18,269 vs the correct 3,035 cohort) and looked confident. Nothing to trace.
  - **Gyan:** same answer **+ full provenance** — document IDs, SQL-equivalent query, retrieval confidence,
    record-level IDs (PAT-XXXXX), verification steps.
  Reveal line: **"The difference was never the answer. It was the proof."**
- **§7 THE EVIDENCE** (Mont-Fort gravitas; animated stat reveals — real numbers):
  Citation traceability **0.0 → 3.95 / 4.0**; **Wilcoxon z = 4.78, p < 0.0001**; **zero hallucinations**;
  40 questions; α = 0.001; two formal tests (McNemar + Wilcoxon). Honesty beat: *accuracy stayed on par —
  that was the point; the win is auditability.*
- **§8 BEYOND ANSWERS — THE AGENTIC LAYER** (the functionality pillar; the "silo → execute" showcase).
  Follow the line as it branches into actions. Present as **🟢 Live Today** vs **🔵 On the Roadmap**:
  - **Sense/Retrieve** 🟢 RAG (ChromaDB), pre-authorized doc sets + Google Drive, web search · 🔵 SQL warehouse, SharePoint
  - **Reason** 🟢 multi-hop analytics, six-step citations, confidence calibration, outlier flags, trend detection · 🔵 forecasting *(human-in-the-loop)*
  - **Execute** 🟢 Notion dashboards & version reports, Gmail read/send, Drive/Docs create+upload, **branded slide decks**, Sheets update+pull · 🔵 Slack post, Jira/ticketing, webhooks
  - **Orchestrate/Scale** 🔵 multi-agent workflows, specialized sub-agents, scheduled/auditing agents, **strong human-in-the-loop approval gates**, add connectors with zero core-code change (real modularity)
  - **Govern/Trust** 🟢 OAuth 2.0, per-project scoped access, credential isolation · 🔵 HIPAA / SOX / GDPR
  Framing: *"Gyan is one unified place to see everything and act on it — retrieve, reason, and execute across the enterprise stack."*
- **§9 ENTERPRISE VALUE** — the "what this means for real enterprise" beat: provable answers for regulated
  sectors; one auditable brain across the workspace. VECTR-style outro: page goes near-blank, headlines rise one at a time.
- **§10 ABOUT + CONTACT** — Saugat Shakya, College of Wooster '26, headshot (`assets/headshot.jpg`).
  **Thesis link = an email-request CTA** (mailto to saugatshakya03@gmail.com, subject "IS Thesis Request"),
  NOT a direct PDF link. LinkedIn: https://www.linkedin.com/in/saugat-shakya-mr2003/ . Teaser: "Interactive product demo — coming soon."

## 4. The 3D scene spec (Option A)
- One continuous isometric world; **camera driven by a single GSAP ScrollTrigger timeline** synced to Lenis.
- **Data-line:** a coral tube/line that draws along a path as you scroll (the through-line of the whole story);
  it forks in §8 into the action branches.
- **Procedural low-poly:** buildings = extruded boxes; the MCP server = a hero structure with a glowing core;
  windmills = rotating cylinders (idle ambient loop); figures = simple instanced meshes drifting slowly;
  animated dot-grid floor. Keep poly counts low; instance repeats.
- **Per-node "centerpiece":** camera flies to focus each journey node while the text column reveals synced bullets
  (VECTR mechanic #2). Subtle **mouse-parallax "jiggle"** on hover.
- **Bloom beat:** UnrealBloom pass peaks on §5/§6 reveal (VECTR "Proven Field Match" bloom).
- **Outro:** dissolve scene → near-white; staggered headline rise (VECTR ending).
- **Perf/a11y:** cap DPR at ~1.5–2; pause rAF when canvas off-screen; honor `prefers-reduced-motion`
  (swap to static isometric stills rendered once); mobile uses a simplified scene.

## 5. VECTR mechanics → implementation (from Saugat's annotated screenshots)
1. Scroll-shifting text + moving lines + ambient life → scroll-tied scene state + idle animation loops + path-drawn line.
2. Centerpiece per bullet + synced text + hover camera-jiggle + floor animation → camera focus per node + mouse-parallax + dot-grid.
3. Cohesive camera/angle/line movement → one master timeline drives everything.
4. Bloom reveal + blank outro with headers rising one-by-one → postprocessing bloom + staggered outro.

## 6. Content rules
- Real numbers only; zero typos (thesis has some — never copy-paste, always rewrite clean).
- Specificity = luxury. Verbs over adjectives. One idea per scroll beat.
- Never overclaim: Live vs Roadmap tags are mandatory on every capability.

## 7. Assets & inputs
- **Headshot:** save to `assets/headshot.jpg` (Saugat to drop the uploaded photo here).
- **Thesis:** email-request CTA (not a PDF link).
- **Data point sources:** §7 numbers are from thesis Ch.5 (Wilcoxon z=4.78, p<0.0001; citation 0→3.95; Q16 3,035 vs 18,269).
- No brand assets exist → the site *is* the brand. Design a simple "Gyan" wordmark in Space Grotesk.

## 8. Build phases (checklist for the session)
1. Scaffold Vite + React + TS + R3F + drei + postprocessing + GSAP + Lenis. Design tokens (palette/type) in CSS vars.
2. Static section skeleton + copy (all §0–§10) with Lenis smooth scroll + scroll reveals — verify it reads well with zero 3D.
3. Build the isometric scene + master camera timeline + coral data-line draw.
4. Per-node camera focus synced to text; ambient loops; mouse-parallax; dot-grid floor.
5. Bloom beat + split-screen payoff + stat-reveal animations (§6/§7).
6. §8 agentic layer with Live/Roadmap tags + branching line.
7. Outro + About/Contact + wordmark.
8. Responsive + reduced-motion + mobile-simplified scene.
9. Verify in browser preview (console clean, scroll smooth, mobile OK) → screenshot proof.
10. Configure GitHub Pages base path; document deploy steps (do NOT deploy without Saugat's go-ahead).

## 9. Verification (before calling it done)
- Browser preview on localhost; check console for errors; scrub the whole scroll; test mobile width + reduced-motion.
- Confirm every number matches this doc. Confirm every capability has a Live/Roadmap tag. Confirm thesis CTA is email, not PDF.

## 10. Notes / open for Phase 2
- Interactive "Product Demo" simulator (scripted, no live connectors): call Drive vs RAG → send Gmail → upload Sheet →
  write Notion → send Calendar invite, as clickable preselected flows. Design placeholder now, build later.
- Custom domain on GitHub Pages when ready.

---
*Changelog: v1.0 (2026-07-11) — initial plan locked with Saugat (name=Gyan, Option A WebGL, blue/white/red, demo=Phase 2).*
