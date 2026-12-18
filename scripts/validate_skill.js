#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
