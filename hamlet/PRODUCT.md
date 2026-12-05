# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hamlet serves two groups equally. First-time players need to set up the physical game and learn what to do on a turn. Returning players need to settle a specific question while the rest of the table waits.

## Product Purpose

Help a group play Hamlet from setup through final scoring. Success means the group can follow the guide through a first game or jump straight to a ruling, verify it and resume play.

## Positioning

The guide connects instructions for the actual player count with illustrated examples and the corresponding pages of the retail rulebook. Players can compare the pieces on their table with an example and check the original wording in context.

## Operating Context

Prioritize phones at the game table. Players may put the phone down between steps or pass it to someone else. Keep the current step and player count easy to recover. Allow direct entry to individual topics for mid-turn questions.

## Capabilities and Constraints

- Cover 2–4 players using retail rulebook v1.5b. Preserve the 16-step setup and its quantities for each player count.
- Keep play, scoring, the building glossary and the rulebook accessible independently of setup.
- Prioritize offline access to the full rules, illustrations and source pages. The guide bundles local assets. How to make a hosted copy reliably available offline remains open.
- The Village Bard links to external streaming services. Keep music optional and identify its internet requirement.

## Evidence on Hand

The source is `hamlet-rulebook-retail-v1.5b.pdf`. Preserve the credits to game designer David Chircop and rulebook copyright holder Mighty Boards (2022). The page images in `pages/` supply the illustrated excerpts. Check explanations and page references against the source when changing `rules.js` or the diagrams in `maps.js`.

Run `node check.cjs` from this directory to check navigation, setup variants, excerpt bounds and page references. These checks do not establish offline availability in a browser.

## Product Principles

1. Give a learner the next action and a returning player a direct route to the same rule.
2. Show the quantities that apply to the group at the table.
3. Use the game's terms and keep the original page within reach of each explanation.
4. Make diagrams and their labels legible on a phone. Let players inspect details without losing their place.
5. Keep core play independent of connectivity.
