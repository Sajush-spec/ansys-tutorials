# ANSYS Tutorials

A complete, free, static website providing step-by-step tutorials for ANSYS simulation software — covering Mechanical (FEA), Fluent (CFD), HFSS (electromagnetics), and Workbench (multi-physics workflows).

No build tools, no frameworks, no dependencies. Pure HTML, CSS, and vanilla JavaScript.

---

## Features

- **5 Learning Modules**: Getting Started, Mechanical, Fluent, HFSS, Workbench
- **10+ Detailed Tutorials** with numbered steps, real ANSYS instructions, and verification guidance
- **Dark Mode** toggle with `localStorage` persistence and system preference detection
- **Scroll-Spy TOC** sidebar on module pages — active section highlighted as you scroll
- **Collapsible Accordion** tutorial steps with smooth height animation
- **Search / Filter** on the home page (filter module cards) and module pages (filter tutorial items)
- **Mobile-Responsive** layout with hamburger navigation
- **Accessible**: semantic HTML5, `aria-*` attributes, skip links, focus-visible styles
- **No CDN / No external dependencies** — works fully offline

---

## File Structure

```
ansys-tutorials/
├── index.html                  # Home page (module grid, search, hero)
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css          # All styles (light/dark themes, responsive)
│   └── js/
│       └── main.js             # All interactivity (vanilla JS)
└── modules/
    ├── getting-started.html    # Install ANSYS, first simulation
    ├── mechanical.html         # Static structural, modal analysis
    ├── fluent.html             # Laminar pipe flow, turbulent flat plate
    ├── hfss.html               # Patch antenna, waveguide filter
    └── workbench.html          # Parametric DOE, coupled thermal-structural
```

---

## Running Locally

### Option 1 — Open directly in a browser
Simply open `index.html` in any modern browser. All relative paths work from the filesystem.

### Option 2 — Simple Python HTTP server (recommended to avoid any CORS edge cases)

```bash
# Python 3
cd /path/to/ansys-tutorials
python -m http.server 8080
# then open http://localhost:8080
```

### Option 3 — Node.js (if you have npx)

```bash
npx serve .
```

---

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages** in the repository.
3. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Click **Save**.
5. GitHub Pages will build and publish the site. The URL will be:
   ```
   https://<your-username>.github.io/<repo-name>/
   ```
6. All internal links use relative paths, so the site works under any sub-path.

> **Note:** The site uses no Jekyll or other static-site generators, so no `_config.yml` or `.nojekyll` file is needed (GitHub Pages serves plain HTML/CSS/JS directly).

---

## CSS Theme Variables

| Variable | Light | Dark |
|---|---|---|
| `--color-bg` | `#f8f9fa` | `#0d1117` |
| `--color-surface` | `#ffffff` | `#161b22` |
| `--color-primary` | `#0057b8` | `#4da3ff` |
| `--color-text` | `#1a1a2e` | `#e6edf3` |
| `--color-text-muted` | `#6c757d` | `#8b949e` |
| `--color-border` | `#dee2e6` | `#30363d` |

Dark mode is toggled by setting `data-theme="dark"` on `<html>`. The user's choice is saved to `localStorage` under the key `"theme"`.

---

## Accessibility

- One `<h1>` per page
- All icon-only buttons have `aria-label`
- Accordion buttons use `aria-expanded`
- TOC `<nav>` uses `aria-label="Table of contents"`
- Skip-to-content link at top of each page
- `:focus-visible` outline on all interactive elements

---

## License

Educational use only. ANSYS® is a registered trademark of ANSYS, Inc. This project is not affiliated with or endorsed by ANSYS, Inc.
