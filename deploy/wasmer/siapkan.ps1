# Menyusun folder unggahan dari commit terakhir, tanpa .env, .git, node_modules, atau paket pengembangan.
# Hasil: .wasmer-dist/ (tidak ikut Git). Jalankan dari mana saja.
$ErrorActionPreference = 'Stop'
$root = Resolve-Path "$PSScriptRoot/../.."
$out = Join-Path $root '.wasmer-dist'
Set-Location $root

function Test-Step($name) { if ($LASTEXITCODE -ne 0) { throw "Gagal: $name" } }

npm run build:laravel; Test-Step 'build frontend'

# app.yaml di folder unggahan menyimpan nama dan id aplikasi; jangan ditimpa.
$yaml = Join-Path $out 'app.yaml'
$lama = if (Test-Path $yaml) { Get-Content $yaml -Raw } else { $null }
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory $out | Out-Null

$zip = Join-Path $env:TEMP 'lms-wasmer.zip'
git archive --format=zip -o $zip HEAD; Test-Step 'git archive'
Expand-Archive $zip $out
Remove-Item $zip

Copy-Item laravel-public/build (Join-Path $out 'laravel-public') -Recurse
Copy-Item deploy/wasmer/wasmer.toml $out
if ($lama) { Set-Content $yaml $lama -NoNewline } else { Copy-Item deploy/wasmer/app.yaml $out }

Set-Location $out
composer install --no-dev --optimize-autoloader --no-interaction; Test-Step 'composer install'

Write-Host "Siap: $out"
