# AGENTS.md: instructions for AI assistants working on this site

## Scope

A static personal website of Ayan Zeinetula (KBTU, Information Systems, 3rd year) in three languages:
Kazakh (kk), Russian (ru), English (en). Seven pages: home, studies, projects, life (interests),
contact, privacy, 404. A PHP contact form stores messages on the server. Hosting: InfinityFree
(static files + PHP, no Node.js). The requirements are in `../report.md` §2 (FR-01…FR-10,
NFR-01…NFR-07, US-01…US-08, AC-01…AC-09).

Out of scope: login, blog, database, analytics, any framework or build step.

## Commands

```text
python -m http.server 8000        # run locally from site/ (no PHP)
php -S localhost:8000             # run locally with the contact form, if PHP is installed
python ../tests/check_tsis.py     # the course checker, run from tsis-01/
```

Deploy: upload the contents of `site/` (not README.md, AGENTS.md) to InfinityFree `htdocs/`.

## Conventions

- **Content apart from presentation.** Never write visible text only in HTML. Every visible text has a
  `data-i18n="key"` attribute and the same key in all three files `i18n/kk.json`, `ru.json`, `en.json`.
  The English text stays in the HTML as the fallback. Attributes use `data-i18n-attr="aria-label:key"`.
- The three JSON files always have the same keys. Check with a key diff after every change.
- The header and footer are the same in every page: change them in all seven files.
- One stylesheet, `css/style.css`. Colours and fonts only through the variables in `:root`.
  Spacing on a 4px grid. Weights 400 and 500 only. No gradients on surfaces, no glows, no emoji.
- Plain JavaScript in an IIFE with `"use strict"`, no libraries, no build.
- Semantic HTML: one `h1` per page, `nav`, `main`, `footer`, labels for every input, `alt` on every `img`.
- Truth: never add a fact about Ayan that is not in report §3. No grades, address, phone, student ID,
  date of birth or documents anywhere in `site/`.
- No secrets in the repository; nothing in `data/messages.log` is ever committed.

## Acceptance criteria (definition of done)

A change is done when:

- AC-01: home shows the name, "Information Systems · 3rd year · KBTU" and the intro without scrolling at 1440 px.
- AC-02: the language switch on any page keeps the page, sets `<html lang>` and carries to the next page.
- AC-03: at 360 px the menu button opens every menu item, and nothing is wider than the screen.
- AC-04: studies lists the completed subjects with descriptions and no grades; home states the plans.
- AC-05: the GitHub link on projects opens github.com/Zeinetula in a new tab.
- AC-06: the contact form refuses an empty name and a bad e-mail with errors in the current language.
- AC-07: the footer privacy link opens the privacy page in the current language.
- AC-08: every control is reachable with Tab and shows a visible focus outline.
- AC-09: an unknown address shows the 404 page with a link home.
- `python ../tests/check_tsis.py` shows W1–W6 as PASS.
