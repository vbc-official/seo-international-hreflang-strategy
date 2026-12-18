# Multi-Region SEO Architecture and Error-Free Hreflang Tags (Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-international-hreflang-strategy` | **License:** MIT

- **EN:** Designs multi-language and multi-region URL architectures (ccTLD, subdomain, subfolder) and implements reciprocal, self-referencing hreflang annotations without cross-market cannibalization.
- **VI:** **Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi** - Thiết kế cấu trúc URL đa ngôn ngữ và đa khu vực (ccTLD, subdomain, subfolder) cùng thẻ hreflang đối ứng tự tham chiếu nhằm tránh ăn thịt từ khóa xuyên thị trường.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Multi-Region SEO Architecture and Error-Free Hreflang Tags** (**Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Expanding an existing website into new countries or languages (for example, US, UK, Canada, Germany, Japan).
- Fixing Search Console international targeting errors such as 'No return tags' or wrong-language pages ranking in SERPs.
- Choosing between ccTLDs, subdomains, or subdirectories for global SEO governance.
- Auditing `x-default` fallback behavior and canonical-vs-hreflang conflicts.

**Sample Prompts (EN / VI):**
- *"Use `seo-international-hreflang-strategy` to execute Multi-Region SEO Architecture and Error-Free Hreflang Tags for my current project."*
- *"Áp dụng skill `seo-international-hreflang-strategy` (Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Multi-Region SEO Architecture and Error-Free Hreflang Tags."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Hreflang annotations must be 100% bidirectional (reciprocal): if Page A points to Page B, Page B must point back to Page A.
- Every page in a hreflang cluster must include a self-referencing hreflang tag AND a self-referencing canonical tag.
- Never point a hreflang tag to a redirected, noindexed, or non-canonical URL.
- Prefer subfolders (`/de/`, `/fr-ca/`) when domain authority is concentrated; use ccTLDs only when local legal/brand presence and budget justify separate authority.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Markets & Languages** | Exact list of language-region pairs using ISO 639-1 language and ISO 3166-1 Alpha-2 country codes (for example, `en-US`, `en-GB`, `fr-CA`). |
| **Current URL Structure** | Existing domain/subdomain/subfolder layout and CMS localization capabilities. |
| **Page Parity Matrix** | Mapping of which URLs have 1-to-1 localized equivalents versus market-specific pages. |
| **IP / Geo-Redirect Behavior** | Any existing automatic IP redirects or country-selector banners. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Markets & Languages": "<Exact list of language-region pairs using ISO 63>",
  "Current URL Structure": "<Existing domain/subdomain/subfolder layout and C>",
  "Page Parity Matrix": "<Mapping of which URLs have 1-to-1 localized equi>",
  "IP / Geo-Redirect Behavior": "<Any existing automatic IP redirects or country-s>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select Global URL Architecture
  - Evaluate ccTLD vs. subdomain vs. subfolder based on domain authority, engineering overhead, and local trust requirements.
  - Define clean, consistent locale URL patterns and fallback `x-default` routing.

### Step 2: Validate ISO Codes and Locale Mapping
  - Audit all language (`en`, `es`, `de`) and region (`US`, `GB`, `MX`) codes for strict ISO compliance (never `en-UK` instead of `en-GB`).
  - Build a 1-to-1 URL equivalence matrix excluding untranslated or market-only pages from mismatched clusters.

### Step 3: Choose Implementation Method and Generate Tags
  - Select HTML `<link rel="alternate" hreflang="...">`, HTTP headers (for PDFs), or XML sitemap hreflang (preferred for large sites).
  - Generate complete clusters including self-reference, all localized peers, and `x-default`.

### Step 4: Fix Canonical and Geo-Redirect Conflicts
  - Ensure each localized page canonicalizes to itself, NOT back to the `en-US` master page.
  - Replace forced IP-based 302 redirects (which block Googlebot from crawling localized versions) with non-blocking country-switcher banners.

### Step 5: Audit Reciprocity and Monitor Regional SERPs
  - Crawl all locale sitemaps/headers to verify 100% return-tag reciprocity and 200-OK status on every target URL.
  - Monitor Search Console performance filtered by country to confirm the right locale URL ranks in each market.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Code Standard: `language-REGION` (ISO 639-1 lowercase + ISO 3166-1 Alpha-2 uppercase, e.g., `en-GB`, `pt-BR`).
- Reciprocity Formula: For N localized versions of a URL, each version must list all N hreflang URLs (+ `x-default`).
- Canonical Isolation: Localized page `/fr/pricing` must have `rel="canonical"` pointing to `/fr/pricing`, never `/pricing`.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using invalid country codes such as `en-UK` (invalid) instead of `en-GB` (valid).
- [!] Auto-redirecting US-hosted Googlebot away from `/uk/` or `/au/` pages based on IP address.
- [!] Setting `rel="canonical"` on `/en-gb/` pointing to `/en-us/` while also declaring hreflang between them.

### Verification Checklist
- [ ] International URL architecture recommendation and locale code table.
- [ ] Complete hreflang mapping specification (XML sitemap or `<head>` template) with `x-default`.
- [ ] Canonical and geo-redirect remediation checklist.
- [ ] 100% return-tag reciprocity validation report.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-international-hreflang-strategy.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-international-hreflang-strategy` (Windows) or `~/.gemini/config/plugins/seo-international-hreflang-strategy` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-international-hreflang-strategy/` into `.agents/skills/seo-international-hreflang-strategy` or `.claude/skills/seo-international-hreflang-strategy`.

### Repository Layout / Cấu trúc tệp
```text
seo-international-hreflang-strategy/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-international-hreflang-strategy/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
