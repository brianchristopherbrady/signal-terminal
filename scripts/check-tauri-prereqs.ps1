$ErrorActionPreference = "Stop"

function Test-Command($Name) {
    $null -ne (Get-Command $Name -ErrorAction SilentlyContinue)
}

function Write-Result($Name, $Passed, $Detail, $InstallHint) {
    if ($Passed) {
        Write-Host "[ok]   $Name - $Detail" -ForegroundColor Green
    }
    else {
        Write-Host "[miss] $Name - $Detail" -ForegroundColor Yellow
        if ($InstallHint) {
            Write-Host "       $InstallHint" -ForegroundColor DarkYellow
        }
    }
}

function Get-CommandVersion($Command, $Arguments) {
    if (-not (Test-Command $Command)) {
        return $null
    }

    try {
        return (& $Command @Arguments 2>$null | Select-Object -First 1)
    }
    catch {
        return $null
    }
}

function Test-WebView2Runtime {
    $clientId = "{F1E7E0F4-1A14-4F39-BDAB-76F022A6F2B5}"
    $paths = @(
        "HKLM:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$clientId",
        "HKLM:\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\$clientId",
        "HKCU:\SOFTWARE\Microsoft\EdgeUpdate\Clients\$clientId"
    )

    foreach ($path in $paths) {
        if (Test-Path $path) {
            $props = Get-ItemProperty $path -ErrorAction SilentlyContinue
            if ($props.pv) {
                return $props.pv
            }
        }
    }

    return $null
}

function Test-VsBuildTools {
    $vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
    if (Test-Path $vswhere) {
        $install = & $vswhere -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath 2>$null
        if ($install) {
            return $install
        }
    }

    if (Test-Command "cl.exe") {
        return "cl.exe found on PATH"
    }

    return $null
}

$nodeVersion = Get-CommandVersion "node" @("--version")
Write-Result "Node.js" ([bool]$nodeVersion) ($nodeVersion ?? "not found") "winget install OpenJS.NodeJS.LTS"

$npmVersion = Get-CommandVersion "npm" @("--version")
Write-Result "npm" ([bool]$npmVersion) ($npmVersion ?? "not found") "Install Node.js LTS to get npm."

$rustVersion = Get-CommandVersion "rustc" @("--version")
Write-Result "Rust compiler" ([bool]$rustVersion) ($rustVersion ?? "not found") "winget install Rustlang.Rustup"

$cargoVersion = Get-CommandVersion "cargo" @("--version")
Write-Result "Cargo" ([bool]$cargoVersion) ($cargoVersion ?? "not found") "Install Rust through rustup."

$webViewVersion = Test-WebView2Runtime
Write-Result "WebView2 Runtime" ([bool]$webViewVersion) ($webViewVersion ?? "not found") "winget install Microsoft.EdgeWebView2Runtime"

$buildTools = Test-VsBuildTools
Write-Result "Visual Studio C++ Build Tools" ([bool]$buildTools) ($buildTools ?? "not found") "winget install Microsoft.VisualStudio.2022.BuildTools --override \"--wait --passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended\""

if ($nodeVersion -and $npmVersion -and $rustVersion -and $cargoVersion -and $webViewVersion -and $buildTools) {
    Write-Host "All Tauri prerequisites were detected." -ForegroundColor Green
    exit 0
}

Write-Host "One or more Tauri prerequisites are missing." -ForegroundColor Yellow
exit 1