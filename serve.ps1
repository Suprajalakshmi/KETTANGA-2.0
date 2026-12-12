# Tiny local web server so the browser allows the microphone (localhost counts as secure)
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add('http://localhost:8080/')
$l.Start()
Start-Process 'http://localhost:8080/'
Write-Host 'Kettanga is running at http://localhost:8080  (close this window to stop)'
while ($l.IsListening) {
  $c = $l.GetContext()
  $b = [IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'index.html'))
  $c.Response.ContentType = 'text/html; charset=utf-8'
  $c.Response.OutputStream.Write($b, 0, $b.Length)
  $c.Response.Close()
}
