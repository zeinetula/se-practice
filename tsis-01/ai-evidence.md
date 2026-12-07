# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude Code (Claude desktop app), claude-opus-5-5 |
| Date | 2026-12-07 |
| Context given (files, requirements, constraints) | the repository with tsis-01/README.md (the task), the report template and the checker; my earlier sis-05 submission.yml (name, group, GitHub) |

### Prompt

```text
сделай тсис1 и использую скилл unslop
в тсис нужно много всего про меня если надо что то узнать спрашивай
```

### Response

```text
Before writing anything I need facts about you. Under the TSIS rules, every claim on the site has to be true, and the grader marks down anything invented, so I won't make up content. I already have your name (Ayan Zeinetula), GitHub (zeinetula) and group from sis-05. The student ID stays only in `submission.yml` and never goes on the site.

**About you (for the site).** Short answers are fine, in any language:

1. **Your major at KBTU and year:** for example "Information Systems, 2nd year".
2. **Your high school:** name and city. You can leave the city out if you prefer.
3. **Interests and hobbies:** 3–5 items.
4. **Achievements:** olympiads, competitions, certificates. Only real ones. If you have none, say so.
5. **Courses you've completed or a learning portfolio:** which subjects to list. No grades, they can't be published.
6. **Projects:** what you've built (the course labs count too, e.g. SamplerGenerator?), with a GitHub link if there is one.
7. **Extracurricular activities:** clubs, volunteering, sports.
8. **Plans:** where you want to go in study or work.
9. **Contact:** which method to use. A professional email, GitHub, LinkedIn or Telegram? I won't use [my e-mail, removed here] unless you confirm it.
10. **Photo:** put one on the site or not? If yes, give me the file path.
11. **Something you've decided NOT to publish:** you need at least one `omitted` item, e.g. date of birth or city of residence.
12. **Site subdomain:** e.g. `ayan-zeinetula.infinityfreeapp.com`. Do you already have an InfinityFree account?
13. **Look and feel:** colours or style you like (or "up to you"; I'll apply unslop so it doesn't look like a template).

**What you have to do yourself.** The rules count these as your own work, and if the AI does them the criterion gets 0:
- **The reflection (§10), 400–600 words.** I won't write it.
- **The final wording of requirements, privacy decisions and test verdicts.** I'll prepare drafts, and you check and rewrite them in your own words.
- **The user test with another person (§7.4):** a classmate or friend opens the site.
- **InfinityFree registration, upload and SSL.** I can't create accounts. I'll give you step-by-step instructions.
- **The defence:** you need to be able to explain the code, so I'll keep it simple: HTML, CSS and plain JS with three JSON language files.

As the platform I'll record **Claude Code** with model **claude-opus-5-5**, and our exchanges in this chat will go into `ai-evidence.md` as real ones. Is that OK?

Send me your answers to questions 1–13 and I'll start with CP1 (the requirements) and the `tsis-01` branch.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

DRAFT, TO REWRITE IN MY OWN WORDS: The assistant did not invent anything about me; it asked 13 concrete questions first and listed what the rules say I must do myself (reflection, user test, deployment). That was right. I answered 1–13 and asked it to repeat the questions in Russian. I checked its claim about what scores zero against README §16 "Parts you write yourself". It also flagged a real risk: the brief allows only free plans, so I have to confirm my Claude plan in §1.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude Code (Claude desktop app), claude-opus-5-5 |
| Date | 2026-12-07 |
| Context given (files, requirements, constraints) | my 13 answers; report.md §2–§3 (written first, commit 33402d7) and §4 + design/ (78dac27); the unslop design skill; constraints: InfinityFree static + PHP, no framework |

### Prompt

```text
1 Специальность Information Systems, 3 курс
2. школа Dostyq
3. интересы и хобби: кино спортзал компьютерные игры философия игра на гитаре
4. участвовал в двух полумарафонах алматы
5. все предметы 1-2 курса  принципы программирвания, линейная алгебра , калкулус 1-2, компьютерные сети, икт, статистика и тд
6. лабораторные работы по принципам программирвания PyGame, проект по веб разработке для регистрации на мероприятия университета
7. марафон
8. двигаться по академической линии магистратура и докторантура
9.github Zeinetula
10.фото потом скину
11.адрес проживания 
12.домен потом сделаю
13. street style на что то в стиле хип хоп граффити скейтборд и подобная фигня
```

### Response

```text
CP1 (требования, истории, бэклог, приватность) закоммичен. Перехожу к дизайну. Направление стиля задаю через unslop, дальше будут вайрфреймы и UML.

