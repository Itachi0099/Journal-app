# Personal Journal

A simple personal journal web app built with Flask, SQLite and Bootstrap. Features include creating/editing entries, mood tags, search, date filtering, PDF export, dark mode, an emoji picker for content, and GSAP-powered animations.

## Quick start

1. Create a virtual environment and activate it:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the app (development):

```bash
export FLASK_APP=app.py
export FLASK_ENV=development
flask run
# or
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## Project structure

- `app.py` — Flask application and routes
- `templates/` — Jinja2 templates (index, landing, add/edit entry)
- `static/css/` — styles (compact `style.css`, landing/enhanced styles)
- `static/js/` — interactive scripts (main.js, emoji-picker.js, animations.js)
- `journal.db` — SQLite database (created after first run)

## Notes & tips

- Emoji picker (emoji-mart) and GSAP are included via CDN in templates. For offline use, consider vendoring those assets.
- The theme toggle stores preference in `localStorage` as `theme` (values: `light` or `dark`).
- If you add or change CSS variables, prefer the `--text`, `--muted`, `--bg` names; compatibility aliases exist in `style.css` for older names.
- To enable animations/styles you may need to include `enhanced-styles.css` and `animations.js` in templates (already prepared in `static/`).

## Troubleshooting

- If templates fail to load CSS/JS, check console for 404s and ensure `{{ url_for('static', filename=...) }}` paths are correct.
- If you see Jinja errors about `strftime`, make sure `app.py` converts stored date strings into `datetime` objects before passing entries to templates.

## Development

- Run linting/formatting if desired (add `flake8`/`pre-commit` as needed).
- Add tests under a `tests/` folder and use `pytest` for CI.

## License

MIT
