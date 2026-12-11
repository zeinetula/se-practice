# Cinema Club Seat Desk, low-code version (Node-RED)

The same contract as `../code/` (report.md 2.3) as a visual flow in Node-RED with the Dashboard 2.0
widgets. Both are free and open source (Apache-2.0) and run on my own computer without an account.
There is no `function` node: the rules are `switch` and `change` nodes with JSONata expressions.

| File | What it is |
| --- | --- |
| `flows.json` | the platform's own export of the flow: the form, the rules, the widgets |
| `settings.js` | Node-RED settings: listens on 127.0.0.1 only, telemetry off |
| `package.json` | the two versions used |

Run it from `sis-06/lowcode/`:

```text
npm install
npm start
```

Page: <http://127.0.0.1:1881/dashboard/seats>. Visual editor: <http://127.0.0.1:1881/>.
On the first start the saved file does not exist yet, so the page shows *unknown*; press
*Restore sample data* once.

To repeat T11, put `[{"name":` into `reservations.json` (next to `settings.js`) and press *Reserve*.
