# Dismal · Literary Archive

A refined, private-press-style static site for viewing self-contained HTML literary folios. Designed for GitHub Pages. The catalog is sparse and atmospheric; each work opens in a full-viewport sandboxed iframe so every animation, video, dialog, progress bar, and interactive behaviour in the original HTML continues to function exactly as written.

## Aesthetic

Deep near-black forest green background with subtle atmospheric gradient, muted gold accents, cream typography. Inspired by private presses and the visual language of [woeman.github.io/dismal-studio](https://woeman.github.io/dismal-studio/).

## Structure

```
index.html          → catalog
reader.html         → iframe viewer
works.json          → list of folios
css/styles.css
js/catalog.js
js/reader.js
folios/             → drop self-contained HTML works here
```

## Deploy

1. Create a public repository.
2. Upload all files to the root.
3. Settings → Pages → Deploy from branch `main` / root.
4. Live at `https://<username>.github.io/<repo>/`

## Adding a folio

1. Place a self-contained HTML file in `/folios/`.
2. Add an entry to `works.json`:

```json
{
  "id": "unique-id",
  "title": "Work Title",
  "subtitle": "optional",
  "folio": "folios/filename.html",
  "year": "2026"
}
```

3. Commit and push.

## ChatGPT brief (for automated uploads)

Once this repository is connected to ChatGPT, you can give it the following brief:

> Upload new self-contained HTML folios to the `/folios/` directory of this repository and update `works.json` with a matching entry. Preserve the existing aesthetic and structure. Do not modify the catalog or reader logic unless asked.

The site is intentionally minimal. The folios carry all their own styling and behaviour.