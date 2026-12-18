import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
