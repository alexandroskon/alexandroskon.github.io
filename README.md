# alexandroskon.github.io

Personal academic website of Alexandros Kontogiannis, built with [Astro](https://astro.build)
on top of the [as-folio](https://github.com/dadangnh/as-folio) theme (MIT licence).

---

## Run it locally

You only need **Node.js 24 or newer**. npm comes with it, and there is no Ruby or Docker involved.

### 1. Install Node.js (one time)

- **macOS:** `brew install node` (Homebrew), or download the installer from <https://nodejs.org>
- **Windows:** download the installer from <https://nodejs.org>, then use PowerShell or the VS Code terminal
- **Linux:** use your package manager, or [nvm](https://github.com/nvm-sh/nvm): `nvm install 24`

Check that it worked:

```bash
node --version   # should print v24.x or higher
```

### 2. Install the site's dependencies (one time, and again after pulling changes to package.json)

```bash
cd alexandroskon.github.io
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open **<http://localhost:4321>**. The page reloads automatically when you save a file.
Press `Ctrl+C` to stop.

### Other commands

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Local server with live reload (use this while editing)          |
| `npm run build`   | Builds the final site into `dist/` (also builds the search index) |
| `npm run preview` | Serves the `dist/` build at <http://localhost:4321> to check it |

> The ⌘K / Ctrl+K search only searches page *contents* after `npm run build`.
> In `npm run dev` it searches page titles only.

---

## Where things are

| To change…                                          | Edit                                   |
| --------------------------------------------------- | -------------------------------------- |
| Name, subtitle, address, social links, navbar, footer, colours | `src/config/site.ts`        |
| About-page text                                     | `src/data/about.mdx`                   |
| Profile photo                                       | `public/assets/img/my_pic.jpg`         |
| Publications (all of them, one file)                | `src/data/papers.bib`                  |
| Publication preview images / PDFs                   | `public/assets/img/publication_preview/`, `public/assets/pdf/` |
| Bio page                                            | `src/data/cv.yml`                      |
| News items (one file each)                          | `src/content/announcements/`           |
| Projects (one file each)                            | `src/content/projects/`                |
| Styles                                              | `src/styles/` (`_colors.css`, `_typography.css`, `global.css`) |
| Page layouts                                        | `src/pages/`, `src/layouts/`, `src/components/` |

### Publications

Every entry lives in `src/data/papers.bib`. Besides the usual BibTeX fields, these extra fields are understood:

| Field                          | Effect                                                             |
| ------------------------------ | ------------------------------------------------------------------ |
| `section = {journal}`          | Which heading it appears under: `journal`, `conference`, `patent`, `phd`, `diploma` (headings are defined in `site.ts` → `publications.sections`) |
| `selected = {true}`            | Also shown under "selected publications" on the about page         |
| `preview = {file.png}`         | Thumbnail from `public/assets/img/publication_preview/`            |
| `abbr = {J. Fluid Mech.}`      | Coloured label above the thumbnail                                 |
| `pdf = {file.pdf}`             | PDF button (file in `public/assets/pdf/`, or a full URL)           |
| `html`, `arxiv`, `doi`, `code`, `slides`, `poster`, `video`, `website` | Link buttons                 |
| `altmetric = {true}`, `dimensions = {true}` | Citation badges                                       |
| `bibtex_show = {true}`         | "Bib" button that shows the citation                               |

Every entry also gets its own page at `/publications/<citation-key>/`.

### News

Add a file such as `src/content/announcements/2026-12-01.md`:

```markdown
---
date: 2026-12-01
---

Our paper on [something](https://example.com) was accepted!
```

### Projects

Add a file to `src/content/projects/` (see `4d-flow-mri.md`). Front-matter fields: `title`, `description`,
`img`, `importance` (sort order), `category` (heading), `github`, `url`, `related_publications` (a list of bib keys).

### Adding a new page

Create `src/pages/<name>.astro` (copy `news.astro` as a starting point) and add it to `navbar.items` in `src/config/site.ts`.

---

## Publishing to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `master`/`main`.

One-time setup in the GitHub repo: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
(The old al-folio site published from a `gh-pages` branch, so this setting needs changing once.)

---

## Project structure

```
.github/workflows/deploy.yml   GitHub Pages deployment
public/                        files served as-is (images, PDFs, favicon)
src/
  config/site.ts               all site settings
  content/                     news items and projects (Markdown)
  content.config.ts            front-matter schema for news and projects
  data/                        about.mdx, cv.yml, papers.bib
  components/                  navbar, footer, social links, publication list, bio/project cards, search
  layouts/                     page shells (Base = <html>, Page = standard page)
  pages/                       one file per URL
  styles/                      CSS
  utils/                       BibTeX parser, base-path helper
astro.config.mjs               Astro settings (site URL lives here)
package.json                   dependencies and npm scripts
```
