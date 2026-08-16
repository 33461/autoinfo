$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$assetRoot = Join-Path $projectRoot 'android\app\src\main\assets'

Push-Location $projectRoot
try {
    npm run build
    New-Item -ItemType Directory -Force -Path $assetRoot | Out-Null
    Copy-Item -Path (Join-Path $projectRoot 'dist\*') -Destination $assetRoot -Recurse -Force
    Write-Host "Android assets synced to $assetRoot"
} finally {
    Pop-Location
}
