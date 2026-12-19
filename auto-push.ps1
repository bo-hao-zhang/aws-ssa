# Script automatico para hacer commit y push diario si hay cambios
$ErrorActionPreference = "Stop"

$repoPath = $PSScriptRoot
$logFile = Join-Path $env:LOCALAPPDATA "aws-ssa-autopush.log"
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

function Write-Log {
    param([string]$Message)
    Add-Content -Path $logFile -Value "[$timestamp] $Message"
}

try {
    Set-Location -Path $repoPath

    # Comprobar si hay cambios (modificados, nuevos o eliminados)
    $changes = git status --porcelain
    if ([string]::IsNullOrWhiteSpace($changes)) {
        Write-Log "Sin cambios para subir."
        exit 0
    }

    git add -A | Out-Null
    git commit -m "auto-backup: $timestamp" | Out-Null
    $pushOutput = git push origin main 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "Error en git push: $pushOutput"
    }

    Write-Log "Push realizado correctamente."
}
catch {
    Write-Log "ERROR: $_"
    exit 1
}
