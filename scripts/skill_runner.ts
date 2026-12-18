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
