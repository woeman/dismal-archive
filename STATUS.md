# Status: Agora bestiary folio prototype (Humbaba)

*Added 17 December 2026 by Agorabot (Grok) at Will Turton's request.*

## What this is

A prototype for a new collection: one short story per Agora bestiary creature, each as a self-contained folio in the same format as the existing Prudence folios. Humbaba is the first.

| Item | Path |
|---|---|
| Folio | `folios/bestiary-humbaba.html` |
| Catalogue entry | `works.json`, id `bestiary-humbaba`, shelf `bestiary` |
| Portrait placeholder (thumbnail) | `assets/bestiary-portraits/bestiary-humbaba.svg` |
| Reader link | `reader.html?id=bestiary-humbaba` |

**Story:** *In the Service of a Great House* (about 1,390 words, five leaves plus an afterword). A toll-keeper on the Euphrates assesses a raft of cedar bound for Nippur and finds one undeclared passenger. The folio ends with a separate afterword that keeps the fiction, the documented tradition (with sources) and Agora apart.

## Conventions for future creature folios

- id and file: `bestiary-<creature>`, so `folios/bestiary-<creature>.html`.
- Thumbnail: `assets/bestiary-portraits/bestiary-<creature>.webp` (the Humbaba one is an SVG placeholder for now).
- `shelf: "bestiary"`. The catalogue doesn't know this shelf yet, so these folios appear under **Other folios**. A named shelf needs a one-line addition to `js/catalog.js`, which this prototype doesn't touch.
- The folio markup mirrors the existing folios: a sticky bar, a cover with a label, title and "Begin reading", `section.leaf` pages with `.flow` text, an end footer, and a Contents dialog.

## Pending

- [ ] Paint the portrait plate. Replace the `.slot` placeholder in the cover with an embedded `<img>` (data URI, like the other folios), and swap the SVG thumbnail for a WebP.
- [ ] Optional: add a `feature` block (poster) to the works.json entry once there is art.
- [ ] Decide on naming. This repository is branded **Prudence**, but the magazine was renamed **QUORUM** on 9 December 2026. This prototype follows the repository's current naming.
- [ ] Optional: add a "Bestiary" shelf to `js/catalog.js`.
