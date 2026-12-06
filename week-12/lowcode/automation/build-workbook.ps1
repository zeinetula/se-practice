# Builds the Room A-101 workbook in Excel: two sheets, input cells with data validation,
# a Bookings table and formula cells. No VBA, no macros: the saved file is a plain .xlsx.
param([string]$Out = (Join-Path $PSScriptRoot "..\SmartCampus_A101.xlsx"))
$ErrorActionPreference = 'Stop'
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false
$xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Add()
  while ($wb.Worksheets.Count -lt 2) { [void]$wb.Worksheets.Add([Type]::Missing, $wb.Worksheets.Item($wb.Worksheets.Count)) }
  $ck = $wb.Worksheets.Item(1); $ck.Name = 'Checker'
  $bk = $wb.Worksheets.Item(2); $bk.Name = 'Bookings'

  # --- Bookings (fixed data, README 3.1) -------------------------------------------
  $bk.Range('A1:E1').Value2 = [object[]]@('id','start','end','room','overlapsRequest')
  $bk.Range('A2').Value2 = 'B1'; $bk.Range('B2').Value2 = 10/24; $bk.Range('C2').Value2 = 11/24; $bk.Range('D2').Value2 = 'Room A-101'
  $bk.Range('A3').Value2 = 'B2'; $bk.Range('B3').Value2 = 14/24; $bk.Range('C3').Value2 = 15/24; $bk.Range('D3').Value2 = 'Room A-101'
  $bk.Range('B2:C3').NumberFormatLocal = 'ЧЧ:ММ'
  # rule 5 per booking row: request.start < booking.end AND request.end > booking.start
  $bk.Range('E2').Formula = '=AND(ISNUMBER(Checker!$C$16),Checker!$C$15<ROUND(C2*1440,0),Checker!$C$16>ROUND(B2*1440,0))'
  $bk.Range('E3').Formula = '=AND(ISNUMBER(Checker!$C$16),Checker!$C$15<ROUND(C3*1440,0),Checker!$C$16>ROUND(B3*1440,0))'
  [void]$bk.ListObjects.Add(1, $bk.Range('A1:E3'), $null, 1)
  $bk.ListObjects.Item(1).Name = 'Bookings'
  $bk.Range('A5').Value2 = 'B1 and B2 are fixed data. The checker only reads them; no request is ever written here.'
  [void]$bk.Columns('A:E').AutoFit()

  # --- Checker ---------------------------------------------------------------------
  $ck.Range('A1').Value2 = 'Room A-101 availability check (fictional data)'
  $ck.Range('A1').Font.Bold = $true; $ck.Range('A1').Font.Size = 14
  $ck.Range('A3').Value2 = 'INPUTS'; $ck.Range('A3').Font.Bold = $true
  $labels = @(
    @('A4','start','time HH:MM, same day'),
    @('A5','durationMinutes','whole number of minutes'),
    @('A6','roomBlocked','yes / no'),
    @('A7','now','time HH:MM (09:00 in the tests)'))
  foreach ($l in $labels) { $ck.Range($l[0]).Value2 = $l[1]; $ck.Range($l[0]).Offset(0,1).Value2 = $l[2] }
  $ck.Range('C4').Value2 = 11.5/24; $ck.Range('C4').NumberFormatLocal = 'ЧЧ:ММ'
  $ck.Range('C5').Value2 = 60
  $ck.Range('C6').Value2 = 'no'
  $ck.Range('C7').Value2 = 9/24;   $ck.Range('C7').NumberFormatLocal = 'ЧЧ:ММ'
  $ck.Range('C4:C7').Interior.Color = 0xCCF2FF  # light yellow input cells (BGR)
  # data validation: roomBlocked is a dropdown; start and now must be a time of day
  $v = $ck.Range('C6').Validation; $v.Delete(); [void]$v.Add(3, 1, 1, 'yes,no')
  $v = $ck.Range('C4').Validation; $v.Delete(); [void]$v.Add(5, 1, 1, '0:00', '23:59')
  $v.ErrorMessage = 'Enter a time of day as HH:MM.'
  $v = $ck.Range('C7').Validation; $v.Delete(); [void]$v.Add(5, 1, 1, '0:00', '23:59')

  $ck.Range('A9').Value2 = 'OUTPUTS'; $ck.Range('A9').Font.Bold = $true
  $ck.Range('A10').Value2 = 'isAvailable'; $ck.Range('B10').Value2 = 'true / false'
  $ck.Range('A11').Value2 = 'reasonCode';  $ck.Range('B11').Value2 = 'one of the six codes, rules in order'
  $ck.Range('A12').Value2 = 'message';     $ck.Range('B12').Value2 = 'the sentence the student sees'

  $ck.Range('A14').Value2 = 'HELPERS (minutes after midnight)'; $ck.Range('A14').Font.Bold = $true
  $ck.Range('A15').Value2 = 'startMin'; $ck.Range('A16').Value2 = 'endMin'; $ck.Range('A17').Value2 = 'nowMin'
  $ck.Range('C15').Formula = '=IF(AND(ISNUMBER(C4),C4>=0,C4<1),ROUND(C4*1440,0),"")'
  $ck.Range('C16').Formula = '=IF(AND(ISNUMBER(C15),ISNUMBER(C5)),C15+C5,"")'
  $ck.Range('C17').Formula = '=IF(AND(ISNUMBER(C7),C7>=0,C7<1),ROUND(C7*1440,0),"")'

  # README 3.3, in this order: invalid_time, past_time, too_long, room_blocked, overlap, available
  $ck.Range('C11').Formula = '=IF(OR(NOT(ISNUMBER(C5)),NOT(ISNUMBER(C15)),NOT(ISNUMBER(C17))),"invalid_time",IF(OR(C5<>INT(C5),C5<=0,C16>1440),"invalid_time",IF(C15<=C17,"past_time",IF(C5>120,"too_long",IF(C6="yes","room_blocked",IF(COUNTIF(Bookings!E2:E3,TRUE)>0,"overlap","available"))))))'
  $ck.Range('C10').Formula = '=IF(C11="available","true","false")'
  $hm = { param($m) 'RIGHT("0"&INT(' + $m + '/60),2)&":"&RIGHT("0"&MOD(' + $m + ',60),2)' }
  $firstHit = 'MATCH(TRUE,Bookings!E2:E3,0)'
  $bS = 'ROUND(INDEX(Bookings!B2:B3,' + $firstHit + ')*1440,0)'
  $bE = 'ROUND(INDEX(Bookings!C2:C3,' + $firstHit + ')*1440,0)'
  $msg = '=IF(C11="invalid_time","Enter a start time as HH:MM and a whole duration from 1 to 120 minutes that ends by 24:00.",' +
         'IF(C11="past_time","Choose a start time later than now ("&' + (& $hm 'C17') + '&").",' +
         'IF(C11="too_long","A booking can last at most 120 minutes.",' +
         'IF(C11="room_blocked","Room A-101 is blocked.",' +
         'IF(C11="overlap","Overlaps the booking "&INDEX(Bookings!A2:A3,' + $firstHit + ')&" "&' + (& $hm $bS) + '&"-"&' + (& $hm $bE) + '&".",' +
         '"Room A-101 is available "&' + (& $hm 'C15') + '&"-"&' + (& $hm 'C16') + '&".")))))'
  $ck.Range('C12').Formula = $msg
  $ck.Range('C10:C12').Interior.Color = 0xE6F5E6
  $ck.Range('C10:C12').Font.Bold = $true
  $ck.Columns('A').ColumnWidth = 18; $ck.Columns('B').ColumnWidth = 34; $ck.Columns('C').ColumnWidth = 70
  $ck.Range('C4:C17').HorizontalAlignment = -4131  # left
  foreach ($pn in 'Author','Last Author') { $dp = [System.__ComObject].InvokeMember('Item','GetProperty',$null,$wb.BuiltinDocumentProperties,@($pn)); [void][System.__ComObject].InvokeMember('Value','SetProperty',$null,$dp,@('student')) }
  $ck.Activate()
  if (Test-Path $Out) { Remove-Item $Out }
  $wb.SaveAs($Out, 51)
  $wb.Close($false)
  "saved $Out"
} finally {
  $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl)
}





# After saving, Excel writes the folder path (with the Windows user name) and the Office account
# name into the file. They were removed from the committed copy (report section 8, Secrets):
# xl/workbook.xml x15ac:absPath and docProps/core.xml lastModifiedBy.