Direction (unslop), built from scratch with no slop to remove:
- **Product:** Ayan's portfolio for teachers, supervisors and classmates
- **Character:** loud on the wall, exact underneath, a bit rough
- **World:** a concrete wall at night: spray paint, masking tape, a race bib from a half-marathon
- **Moments:** the name as a spray-paint tag on concrete in the hero; the half-marathon race bib drawn in code on the Life page
- **Signature:** section headings on strips of masking tape

Now CP2: wireframes and diagrams.

[... report.md §1–§3 as committed in 33402d7 and §4 + design/ as committed in 78dac27 omitted]

Design (CP2) is committed. Next is the site itself. First, a check for PHP so I can test the form locally.

No PHP here, so contact.php only gets tested on the hosting; I'll note that in the report. Now the texts, as three JSON files.

Now the stylesheet.

Now the seven pages. They share one header and footer, so I'll write them with a one-off script in the scratchpad.

[... the files of site/ (7 HTML pages, css/style.css, js/i18n.js, js/menu.js, js/contact.js, i18n/kk.json, ru.json, en.json, contact.php, .htaccess, data/.htaccess, README.md, AGENTS.md) omitted: as committed in 776c8c3]

First output committed (776c8c3). Starting a local server to check it in the browser.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

DRAFT, TO REWRITE IN MY OWN WORDS: The first output (776c8c3) used only the facts I gave: no grades, no times for the half-marathons, no tech stack for the event project because I gave none. Texts are in three JSON files, not three copies of the pages. Wrong: the life page was 13 px too wide at 360 px (T-05 FAIL), fixed in c7c156b; two labels were still English only. I checked every Kazakh and Russian line myself (§6.2) and ran the checker: W1–W6 PASS.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Code subagent (general-purpose), started from the same Claude Code session, claude-opus-5-5 |
| Date | 2026-12-07 |
| Context given (files, requirements, constraints) | the repository map, report.md §2.2–2.3 (FR, NFR, AC), the hosting constraints, the four review areas; read-only |

### Prompt

```text
You are reviewing a small static personal website before it is deployed. Do not edit any file; only read and report.

Repository map: C:\Users\ayanz\se-practice\tsis-01\site\ contains index.html, studies.html, projects.html, life.html, contact.html, privacy.html, 404.html (same header/footer), css/style.css, js/i18n.js (language switch kk/ru/en from i18n/*.json), js/menu.js (mobile menu), js/contact.js (client validation), contact.php (server validation, appends JSON lines to data/messages.log), data/.htaccess (deny all), .htaccess (HTTPS redirect, ErrorDocument 404, headers), i18n/kk.json, ru.json, en.json, README.md, AGENTS.md.

Requirements: read C:\Users\ayanz\se-practice\tsis-01\report.md sections 2.2 and 2.3 (FR-01..FR-10, NFR-01..NFR-07, acceptance criteria AC-01..AC-09). Constraints: hosted on InfinityFree free plan (Apache + PHP, mail() disabled, no Node), no frameworks, no build step, no personal data beyond report section 3.2.

Review the code against: (1) the requirements and acceptance criteria, (2) security (form handling, injection, spam, data exposure, headers, secrets), (3) accessibility (WCAG 2.1 AA: semantics, labels, focus, contrast, aria use, language attributes), (4) maintainability (duplication, content separated from presentation, naming, dead code).

Report at most 10 findings, most important first. For each: an ID (R1, R2...), the file and line, what is wrong, why it matters, the requirement or quality it touches, and a concrete fix. Say which findings you are confident about and which are uncertain. Keep the whole report under 700 words. Plain text, no tables.
```

### Response

