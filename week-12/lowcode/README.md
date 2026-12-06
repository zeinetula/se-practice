# Low-code build: Room A-101 in Microsoft Excel

The second build of the Week 12 contract, made in an Excel workbook: input cells with data
validation, a `Bookings` table and formula cells. No VBA, no macros, no add-ins, no data connections.

| File | What it is |
| --- | --- |
| `SmartCampus_A101.xlsx` | the builder's own export: the workbook itself (sheets `Checker` and `Bookings`) |
| `formulas.txt` | every formula cell, exported from the workbook with `Range.Formula` |
| `bookings.csv` | the Bookings sheet saved by Excel as CSV (the fixed data B1, B2) |
| `test-run.txt` | the T1-T8 run and the hostile inputs of report section 8, as Excel computed them |
| `automation/build-workbook.ps1` | how the workbook was configured (Excel COM, so the setup can be repeated) |
| `automation/run-cases.ps1` | how the cases were typed into the input cells; closes the workbook without saving |

Open `SmartCampus_A101.xlsx`, type a start (HH:MM), a duration and yes/no in the yellow cells of
`Checker`; the green cells show `isAvailable`, `reasonCode` and `message`.
