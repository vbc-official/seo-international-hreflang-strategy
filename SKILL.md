---
name: seo-international-hreflang-strategy
description: >-
  Use when: Expanding an existing website into new countries or languages (for example, US, UK, Canada, Germany, Japan). Designs multi-language and multi-region URL architectures (ccTLD, subdomain, subfolder) and implements reciprocal, self-referencing hreflang annotations without cross-market cannibalization. Produces: International URL architecture recommendation and locale code table. | Kích hoạt khi cần: Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi - Thiết kế cấu trúc URL đa ngôn ngữ và đa khu vực (ccTLD, subdomain, subfolder) cùng thẻ hreflang đối ứng tự tham chiếu nhằm tránh ăn thịt từ khóa xuyên thị trường..
---

# Multi-Region SEO Architecture and Error-Free Hreflang Tags (Kiến trúc SEO đa quốc gia và triển khai thẻ Hreflang không lỗi)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-international-hreflang-strategy`
> **VI Summary:** Thiết kế cấu trúc URL đa ngôn ngữ và đa khu vực (ccTLD, subdomain, subfolder) cùng thẻ hreflang đối ứng tự tham chiếu nhằm tránh ăn thịt từ khóa xuyên thị trường.

## 1. When to Use / Khi nào kích hoạt
- Expanding an existing website into new countries or languages (for example, US, UK, Canada, Germany, Japan).
- Fixing Search Console international targeting errors such as 'No return tags' or wrong-language pages ranking in SERPs.
- Choosing between ccTLDs, subdomains, or subdirectories for global SEO governance.
- Auditing `x-default` fallback behavior and canonical-vs-hreflang conflicts.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Hreflang annotations must be 100% bidirectional (reciprocal): if Page A points to Page B, Page B must point back to Page A.
- Every page in a hreflang cluster must include a self-referencing hreflang tag AND a self-referencing canonical tag.
- Never point a hreflang tag to a redirected, noindexed, or non-canonical URL.
- Prefer subfolders (`/de/`, `/fr-ca/`) when domain authority is concentrated; use ccTLDs only when local legal/brand presence and budget justify separate authority.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Markets & Languages** | Exact list of language-region pairs using ISO 639-1 language and ISO 3166-1 Alpha-2 country codes (for example, `en-US`, `en-GB`, `fr-CA`). |
| **Current URL Structure** | Existing domain/subdomain/subfolder layout and CMS localization capabilities. |
| **Page Parity Matrix** | Mapping of which URLs have 1-to-1 localized equivalents versus market-specific pages. |
| **IP / Geo-Redirect Behavior** | Any existing automatic IP redirects or country-selector banners. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Code Standard: `language-REGION` (ISO 639-1 lowercase + ISO 3166-1 Alpha-2 uppercase, e.g., `en-GB`, `pt-BR`).
- Reciprocity Formula: For N localized versions of a URL, each version must list all N hreflang URLs (+ `x-default`).
- Canonical Isolation: Localized page `/fr/pricing` must have `rel="canonical"` pointing to `/fr/pricing`, never `/pricing`.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Using invalid country codes such as `en-UK` (invalid) instead of `en-GB` (valid).
- [!] Auto-redirecting US-hosted Googlebot away from `/uk/` or `/au/` pages based on IP address.
- [!] Setting `rel="canonical"` on `/en-gb/` pointing to `/en-us/` while also declaring hreflang between them.

### Verification Checklist
- [ ] International URL architecture recommendation and locale code table.
- [ ] Complete hreflang mapping specification (XML sitemap or `<head>` template) with `x-default`.
- [ ] Canonical and geo-redirect remediation checklist.
- [ ] 100% return-tag reciprocity validation report.
