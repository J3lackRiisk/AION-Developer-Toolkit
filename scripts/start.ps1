$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
if (-not (Get-Command dotnet -ErrorAction SilentlyContinue)) {
    throw 'Install the .NET 10 SDK before starting from source.'
}
dotnet run --project (Join-Path $root 'src/Aion') --configuration Release
exit $LASTEXITCODE
