# Cinema Club Seat Desk, code-based version

Reserve 1 to 4 seats for one screening. Plain HTML, CSS and JavaScript modules, no dependencies and
no build step. The contract is in `../report.md`, section 2.3.

Run the page (from `sis-06/code/`; modules need a server, opening the file directly does not work):

```text
python -m http.server 8106 --bind 127.0.0.1
```

Then open <http://localhost:8106>. Run the tests (Node 20 or newer, nothing to install):

```text
node --test
```

| File | Part |
| --- | --- |
| `config.js` | the limits and the sample data |
| `validate.js` | input validation |
| `logic.js` | the rules: duplicate, capacity, seats left |
| `store.js` | the saved list in `localStorage` |
| `view.js` | messages and drawing |
| `main.js` | connects the form to the parts |
| `rules.test.js` | T1 to T11 on the modules |

To repeat T11 on the page, run this in the browser console and press *Reserve*:

```js
localStorage.setItem('cinema-club.reservations', '[{"name":')
```
