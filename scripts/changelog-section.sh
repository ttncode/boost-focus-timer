#!/usr/bin/env bash
# Print the body of one version's section in a Keep a Changelog file.
# Usage: changelog-section.sh <version> [CHANGELOG.md]
# Exit 1 when the section is missing or empty, so a release never goes out without notes.
set -euo pipefail

version="${1:?Usage: changelog-section.sh <version> [CHANGELOG.md]}"
version="${version#v}"
file="${2:-CHANGELOG.md}"

[[ -f "$file" ]] || { echo "✗ Changelog not found: $file" >&2; exit 1; }

# A section ends at the next "## [" heading or at the link references at the bottom.
section="$(awk -v heading="## [$version]" '
  { sub(/\r$/, "") }
  index($0, heading) == 1 { inside = 1; next }
  inside && (/^## \[/ || /^\[[^]]+\]: /) { exit }
  inside { print }
' "$file" | sed -e '/./,$!d' | sed -e ':a' -e '/^\n*$/{$d;N;ba' -e '}')"

[[ -n "$section" ]] || { echo "✗ No changelog section for $version in $file" >&2; exit 1; }
printf '%s\n' "$section"
