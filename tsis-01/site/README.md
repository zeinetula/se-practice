# Ayan Zeinetula: personal website (TSIS 1)

A small personal website in Kazakh, Russian and English: who I am, what I study at KBTU, my projects,
my interests and a contact form. Built for TSIS 1 of *AI-Driven Software Engineering* (KBTU, fall 2026).

## What is here

| Path | What it is |
| --- | --- |
| `index.html`, `studies.html`, `projects.html`, `life.html`, `contact.html`, `privacy.html`, `404.html` | the pages; each has the same header and footer |
| `i18n/kk.json`, `i18n/ru.json`, `i18n/en.json` | every visible text, one file per language |
| `js/i18n.js` | the language switch: fills `data-i18n` elements, sets `<html lang>`, title and description |
| `js/menu.js` | the menu button on small screens |
| `js/contact.js` | checks the contact form in the browser and shows the result |
| `contact.php` | checks the form again on the server and saves the message to `data/messages.log` |
| `data/.htaccess` | closes `data/` to the web |
| `.htaccess` | HTTPS redirect, the 404 page, UTF-8, security headers |
| `css/style.css` | the only stylesheet |

## Run it locally

The pages load their texts with `fetch`, so open them through a web server, not as `file://`:

```text
python -m http.server 8000      # from inside site/, then open http://localhost:8000
```

The contact form needs PHP. With PHP installed: `php -S localhost:8000` instead. Without PHP the
form's browser-side checks still work, but sending shows the server's 404.

## Deploy (InfinityFree)

1. Easiest: from `tsis-01/` run `python deploy.py`; it asks for the FTP details (client area → account → *FTP Details*) and uploads everything below. Or by hand: control panel → *Online File Manager*.
2. Upload everything in `site/` **except** `README.md` and `AGENTS.md` into `htdocs/`, keeping the folders.
   Make sure `.htaccess` and `data/.htaccess` are uploaded too (hidden files).
3. Control panel → *SSL certificates* → issue the free certificate for the subdomain, wait until it is active.
4. Open `https://<subdomain>/` and run the deployed checks in report §9.2.

No build step, no packages, no `node_modules`.

## Licences of reused parts

| Part | Licence |
| --- | --- |
| Rubik and Rubik Spray Paint fonts, loaded from Google Fonts | SIL Open Font License 1.1 |
| External-link icon in `projects.html`: drawn after the Lucide `external-link` icon | ISC (Lucide) |

Everything else (texts, code, CSS textures) was written for this site.
