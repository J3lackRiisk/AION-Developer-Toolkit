param([string] $InstallRoot = (Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'Programs/MKI/AION-Community'))
$ErrorActionPreference = 'Stop'
$executable = Join-Path $PSScriptRoot 'Aion.exe'
if (-not (Test-Path -LiteralPath $executable -PathType Leaf)) {
    throw 'Run this script from the extracted Windows x64 release package.'
}
$version = (Get-Item -LiteralPath $executable).VersionInfo.ProductVersion -replace '\+.*$', ''
if ($version -notmatch '^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$') {
    throw 'The packaged application version is invalid.'
}
$installRoot = [IO.Path]::GetFullPath($InstallRoot)
$destination = Join-Path $installRoot $version
if (Test-Path -LiteralPath $destination) { throw "This version already exists at $destination." }
$null = New-Item -ItemType Directory -Force -Path $installRoot
$stage = Join-Path $installRoot ('.install-' + [guid]::NewGuid().ToString('N'))
Copy-Item -LiteralPath $PSScriptRoot -Destination $stage -Recurse
Move-Item -LiteralPath $stage -Destination $destination
Write-Output "Installed: $destination"
Write-Output "Run Aion.exe there and open http://127.0.0.1:17433/."
