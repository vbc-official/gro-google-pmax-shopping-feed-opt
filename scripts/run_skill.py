#!/usr/bin/env python3
"""Python runner and input validator for gro-google-pmax-shopping-feed-opt."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "329",
  "slug": "gro-google-pmax-shopping-feed-opt",
  "title": "Optimizing Google Shopping Feeds and Performance Max Asset Groups",
  "description": "Optimizes Google Merchant Center product feeds, custom labels, and Performance Max asset groups to drive profitable ecommerce revenue without cannibalizing brand search.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Merchant Center Feed Export",
      "detail": "Product ID, Title, Description, GTIN/MPN, Brand, Google Product Category, Price, Availability, and Diagnostics."
    },
    {
      "field": "SKU Unit Economics",
      "detail": "Gross margin %, return rate, and AOV by product or category."
    },
    {
      "field": "PMax Performance Breakdown",
      "detail": "Spend, conversions, and conversion value by asset group, listing group, and search term insights."
    },
    {
      "field": "Creative Assets Inventory",
      "detail": "Available product lifestyle images, short-form videos, headlines, and descriptions."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Resolve Merchant Center Feed Health",
      "actions": [
        "Fix all disapproved items, missing GTINs, price/availability mismatches, and image policy violations.",
        "Ensure feed refreshes at least daily via API or scheduled fetch to prevent out-of-stock clicks."
      ]
    },
    {
      "stepTitle": "Rewrite Titles and Attributes for Search Intent",
      "actions": [
        "Structure product titles using the high-intent formula: Brand + Product Type + Key Attribute (Material/Color/Size) + Model.",
        "Populate missing optional fields (color, size, gender, age_group, product_highlight, product_detail) to win richer placements."
      ]
    },
    {
      "stepTitle": "Implement Margin-Based Custom Labels",
      "actions": [
        "Tag SKUs with custom_label_0 through custom_label_4 for Margin Tier (High/Med/Low), Hero/Zombie status, and Seasonality.",
        "Split PMax or Standard Shopping campaigns so high-margin Hero SKUs get dedicated budget and appropriate tROAS."
      ]
    },
    {
      "stepTitle": "Structure Asset Groups and Audience Signals",
      "actions": [
        "Align each Asset Group to a coherent product theme with matching landing pages, headlines, and vertical/square videos.",
        "Upload first-party customer lists, high-intent custom search segments, and website converters as Audience Signals."
      ]
    },
    {
      "stepTitle": "Audit Placement and Brand Cannibalization",
      "actions": [
        "Apply Account-Level Brand Exclusions to PMax if you run dedicated Brand Search campaigns.",
        "Review PMax Insights for Search Categories and placement reports to exclude spammy mobile apps or low-quality inventory."
      ]
    }
  ],
  "rules": [
    "Break-Even ROAS = 1 / Gross Margin % (e.g., 40% margin = 2.5x break-even ROAS).",
    "Title Front-Loading: Place the highest-volume non-brand modifiers within the first 70 characters of the product title.",
    "Zombie SKU Rule: Isolate SKUs with 0 impressions or clicks over 30-60 days into a low-tROAS catch-all campaign to force discovery."
  ],
  "pitfalls": [
    "Letting PMax run without video assets, forcing Google to auto-generate low-converting slideshow videos.",
    "Using a single account-wide tROAS across products with 20% vs. 70% gross margins.",
    "Ignoring 'No-Cost' or 'Zombie' SKUs that never receive impressions inside a single bloated PMax campaign."
  ],
  "checklist": [
    "Merchant Center diagnostic cleanup log with zero critical disapprovals.",
    "Title optimization template and Custom Label taxonomy rules.",
    "Segmented PMax campaign and asset group architecture mapped to margin tiers.",
    "Brand exclusion and search-category audit report."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
