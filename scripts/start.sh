#!/bin/sh
set -eu
root="$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)"
command -v dotnet >/dev/null || { echo "Install the .NET 10 SDK first." >&2; exit 1; }
exec dotnet run --project "$root/src/Aion" --configuration Release
