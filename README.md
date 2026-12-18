# Optimizing Google Shopping Feeds and Performance Max Asset Groups (Tối ưu nguồn cấp Google Shopping và nhóm tài sản Performance Max)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-google-pmax-shopping-feed-opt` | **License:** MIT

- **EN:** Optimizes Google Merchant Center product feeds, custom labels, and Performance Max asset groups to drive profitable ecommerce revenue without cannibalizing brand search.
- **VI:** **Tối ưu nguồn cấp Google Shopping và nhóm tài sản Performance Max** - Tối ưu dữ liệu sản phẩm trên Google Merchant Center, nhãn tùy chỉnh và nhóm tài sản Performance Max nhằm tăng doanh thu thương mại điện tử có lãi mà không ăn vào tìm kiếm thương hiệu.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Optimizing Google Shopping Feeds and Performance Max Asset Groups** (**Tối ưu nguồn cấp Google Shopping và nhóm tài sản Performance Max**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Performance Max (PMax) campaigns spend heavily on low-margin SKUs or branded search queries.
- Merchant Center disapprovals, missing GTINs, or weak product titles limit Shopping impression share.
- Scaling an ecommerce catalog where profit margins and inventory levels vary widely across SKUs.

**Sample Prompts (EN / VI):**
- *"Use `gro-google-pmax-shopping-feed-opt` to execute Optimizing Google Shopping Feeds and Performance Max Asset Groups for my current project."*
- *"Áp dụng skill `gro-google-pmax-shopping-feed-opt` (Tối ưu nguồn cấp Google Shopping và nhóm tài sản Performance Max) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Optimizing Google Shopping Feeds and Performance Max Asset Groups."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Your product feed is your targeting engine in Shopping and PMax.
- Segment PMax campaigns by margin tier or product velocity using Custom Labels, not just category.
- Feed-only PMax vs. full-asset PMax should be tested explicitly based on creative quality.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Merchant Center Feed Export** | Product ID, Title, Description, GTIN/MPN, Brand, Google Product Category, Price, Availability, and Diagnostics. |
| **SKU Unit Economics** | Gross margin %, return rate, and AOV by product or category. |
| **PMax Performance Breakdown** | Spend, conversions, and conversion value by asset group, listing group, and search term insights. |
| **Creative Assets Inventory** | Available product lifestyle images, short-form videos, headlines, and descriptions. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Merchant Center Feed Export": "<Product ID, Title, Description, GTIN/MPN, Brand,>",
  "SKU Unit Economics": "<Gross margin %, return rate, and AOV by product >",
  "PMax Performance Breakdown": "<Spend, conversions, and conversion value by asse>",
  "Creative Assets Inventory": "<Available product lifestyle images, short-form v>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Resolve Merchant Center Feed Health
  - Fix all disapproved items, missing GTINs, price/availability mismatches, and image policy violations.
  - Ensure feed refreshes at least daily via API or scheduled fetch to prevent out-of-stock clicks.

### Step 2: Rewrite Titles and Attributes for Search Intent
  - Structure product titles using the high-intent formula: Brand + Product Type + Key Attribute (Material/Color/Size) + Model.
  - Populate missing optional fields (color, size, gender, age_group, product_highlight, product_detail) to win richer placements.

### Step 3: Implement Margin-Based Custom Labels
  - Tag SKUs with custom_label_0 through custom_label_4 for Margin Tier (High/Med/Low), Hero/Zombie status, and Seasonality.
  - Split PMax or Standard Shopping campaigns so high-margin Hero SKUs get dedicated budget and appropriate tROAS.

### Step 4: Structure Asset Groups and Audience Signals
  - Align each Asset Group to a coherent product theme with matching landing pages, headlines, and vertical/square videos.
  - Upload first-party customer lists, high-intent custom search segments, and website converters as Audience Signals.

### Step 5: Audit Placement and Brand Cannibalization
  - Apply Account-Level Brand Exclusions to PMax if you run dedicated Brand Search campaigns.
  - Review PMax Insights for Search Categories and placement reports to exclude spammy mobile apps or low-quality inventory.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Break-Even ROAS = 1 / Gross Margin % (e.g., 40% margin = 2.5x break-even ROAS).
- Title Front-Loading: Place the highest-volume non-brand modifiers within the first 70 characters of the product title.
- Zombie SKU Rule: Isolate SKUs with 0 impressions or clicks over 30-60 days into a low-tROAS catch-all campaign to force discovery.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Letting PMax run without video assets, forcing Google to auto-generate low-converting slideshow videos.
- [!] Using a single account-wide tROAS across products with 20% vs. 70% gross margins.
- [!] Ignoring 'No-Cost' or 'Zombie' SKUs that never receive impressions inside a single bloated PMax campaign.

### Verification Checklist
- [ ] Merchant Center diagnostic cleanup log with zero critical disapprovals.
- [ ] Title optimization template and Custom Label taxonomy rules.
- [ ] Segmented PMax campaign and asset group architecture mapped to margin tiers.
- [ ] Brand exclusion and search-category audit report.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-google-pmax-shopping-feed-opt.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-google-pmax-shopping-feed-opt` (Windows) or `~/.gemini/config/plugins/gro-google-pmax-shopping-feed-opt` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-google-pmax-shopping-feed-opt/` into `.agents/skills/gro-google-pmax-shopping-feed-opt` or `.claude/skills/gro-google-pmax-shopping-feed-opt`.

### Repository Layout / Cấu trúc tệp
```text
gro-google-pmax-shopping-feed-opt/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-google-pmax-shopping-feed-opt/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
