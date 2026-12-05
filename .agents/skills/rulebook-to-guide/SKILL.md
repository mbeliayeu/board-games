---
name: rulebook-to-guide
description: Turn a tabletop game rulebook into a phone-friendly interactive table guide with guided setup, turn and action navigation, and cited rules lookup. Use when building a guide players can use alongside the physical game.
---

# Rulebook to interactive guide

Build a companion that helps first-time players get through a game and lets experienced players answer a question mid-turn. Use the user's target and scope. In the board-games repository, follow [the project integration reference](references/board-games.md).

## Extract the rules

- Identify the supplied or selected rulebook's edition, language, supported player counts and modes. Preserve the game's terminology. Keep edition-specific changes and optional variants scoped to the players they apply to. Treat the book, its diagrams and any applicable official corrections as evidence.
- Build a coverage map before coding. For each setup step, turn phase, action, exception and ending condition, record what the player needs to know and the source page or section. Include component quantities, who acts, when choices are optional or repeatable, costs, limits, outcomes, scoring and tiebreakers where applicable. Read examples, tables, footnotes and glossaries for conditions that the main prose may omit. Flag ambiguous or missing rules and preserve the source reference.
- For a PDF, start with layout-preserving text extraction. Render and inspect pages where columns, icons or figures carry meaning. Use OCR for scans and verify quantities, symbols and ordering against the page. Store the printed page label and the physical PDF page index separately when they differ. For an unpaginated source, cite named sections or stable anchors.
- Attach citations to individual steps and rulings, including multiple passages when a rule spans pages. Write concise answers in original prose. If rights allow bundling source pages, make a cited passage open in context, with a legible highlight, zoom and a full-document fallback. Keep a readable text explanation and citation available regardless of whether a page image loads. Otherwise link to the permitted source and retain edition, page or section and credits.

## Build for use at the table

- Offer direct routes to Setup, Play and Reference, with Scoring or game-end instructions easy to reach where applicable. Let players skip ahead or enter from a shared link. Show the decision or next physical action first, with details and source help one tap away.
- Walk through setup in the rulebook's dependency order with one physical task per step, quantities for the selected count or mode, and an overview to jump between steps. Keep progress local to that setup variant and let players resume, restart or switch variants. Handle unavailable storage gracefully.
- Map turn order to the game's real decisions. Show optional or anytime actions at their allowed timing. Link branches to focused rulings and cross-link related actions. Give players a browseable reference and use search when the rules are large enough to benefit. Link search results to the exact ruling and preserve the query when players go back.
- For spatial or conditional rules, show a small worked example that players can compare with their table. Use labeled, original diagrams with comparable allowed and blocked cases where useful. Give interactive controls a text outcome and make them usable by touch and keyboard. Keep illustrative scenarios self-contained. Track only guide preferences and reading progress by default.
- Prefer a lightweight static site with relative paths and local runtime assets. Keep the core usable from its delivered location. If hosted offline reload is part of the task, verify it in a browser after a connected visit. Direct file use, when required, is a separate entry point and needs its own check.

## Verify the guide

Check the coverage map against the guide and resolve discrepancies with the source. Exercise every supported setup variant, including boundary counts and mixed quantities. Verify action outcomes and exceptions, representative game-end cases, reachability and deep links, page or section targets, and all referenced local assets. Check excerpt bounds and inspect samples visually so an in-bounds crop still shows the intended passage. At a narrow phone viewport, try setup and resume, reading a ruling, and returning from its source. Verify keyboard controls and focus. Report the edition and supported modes, the checks performed, and any unresolved source gaps.
