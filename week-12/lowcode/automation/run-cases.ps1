# Runs T1-T8 (and the hostile inputs of section 8) on the Excel build: types each case into the
# input cells, lets Excel recalculate, reads the three output cells, and snapshots the Bookings table.
# Pictures of the sheet are exported as PNG. The workbook is closed WITHOUT saving.
param(
  [string]$Book = "C:\Users\ayanz\se-practice\week-12\lowcode\SmartCampus_A101.xlsx",
  [string]$Shots = "C:\Users\ayanz\se-practice\week-12\evidence",
  [string]$Log = "C:\Users\ayanz\se-practice\week-12\lowcode\test-run.txt"
)
$ErrorActionPreference = 'Stop'
$hashBefore = (Get-FileHash $Book -Algorithm SHA256).Hash
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $true
$xl.DisplayAlerts = $false
$out = New-Object System.Collections.Generic.List[string]
function Snap($ws, $addr, $file) {
  $r = $ws.Range($addr)
  $r.CopyPicture(1, 2)  # xlScreen, xlBitmap
  $co = $ws.ChartObjects().Add(0, 0, $r.Width + 4, $r.Height + 4)
  $co.Activate() | Out-Null
  Start-Sleep -Milliseconds 300
  $co.Chart.Paste()
  [void]$co.Chart.Export($file)
  $co.Delete()
}
function Bookings($bk) {
  $rows = @()
  foreach ($i in 2..($bk.UsedRange.Rows.Count)) {
    $id = $bk.Cells.Item($i, 1).Text
    if ($id -match '^B\d$') { $rows += ('{0} {1}-{2}' -f $id, $bk.Cells.Item($i, 2).Text, $bk.Cells.Item($i, 3).Text) }
  }
  ($rows -join ', ') + ('  (table rows: {0})' -f $bk.ListObjects.Item('Bookings').ListRows.Count)
}
try {
  $wb = $xl.Workbooks.Open($Book)
  $ck = $wb.Worksheets.Item('Checker'); $bk = $wb.Worksheets.Item('Bookings')
  $out.Add("Excel " + $xl.Version + " - " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'))
  $out.Add("bookings before: " + (Bookings $bk))
  $cases = @(
    @('T1', 11.5, 60, 'no', 'lowcode-T1-available.png'),
    @('T2', 10.5, 60, 'no', 'lowcode-T2-overlap.png'),
    @('T3', 11.5, 60, 'yes', 'lowcode-T3-blocked.png'),
    @('T4', 11.5, 0, 'no', $null),
    @('T5', 11.5, 121, 'no', $null),
    @('T6', 8.0, 30, 'no', 'lowcode-T6-past.png'),
    @('T7', 13.0, 60, 'no', 'lowcode-T7-adjacent.png'),
    @('DAST-abc', 11.5, 'abc', 'no', $null),
    @('DAST-minus5', 11.5, -5, 'no', $null),
    @('DAST-1.5', 11.5, 1.5, 'no', $null),
    @('DAST-xss', 11.5, '<img src=x onerror=alert(1)>', 'no', 'lowcode-xss-input.png'),
    @('DAST-start-text', '<b>x</b>', 60, 'no', $null)
  )
  foreach ($c in $cases) {
    if ($c[1] -is [string]) { $ck.Range('C4').Value2 = $c[1] } else { $ck.Range('C4').Value2 = [double]($c[1] / 24) }
    if ($c[2] -is [string]) { $ck.Range('C5').Value2 = [string]$c[2] } else { $ck.Range('C5').Value2 = [double]$c[2] }
    $ck.Range('C6').Value2 = [string]$c[3]
    $ck.Range('C7').Value2 = 9 / 24
    $xl.Calculate()
    $out.Add(('{0}: start={1} durationMinutes={2} roomBlocked={3} now={4} -> isAvailable={5} reasonCode={6} message="{7}"' -f
      $c[0], $ck.Range('C4').Text, $ck.Range('C5').Text, $ck.Range('C6').Text, $ck.Range('C7').Text,
      $ck.Range('C10').Text, $ck.Range('C11').Text, $ck.Range('C12').Text))
    if ($c[4]) { Snap $ck 'A1:C17' (Join-Path $Shots $c[4]) }
  }
  $out.Add("T8: bookings after T1-T7 and the hostile inputs: " + (Bookings $bk))
  Snap $bk 'A1:E5' (Join-Path $Shots 'lowcode-T8-bookings.png')
  # the configuration: the same sheet with formulas shown
  $ck.Range('C4').Value2 = 11.5 / 24; $ck.Range('C5').Value2 = 60; $ck.Range('C6').Value2 = 'no'; $xl.Calculate()
  $ck.Activate(); $xl.ActiveWindow.DisplayFormulas = $true
  Snap $ck 'A1:C17' (Join-Path $Shots 'lowcode-formulas.png')
  $xl.ActiveWindow.DisplayFormulas = $false
  $wb.Close($false)
} finally {
  $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl)
}
$hashAfter = (Get-FileHash $Book -Algorithm SHA256).Hash
$out.Add("workbook SHA-256 before: $hashBefore")
$out.Add("workbook SHA-256 after:  $hashAfter  (closed without saving)")
$out | Set-Content $Log -Encoding utf8
$out


