# portfolio-site-template

A plain "desktop" style personal website you fill in with your own info and
publish for free on GitHub Pages — no JavaScript framework, no build server,
just one settings file and a Python script.

## How it's put together

- `desktop.css` / `desktop.js` — the shared look and behavior (icon grid,
  drag-to-rearrange, sticky notes, the menu-bar clock). You generally don't
  need to touch these.
- `templates/*.html.j2` — the page templates, written with placeholders
  (Jinja2 syntax) instead of real content.
- `settings.json` — your actual information: name, contact links, and the
  extra pages you want (each with its own icons and, optionally, a sticky
  note).
- `build.py` — reads `settings.json`, fills in the templates, and writes out
  the real `index.html` plus one HTML file per page you listed.

## Using it

1. Clone this repo.
2. `pip install -r requirements.txt`
3. Edit `settings.json` with your own name, email, links, and pages. Each
   entry in `"pages"` becomes its own page (e.g. `"slug": "projects"` →
   `projects.html`), with its own background color, an optional sticky note,
   and a list of icons that link wherever you want (a GitHub repo, a live
   project, a download, etc).
4. Add your own `resume.pdf` to the repo root (the home page's resume icon
   links to it directly — no settings needed for that part).
5. Run:
   ```
   python build.py
   ```
   This generates `index.html` and one file per page in `settings.json`.
6. Push everything — including the generated HTML — to GitHub, then turn on
   GitHub Pages for the repo (Settings → Pages → deploy from the `main`
   branch). The included `.nojekyll` file tells GitHub Pages to serve the
   files as-is, since they're already plain HTML.

Whenever you want to change your info or add a page, edit `settings.json` (or
the files in `templates/` for structural changes), re-run `python build.py`,
and push again.
