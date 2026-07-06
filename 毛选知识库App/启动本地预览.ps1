$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$python = "C:\Users\13370\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"

if (-not (Test-Path $python)) {
  $python = "python"
}

Start-Process -WindowStyle Hidden -FilePath $python -ArgumentList "-m", "http.server", "8787", "--bind", "127.0.0.1" -WorkingDirectory $root
Start-Process "http://127.0.0.1:8787/%E6%AF%9B%E9%80%89%E7%9F%A5%E8%AF%86%E5%BA%93App/"

