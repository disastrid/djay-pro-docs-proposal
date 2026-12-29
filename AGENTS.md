# Project Context: Algoriddim djay Pro Manual Proposal

This repository is a Docusaurus documentation prototype for a technical writing assessment of Algoriddim's `djay Pro` manual. It demonstrates documentation as a single-source, concept-first system rather than siloed per-platform manuals.

## Core Architecture: Five Pillars
Organize `sidebars.js` and `docs/` around what users want to *do*, not internal feature names:

1. **Audio & Stem Routing** — Decks, Crossfader, Cue/Master & Neural Mix™
2. **Real-Time Modulation** — EQ, Filters, Crossfader FX (`PRO`) & Tempo
3. **Phrasing & Live Performance** — Hot Cues, Magic Cue Points, Loops, TrackSense™ Pre-Triggering & Automix
4. **Sources & Curation** — Streaming & Local Libraries, Match, Bookmarks, Sampler & Looper
5. **External Devices & I/O** — Controllers, DVS, Audio Interfaces & OSC

Keep `get-started` at the top level and assessment write-ups under an **Assessment Notes** category.

## Single-Source Multi-Platform Rule
- Do **not** fork separate manuals per OS (`djay-pro-mac`, `djay-pro-windows`, `djay-ios`, `djay-android`).
- Shared concepts live **once** on a single page.
- Platform-specific UI, gestures, button labels (e.g., `Transition` vs. `Mix now`), and settings paths (e.g., `Settings › Mixer` vs. `Settings › General`) live inside Docusaurus `<Tabs groupId="platform">` (`Mac` | `Windows` | `iOS` | `Android`).
- Platform-only features get a clear tag rather than a duplicated page.

## Documentation Standards (Strict)
- **What & Why first:** Every chapter opening paragraph must state *what* the feature is and *why* it matters before explaining *where* it lives or *how* to click it.
- **`PRO FEATURE` signposting:** Any feature included in Pro (per `https://help.algoriddim.com/topic/first-steps/free-vs-pro`) must display:
  1. The reusable `<ProBadge />` component (`src/components/ProBadge.