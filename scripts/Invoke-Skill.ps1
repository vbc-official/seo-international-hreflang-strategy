<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-international-hreflang-strategy.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-international-hreflang-strategy'
)

$ErrorActionPreference = 'Stop'
$SkillId = '310'
$SkillSlug = 'seo-international-hreflang-strategy'
$RepoUrl = 'https://github.com/vbc-official/seo-international-hreflang-strategy.git'

$RequiredInputs = @(
    @{ Field = 'Target Markets & Languages'; Detail = 'Exact list of language-region pairs using ISO 639-1 language and ISO 3166-1 Alpha-2 country codes (for example, `en-US`, `en-GB`, `fr-CA`).' },
    @{ Field = 'Current URL Structure'; Detail = 'Existing domain/subdomain/subfolder layout and CMS localization capabilities.' },
    @{ Field = 'Page Parity Matrix'; Detail = 'Mapping of which URLs have 1-to-1 localized equivalents versus market-specific pages.' },
    @{ Field = 'IP / Geo-Redirect Behavior'; Detail = 'Any existing automatic IP redirects or country-selector banners.' }
)
$Checklist = @(
    'International URL architecture recommendation and locale code table.',
    'Complete hreflang mapping specification (XML sitemap or `<head>` template) with `x-default`.',
    'Canonical and geo-redirect remediation checklist.',
    '100% return-tag reciprocity validation report.'
)

$WorkflowSteps = @(
    @{ Step = 'Select Global URL Architecture'; Actions = @('Evaluate ccTLD vs. subdomain vs. subfolder based on domain authority, engineering overhead, and local trust requirements.', 'Define clean, consistent locale URL patterns and fallback `x-default` routing.') },
    @{ Step = 'Validate ISO Codes and Locale Mapping'; Actions = @('Audit all language (`en`, `es`, `de`) and region (`US`, `GB`, `MX`) codes for strict ISO compliance (never `en-UK` instead of `en-GB`).', 'Build a 1-to-1 URL equivalence matrix excluding untranslated or market-only pages from mismatched clusters.') },
    @{ Step = 'Choose Implementation Method and Generate Tags'; Actions = @('Select HTML `<link rel="alternate" hreflang="...">`, HTTP headers (for PDFs), or XML sitemap hreflang (preferred for large sites).', 'Generate complete clusters including self-reference, all localized peers, and `x-default`.') },
    @{ Step = 'Fix Canonical and Geo-Redirect Conflicts'; Actions = @('Ensure each localized page canonicalizes to itself, NOT back to the `en-US` master page.', 'Replace forced IP-based 302 redirects (which block Googlebot from crawling localized versions) with non-blocking country-switcher banners.') },
    @{ Step = 'Audit Reciprocity and Monitor Regional SERPs'; Actions = @('Crawl all locale sitemaps/headers to verify 100% return-tag reciprocity and 200-OK status on every target URL.', 'Monitor Search Console performance filtered by country to confirm the right locale URL ranks in each market.') }
)
$Rules = @(
    'Code Standard: `language-REGION` (ISO 639-1 lowercase + ISO 3166-1 Alpha-2 uppercase, e.g., `en-GB`, `pt-BR`).',
    'Reciprocity Formula: For N localized versions of a URL, each version must list all N hreflang URLs (+ `x-default`).',
    'Canonical Isolation: Localized page `/fr/pricing` must have `rel="canonical"` pointing to `/fr/pricing`, never `/pricing`.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Multi-Region SEO Architecture and Error-Free Hreflang Tags'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
