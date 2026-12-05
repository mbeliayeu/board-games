# Board-games repository integration

## Add a guide

- Put the public guide in `docs/<game-slug>/` and add a relative `./<game-slug>/` link to the existing list in `docs/index.html`. Use a lower-case, hyphenated slug. Keep development-only files, including content checks, in a root-level `<game-slug>/` directory when needed. The player-facing root README can link to the guide if that fits its existing format.
- GitHub Pages serves `docs/` under a repository path, so make scripts, styles, diagrams, citations, downloads and worker URLs relative to the guide. Keep the static entry point build-free and leave `docs/.nojekyll` in place. Check the index, guide and referenced assets through a local HTTP server under a prefix such as `/board-games/`. Adding a guide locally and publishing it are separate operations.
- If the guide supports hosted offline use, scope its service worker to its own directory. Namespace the cache by guide and deployment path, precache the shell, bundled rules, rendered pages, and local PDF, and change the cache version when they change. Clean up only caches belonging to that guide. Test a cold visit, then reload the guide and open its sources while disconnected. For local-file support, use file-compatible scripts and local assets without requiring a service worker or fetched data.

## Read Hamlet as an example

Open the files named below from the repository root as needed.

| Example | What to reuse |
| --- | --- |
| `hamlet/PRODUCT.md` | Table-use goals, phone-first layout and the two entry paths for learners and returning players. |
| `docs/hamlet/rules.js` | Keep setup variants, rule topics, readable answers and citation coordinates in data. Hamlet stores each crop as `[page, x, y, width, height]` on a 600 × 600 grid. Use coordinates based on the displayed page for a different source. |
| `docs/hamlet/guide.js` | Set up by player count, resume or restart, browse a turn independently of setup, open an individual ruling from search, and return from a passage to the same context. |
| `docs/hamlet/rules.js` and `guide.js` | The Village Bard lists mood, title, and platform, and opens YouTube and Apple Music in a new tab. Pick music that fits the new game. |
| `docs/hamlet/maps.js` and `art.js` | Reuse the approach of small original symbols and labeled examples. Hamlet's construction diagram compares several legal resource routes and a blocked route on one board. Use the new game's own rules to choose suitable examples. |
| `docs/hamlet/offline.js` | See the per-guide cache and local asset manifest. Match the manifest to the new guide's files. |
| `hamlet/check.cjs` | A build-free Node check for navigable routes, player counts and quantities, excerpt bounds and page files. Adapt the assertions to the new game's rules. Run `node hamlet/check.cjs` from the repository root to verify Hamlet after shared-site changes. Browser checks cover focus, layout, history and offline behavior. |

## Preprocess Skyrise’s booklet

The supplied English v1.7 PDF has seven physical pages. Use `python3 skyrise/render-rulebook.py` from the repository root to regenerate the local images and copy the PDF into `docs/skyrise/`. The script uses Poppler and Pillow.

| PDF page | Treatment |
| --- | --- |
| 1 | Keep the cover intact. |
| 2 | Split the spread into left and right halves. |
| 3 | Keep the spread intact. The setup map spans printed pages 4 and 5. |
| 4, 5, and 6 | Split each spread into left and right halves. |
| 7 | Keep the single Wonder & Panorama FAQ page intact. |

`docs/skyrise/sources.js` stores crop bounds in thousandths of the original physical page. Compute previews against the appropriate half when split. Reassemble the halves in the viewer and draw the same rectangle against the original spread. Use one crop per distinct passage or FAQ entry. Run `node skyrise/check.cjs` to validate bounds, page mappings, local assets, and the offline manifest.
