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

## Using it — the GUI (easiest)

1. Clone this repo.
2. Open `setup.html` in a browser. Fastest way to avoid browser quirks with
   local files: run `python -m http.server` in this folder and open
   `http://localhost:8000/setup.html` — opening the file directly
   (`file://...`) also works, it just can't pre-load your existing
   `settings.json` into the form, and you may need to approve more than one
   download in the browser's prompt.
3. Fill in your name, links, and pages (add as many as you like — each one
   gets its own icon on the home page and its own file).
4. Click **Generate site files**. Your browser downloads the finished
   `index.html`, one file per page, and an updated `settings.json`.
5. Move those downloaded files into this folder, replacing the old copies,
   then add your own `resume.pdf` to the repo root (the home page's resume
   icon links to it directly — no settings needed for that part).
6. Commit and push. Then turn on GitHub Pages for the repo (Settings → Pages
   → deploy from the `main` branch). The included `.nojekyll` file tells
   GitHub Pages to serve the files as-is, since they're already plain HTML.

Re-open `setup.html` any time you want to change your info or add a page —
it'll preload your current settings if you're serving it over `http://`.

## Using it — the command line (alternative)

Prefer editing a file directly over a form? Do the same thing with Python
instead of the browser:

1. `pip install -r requirements.txt`
2. Edit `settings.json` by hand (same fields the GUI form has).
3. Run `python build.py` to generate `index.html` and one file per page.
4. Commit and push, same as above.

Both routes produce the same files from the same `settings.json` shape —
use whichever is easier in the moment. `templates/*.html.j2` are the Jinja2
templates `build.py` uses; `js/site-builder.js` is the equivalent logic for
`setup.html`. If you change the page's structure, keep both in sync.
