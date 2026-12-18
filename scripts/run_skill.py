#!/usr/bin/env python3
"""Python runner and input validator for seo-international-hreflang-strategy."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
