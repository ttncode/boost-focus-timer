#!/usr/bin/env bash
# Write one version into every file listed in .version-bump.json, or check they agree.
# Adapted from obra/superpowers scripts/bump-version.sh (MIT); adds TOML and a tag check.
#
# Usage:
#   bump-version.sh <version>          write <version> into every declared file
#   bump-version.sh --check [version]  exit 1 when files disagree, or differ from [version]
#
# .version-bump.json, in the current directory:
#   {"files": [{"path": "package.json", "field": "version"},
#              {"path": ".claude-plugin/marketplace.json", "field": "plugins.0.version"},
#              {"path": "src-tauri/Cargo.toml", "field": "package.version"},
#              {"path": "pyproject.toml", "field": "project.version"}]}
# JSON fields are dotted paths (numbers index arrays); TOML fields are <table>.<key>;
# .yaml/.yml fields are top-level keys and need mikefarah yq.
set -euo pipefail

readonly CONFIG=".version-bump.json"
# -b: a native jq.exe (windows-latest, Git Bash) otherwise writes CRLF, and every field
# name read back would end in \r.
readonly JQ=(jq -b)
readonly SEMVER='^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$'

main() {
  require jq
  [[ -f "$CONFIG" ]] || die "Config not found: $PWD/$CONFIG"

  case "${1:-}" in
    --check) check_versions "${2:-}" ;;
    ""|-h|--help) echo "Usage: bump-version.sh <version> | --check [version]" ;;
    -*) die "Unknown option: $1" ;;
    *) bump_versions "$1" ;;
  esac
}

bump_versions() {
  local version="${1#v}" path field old

  [[ "$version" =~ $SEMVER ]] || die "Not a SemVer version: $1"
  refuse_older_version "$version"

  while IFS=$'\t' read -r path field; do
    [[ -f "$path" ]] || die "Declared file not found: $path"
    old="$(read_field "$path" "$field")" || die "Field not found: $path ($field)"
    write_field "$path" "$field" "$version" || die "Could not write $path ($field)"
    printf '%-48s %s -> %s\n' "$path ($field)" "$old" "$version"
  done < <(declared_files)

  check_versions "$version"
}

# Installed copies only update to a higher version, so a lower one would strand them.
refuse_older_version() {
  local version="$1" latest highest

  latest="$(git tag --list 'v[0-9]*' --sort=-v:refname 2>/dev/null | head -n 1)"
  [[ -n "$latest" ]] || return 0
  highest="$(printf '%s\n%s\n' "${latest#v}" "$version" | sort -V | tail -n 1)"
  [[ "$highest" == "$version" ]] || die "$version is lower than the latest tag $latest"
}

check_versions() {
  local expected="${1#v}" path field found drift=0

  while IFS=$'\t' read -r path field; do
    if [[ ! -f "$path" ]]; then
      printf '%-48s %s\n' "$path ($field)" "not found" >&2
      drift=1
      continue
    fi
    found="$(read_field "$path" "$field")" || found="not found"
    [[ -z "$expected" ]] && expected="$found"
    if [[ "$found" == "$expected" ]]; then
      printf '%-48s %s\n' "$path ($field)" "$found"
    else
      printf '%-48s %s — expected %s\n' "$path ($field)" "$found" "$expected" >&2
      drift=1
    fi
  done < <(declared_files)

  (( drift == 0 )) || die "Versions disagree"
  echo "All declared files at $expected"
}

declared_files() {
  "${JQ[@]}" -r '.files[] | "\(.path)\t\(.field)"' "$CONFIG"
}

read_field() {
  case "$1" in
    *.json) "${JQ[@]}" -er "$(jq_path "$2")" "$1" ;;
    *.toml) toml_field read "$1" "$2" ;;
    *.yaml|*.yml) require yq && FIELD="$2" yq -er '.[strenv(FIELD)]' "$1" ;;
    *) die "Unsupported file type: $1" ;;
  esac
}

write_field() {
  local file="$1" field="$2" value="$3" tmp status=0

  if [[ "$file" == *.yaml || "$file" == *.yml ]]; then
    FIELD="$field" VALUE="$value" yq -i '.[strenv(FIELD)] = strenv(VALUE)' "$file"
    return
  fi

  tmp="$(mktemp)"
  case "$file" in
    *.json) "${JQ[@]}" --indent 2 --arg v "$value" "$(jq_path "$field") = \$v" "$file" > "$tmp" || status=$? ;;
    *.toml) toml_field write "$file" "$field" "$value" > "$tmp" || status=$? ;;
  esac
  (( status == 0 )) && cat "$tmp" > "$file"
  rm -f -- "$tmp"
  return "$status"
}

# "plugins.0.version" -> .plugins[0].version
jq_path() {
  sed -E 's/\.([0-9]+)/[\1]/g; s/^/./' <<< "$1"
}

# Reads or replaces `key = "value"` inside [table]; the first match wins, so
# dependency tables further down (`version = "2"` under [dependencies]) are never touched.
toml_field() {
  local mode="$1" file="$2" field="$3" value="${4:-}"
  local table="${field%.*}" key="${field##*.}"

  awk -v mode="$mode" -v table="[$table]" -v key="$key" -v value="$value" '
    { cr = sub(/\r$/, "") }
    /^[[:space:]]*\[/ { inside = ($1 == table) }
    inside && !done && $0 ~ "^[[:space:]]*" key "[[:space:]]*=[[:space:]]*\"" {
      if (mode == "read") { match($0, /"[^"]*"/); print substr($0, RSTART + 1, RLENGTH - 2); found = 1; exit }
      sub(/"[^"]*"/, "\"" value "\""); done = 1
    }
    mode == "write" { printf "%s%s\n", $0, (cr ? "\r" : "") }
    END { if (mode == "read" && !found) exit 1; if (mode == "write" && !done) exit 1 }
  ' "$file"
}

require() {
  command -v "$1" >/dev/null 2>&1 || die "$1 not found"
}

die() {
  echo "✗ $*" >&2
  exit 1
}

main "$@"
