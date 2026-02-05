$projectRoot = $PSScriptRoot
if (-not $projectRoot) {
    $projectRoot = Get-Location
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "L&T Finance Microfrontend Dev Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Building Microfrontends..." -ForegroundColor Yellow
Write-Host ""

Write-Host "[1/3] Building Auth MFE..." -ForegroundColor Cyan
Set-Location "$projectRoot\apps\auth-mfe"
node ../../node_modules/vite/bin/vite.js build
if ($LASTEXITCODE -ne 0) { 
    Write-Host "Failed to build Auth MFE" -ForegroundColor Red
    exit 1 
}
Write-Host "Auth MFE built successfully" -ForegroundColor Green

Write-Host "[2/3] Building Dashboard MFE..." -ForegroundColor Cyan
Set-Location "$projectRoot\apps\dashboard-mfe"
node ../../node_modules/vite/bin/vite.js build
if ($LASTEXITCODE -ne 0) { 
    Write-Host "Failed to build Dashboard MFE" -ForegroundColor Red
    exit 1 
}
Write-Host "Dashboard MFE built successfully" -ForegroundColor Green

Write-Host "[3/3] Building Loans MFE..." -ForegroundColor Cyan
Set-Location "$projectRoot\apps\loans-mfe"
node ../../node_modules/vite/bin/vite.js build
if ($LASTEXITCODE -ne 0) { 
    Write-Host "Failed to build Loans MFE" -ForegroundColor Red
    exit 1 
}
Write-Host "Loans MFE built successfully" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Build complete! Starting servers..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Open http://localhost:3000 in your browser" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop all servers" -ForegroundColor Yellow
Write-Host ""

Set-Location $projectRoot

$concurrently = "$projectRoot\node_modules\concurrently\dist\bin\concurrently.js"
$args = @(
    "-n", "AUTH,DASH,LOANS,SHELL",
    "-c", "cyan,magenta,yellow,green",
    "npm run preview:auth",
    "npm run preview:dashboard", 
    "npm run preview:loans",
    "npm run dev:shell"
)
& node $concurrently $args
