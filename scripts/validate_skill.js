#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "310",
  "slug": "seo-international-hreflang-strategy",
  "title": "Multi-Region SEO Architecture and Error-Free Hreflang Tags",
  "description": "Designs multi-language and multi-region URL architectures (ccTLD, subdomain, subfolder) and implements reciprocal, self-referencing hreflang annotations without cross-market cannibalization.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Markets & Languages",
      "detail": "Exact list of language-region pairs using ISO 639-1 language and ISO 3166-1 Alpha-2 country codes (for example, `en-US`, `en-GB`, `fr-CA`)."
    },
    {
      "field": "Current URL Structure",
      "detail": "Existing domain/subdomain/subfolder layout and CMS localization capabilities."
    },
    {
      "field": "Page Parity Matrix",
      "detail": "Mapping of which URLs have 1-to-1 localized equivalents versus market-specific pages."
    },
    {
      "field": "IP / Geo-Redirect Behavior",
      "detail": "Any existing automatic IP redirects or country-selector banners."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select Global URL Architecture",
      "actions": [
        "Evaluate ccTLD vs. subdomain vs. subfolder based on domain authority, engineering overhead, and local trust requirements.",
        "Define clean, consistent locale URL patterns and fallback `x-default` routing."
      ]
    },
    {
      "stepTitle": "Validate ISO Codes and Locale Mapping",
      "actions": [
        "Audit all language (`en`, `es`, `de`) and region (`US`, `GB`, `MX`) codes for strict ISO compliance (never `en-UK` instead of `en-GB`).",
        "Build a 1-to-1 URL equivalence matrix excluding untranslated or market-only pages from mismatched clusters."
      ]
    },
    {
      "stepTitle": "Choose Implementation Method and Generate Tags",
      "actions": [
        "Select HTML `<link rel=\"alternate\" hreflang=\"...\">`, HTTP headers (for PDFs), or XML sitemap hreflang (preferred for large sites).",
        "Generate complete clusters including self-reference, all localized peers, and `x-default`."
      ]
    },
    {
      "stepTitle": "Fix Canonical and Geo-Redirect Conflicts",
      "actions": [
        "Ensure each localized page canonicalizes to itself, NOT back to the `en-US` master page.",
        "Replace forced IP-based 302 redirects (which block Googlebot from crawling localized versions) with non-blocking country-switcher banners."
      ]
    },
    {
      "stepTitle": "Audit Reciprocity and Monitor Regional SERPs",
      "actions": [
        "Crawl all locale sitemaps/headers to verify 100% return-tag reciprocity and 200-OK status on every target URL.",
        "Monitor Search Console performance filtered by country to confirm the right locale URL ranks in each market."
      ]
    }
  ],
  "rules": [
    "Code Standard: `language-REGION` (ISO 639-1 lowercase + ISO 3166-1 Alpha-2 uppercase, e.g., `en-GB`, `pt-BR`).",
    "Reciprocity Formula: For N localized versions of a URL, each version must list all N hreflang URLs (+ `x-default`).",
    "Canonical Isolation: Localized page `/fr/pricing` must have `rel=\"canonical\"` pointing to `/fr/pricing`, never `/pricing`."
  ],
  "pitfalls": [
    "Using invalid country codes such as `en-UK` (invalid) instead of `en-GB` (valid).",
    "Auto-redirecting US-hosted Googlebot away from `/uk/` or `/au/` pages based on IP address.",
    "Setting `rel=\"canonical\"` on `/en-gb/` pointing to `/en-us/` while also declaring hreflang between them."
  ],
  "checklist": [
    "International URL architecture recommendation and locale code table.",
    "Complete hreflang mapping specification (XML sitemap or `<head>` template) with `x-default`.",
    "Canonical and geo-redirect remediation checklist.",
    "100% return-tag reciprocity validation report."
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
