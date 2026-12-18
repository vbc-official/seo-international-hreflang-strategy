#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="310"
SKILL_SLUG="seo-international-hreflang-strategy"
REPO_URL="https://github.com/vbc-official/seo-international-hreflang-strategy.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Markets & Languages" "Exact list of language-region pairs using ISO 639-1 language and ISO 3166-1 Alpha-2 country codes (for example, `en-US`, `en-GB`, `fr-CA`)."
  printf '  - %s: %s\n' "Current URL Structure" "Existing domain/subdomain/subfolder layout and CMS localization capabilities."
  printf '  - %s: %s\n' "Page Parity Matrix" "Mapping of which URLs have 1-to-1 localized equivalents versus market-specific pages."
  printf '  - %s: %s\n' "IP / Geo-Redirect Behavior" "Any existing automatic IP redirects or country-selector banners."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] International URL architecture recommendation and locale code table."
  printf '%s\n' "2. [ ] Complete hreflang mapping specification (XML sitemap or `<head>` template) with `x-default`."
  printf '%s\n' "3. [ ] Canonical and geo-redirect remediation checklist."
  printf '%s\n' "4. [ ] 100% return-tag reciprocity validation report."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