```text
Review of C:\Users\ayanz\se-practice\tsis-01\site (read only, no files changed)

R1 (confident, high). Files: contact.html:72 (`<input type="hidden" name="started" value="0">`) and contact.php:36. The timestamp is only filled in by contact.js. If JavaScript is off, blocked or fails to load, `started` reaches the server as 0. The bot check then treats the visitor as a bot and redirects with status=sent, so a real person is told "sent" while nothing is stored. Touches FR-07, AC-06 and dependability. Fix: write the time on the server (a signed or HMAC timestamp from a tiny PHP include, or contact.php setting a session value). Or stop counting `started === 0` as a bot: keep only the honeypot for no-JS posts and apply the timer only when a value is present.

R2 (confident, medium-high). File: contact.php:52-60. There is no rate limit and no cap on the size of data/messages.log. A bot that leaves the honeypot empty and waits 3 seconds can append 2 KB lines without limit, which can fill the InfinityFree disk or inode quota. Touches NFR-05 (spam). Fix: limit each IP (hashed) to N posts per hour using a small file in data/. Refuse to write once the log passes a size such as 1 MB and return status=error.

R3 (confident, medium). File: .htaccess:19-23. HSTS and Content-Security-Policy are missing. NFR-05 says "only over HTTPS", but the 301 redirect alone leaves the first request open to downgrade. Fix: add `Header always set Strict-Transport-Security "max-age=31536000"` and a CSP such as `default-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; frame-ancestors 'none'`. The inline style in 404.html:45 has to move into the CSS first. Uncertain: whether InfinityFree honours mod_headers. Check with curl -I after deploying.

R4 (confident, medium). Files: css/style.css:854 (`.site-nav { display: none }` at 760 px or less) and js/menu.js. Without JavaScript, phone visitors get no navigation at all, because the menu button does nothing and the nav stays hidden. Touches FR-09, NFR-02 and AC-03. Fix: have menu.js add a `js` class to `<html>`, and hide the nav only under `.js .site-nav`.

R5 (confident, medium). Files: js/contact.js:7 and contact.php:45. The client e-mail regex and FILTER_VALIDATE_EMAIL disagree. An address with Cyrillic characters, such as имя@пример.рф, passes in the browser but fails on the server. The visitor then gets only the generic status.invalid message, has no field marked, and loses everything they typed in the redirect. Touches AC-06 and FR-07, and hits kk/ru users first. Fix: use the same rule on both sides (a stricter client regex, or `type=email` plus checkValidity). Have the server return which fields failed, for example `?status=invalid&f=email`, and have contact.js mark those fields.

R6 (confident, medium). Files: every *.html (English text in each data-i18n element, and a copied header and footer) and the three JS files. NFR-07 says texts are "never copied into the pages" and "one JS file shared by all pages". In practice the English text exists twice (in the HTML and in en.json), the header and footer are copied 7 times, and there are three scripts. The copies will drift. Fix: either update NFR-07 to describe the deliberate no-JS fallback and accept 3 scripts, or merge the scripts into one. Add a check script that compares the HTML fallback text with en.json and the keys across kk, ru and en.

R7 (confident, low-medium). Footer GitHub links on all pages (index.html:87, studies.html:68, projects.html:66, life.html:72, privacy.html:62, contact.html:91, 404.html:53). They use target=_blank without the sr-only "(opens in a new tab)" text that contact.html:82 and projects.html:58 already have. Touches WCAG 3.2.5 and G201, and is inconsistent. Fix: add the same common.newtab span.

R8 (uncertain, low-medium). File: contact.html:52, 59, 65. All three error paragraphs have role="alert", and contact.js also moves focus to the first bad field. A screen reader may then read several alerts at once, plus the field and its aria-describedby error. Fix: remove role="alert" and rely on focus plus aria-describedby, or use one aria-live summary.

R9 (uncertain, low). File: css/style.css:15. `--text-3` (#8f897f) is about 5.0:1 on --card and only about 4.5:1 on --raised (#262421). Touches NFR-03. Check the actual hint and meta text pairs with a contrast tool, and lighten --text-3 slightly if any pair falls under 4.5.

R10 (confident, low). File: privacy.html:48 and data/. "I delete messages I no longer need" gives no retention period. The log stays in the web root, protected only by data/.htaccess. Touches FR-08 and NFR-04. Fix: state a period, for example 6 months. After deploying, check that /data/messages.log returns 403 (AC for NFR-05).

Checked and fine: output is not reflected (no XSS), the log is JSON-encoded (no log injection), the lang value is checked against a whitelist, the language buttons have lang and aria-pressed, there is a skip link, focus is visible, the HTML lang attribute updates, and no secrets or forbidden personal data were found.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

DRAFT, TO REWRITE IN MY OWN WORDS: I checked every finding in the code before acting. R1, R2, R4, R5, R7, R8 and R10 were real and fixed in 3d26a8c; R1 and R5 with a smaller fix than suggested; R3 added but must still be checked on the host. R6 I rejected because the English text in the HTML is my deliberate no-JS fallback (decision 1), and R9 because no muted text sits on the raised surface (T-13: lowest 5.0:1). Details in report §8.3.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

<!-- TO DO: send this (or your own) prompt to Claude Code yourself and paste it here unedited:
Напиши по моим AC-01…AC-09 из report.md шаги ручных тестов для Firefox и телефона (T-18) и для задеплоенного сайта (T-19), с ожидаемым результатом -->

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

<!-- TO DO: send this (or your own) prompt to Claude Code yourself and paste it here unedited:
(the next real bug, e.g. something broken on the deployed site: paste the error or screenshot and ask why it happens) -->

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

<!-- TO DO: send this (or your own) prompt to Claude Code yourself and paste it here unedited:
Посмотри site/js/i18n.js и site/js/contact.js: что можно упростить без изменения поведения? Не меняй файлы, только предложи -->

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
