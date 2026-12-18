#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="329"
SKILL_SLUG="gro-google-pmax-shopping-feed-opt"
REPO_URL="https://github.com/vbc-official/gro-google-pmax-shopping-feed-opt.git"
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
  printf '  - %s: %s\n' "Merchant Center Feed Export" "Product ID, Title, Description, GTIN/MPN, Brand, Google Product Category, Price, Availability, and Diagnostics."
  printf '  - %s: %s\n' "SKU Unit Economics" "Gross margin %, return rate, and AOV by product or category."
  printf '  - %s: %s\n' "PMax Performance Breakdown" "Spend, conversions, and conversion value by asset group, listing group, and search term insights."
  printf '  - %s: %s\n' "Creative Assets Inventory" "Available product lifestyle images, short-form videos, headlines, and descriptions."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Merchant Center diagnostic cleanup log with zero critical disapprovals."
  printf '%s\n' "2. [ ] Title optimization template and Custom Label taxonomy rules."
  printf '%s\n' "3. [ ] Segmented PMax campaign and asset group architecture mapped to margin tiers."
  printf '%s\n' "4. [ ] Brand exclusion and search-category audit report."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Resolve Merchant Center Feed Health"
  printf '   - %s\n' "Fix all disapproved items, missing GTINs, price/availability mismatches, and image policy violations."
  printf '   - %s\n' "Ensure feed refreshes at least daily via API or scheduled fetch to prevent out-of-stock clicks."
  printf '%s\n' "2. Rewrite Titles and Attributes for Search Intent"
  printf '   - %s\n' "Structure product titles using the high-intent formula: Brand + Product Type + Key Attribute (Material/Color/Size) + Model."
  printf '   - %s\n' "Populate missing optional fields (color, size, gender, age_group, product_highlight, product_detail) to win richer placements."
  printf '%s\n' "3. Implement Margin-Based Custom Labels"
  printf '   - %s\n' "Tag SKUs with custom_label_0 through custom_label_4 for Margin Tier (High/Med/Low), Hero/Zombie status, and Seasonality."
  printf '   - %s\n' "Split PMax or Standard Shopping campaigns so high-margin Hero SKUs get dedicated budget and appropriate tROAS."
  printf '%s\n' "4. Structure Asset Groups and Audience Signals"
  printf '   - %s\n' "Align each Asset Group to a coherent product theme with matching landing pages, headlines, and vertical/square videos."
  printf '   - %s\n' "Upload first-party customer lists, high-intent custom search segments, and website converters as Audience Signals."
  printf '%s\n' "5. Audit Placement and Brand Cannibalization"
  printf '   - %s\n' "Apply Account-Level Brand Exclusions to PMax if you run dedicated Brand Search campaigns."
  printf '   - %s\n' "Review PMax Insights for Search Categories and placement reports to exclude spammy mobile apps or low-quality inventory."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Break-Even ROAS = 1 / Gross Margin % (e.g., 40% margin = 2.5x break-even ROAS)."
  printf '  * %s\n' "Title Front-Loading: Place the highest-volume non-brand modifiers within the first 70 characters of the product title."
  printf '  * %s\n' "Zombie SKU Rule: Isolate SKUs with 0 impressions or clicks over 30-60 days into a low-tROAS catch-all campaign to force discovery."
    ;;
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
