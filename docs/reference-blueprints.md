# Reference Blueprints — Award-Site Patterns to Steal

Purpose: distilled, transferable patterns from three reference sites, written to guide the
build of the IS MCP-RAG scroll site. This is a build-time reference for Claude, not marketing copy.

The shared technical truth (from the scroll-cinematic skill): the "3D scroll" look is a
**canvas image-sequence scrub** — a short cinematic clip is exported to ~180 JPGs, preloaded,
and the frame painted to a `<canvas>` is chosen by scroll progress. Everything else (diagrams,
data, the six-step protocol) is best done with **code-driven scroll animation** (SVG/canvas/CSS +
Lenis smooth scroll + IntersectionObserver reveals), which is free, sharper for technical
content, and fully within our control.

---

## 1. VECTR — vectrfl.com  (PRIMARY reference)
**What it is:** an AI-driven staffing/ops company for "high-consequence environments."

**Why it's the right model for us:** it turns an abstract *process* into a linear scroll
narrative — exactly what an architecture/system story needs.

**Structure & flow:**
hero (bold thesis line) → "scroll to discover our process" → **4 numbered process steps**
(Activation → Cleared to Count → Proven Field Match → Seamless Arrival) → feature pillars
→ differentiation ("Traditional vendors are reactive; Vectr is an operational engine") → FAQ → CTA.

**Patterns to steal:**
- **Numbered, verb-led process steps.** Each step = one big idea, minimal copy, strong verb.
  → We map this directly onto the end-to-end journey (question → retrieval → citation → answer).
- **A single urgent thesis headline** up top ("AI-driven speed. Expert curation.").
  → Ours: *"Both systems can answer. Only one can prove it."*
- **Differentiation framing** ("X is reactive; we are an engine").
  → Ours: baseline = confident but unverifiable; MCP-RAG = auditable provenance.
- **Specificity as luxury** ("hours, not days," "100% verified before arrival").
  → Ours: "0.0 → 3.95 / 4.0 citation traceability," "p < 0.0001," "zero hallucinations."

## 2. Mont-Fort — mont-fort.com  (institutional gravitas reference)
**What it is:** a global energy/commodities group.

**Why useful:** it reads *enterprise-serious* — the exact tone that makes recruiters trust the work.

**Patterns to steal:**
- **Credibility built incrementally** — scope → capability → governance → proof.
  → Our payoff section: HIPAA / SOX / GDPR auditability, regulated-sector framing.
- **Minimalist nav + heavy whitespace** = maturity. No clutter.
- **Metrics as trust signals** (nationalities, %female, 15+ hubs).
  → Ours: 55,500 records, 40 questions, 2 formal statistical tests, α = 0.001.
- **Restrained, formal palette.** Deep neutrals, one disciplined accent.

## 3. David Whyte — Companion Portal  (emotional/immersive reference)
**What it is:** a poet's subscription portal.

**Why useful:** proves premium ≠ loud. Emotion → clarity → action.

**Patterns to steal:**
- **Emotional hook before the pitch.** Big, breathing type; contemplative pacing.
  → Our opening beat: the *problem* (a confident wrong answer in a regulated setting) told
    with weight before any architecture appears.
- **Serif + sans pairing** (serif for the "voice"/big statements, sans for mechanics).
- **Generous vertical rhythm** — let sections breathe; never crowd the scroll.
- **Progressive reveal** ("scroll to explore"), awards/social-proof badges for trust.

---

## Synthesis — the house style for OUR site
- **Structure:** VECTR's numbered-journey spine + Mont-Fort's institutional restraint +
  David Whyte's emotional pacing on the bookend sections.
- **Scroll engine:** Lenis smooth scroll. One canvas image-sequence scrub for the cinematic
  hero atmosphere; everything technical is code-animated SVG/canvas synced to scroll progress.
- **Type:** one expressive serif or high-contrast display for statements, one clean grotesk
  sans for body/mechanics/data.
- **Palette:** BRIGHT / light / clean like VECTR — NOT a dark "AI-dungeon" look. Off-white or
  soft-neutral base, generous light space, one disciplined accent (candidate: a "provenance"
  teal/cyan, an electric blue, or a warm gold nod to *Ananda Gyan*). Crisp, professional,
  enterprise-trustworthy. High legibility over mood-lighting.
- **Copy law:** specificity = luxury. Real numbers, clean text, zero typos, scope stated honestly.
- **Pacing law:** one idea per scroll beat. Let it breathe. Verbs over adjectives.
