<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-google-pmax-shopping-feed-opt.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-google-pmax-shopping-feed-opt'
)

$ErrorActionPreference = 'Stop'
$SkillId = '329'
$SkillSlug = 'gro-google-pmax-shopping-feed-opt'
$RepoUrl = 'https://github.com/vbc-official/gro-google-pmax-shopping-feed-opt.git'

$RequiredInputs = @(
    @{ Field = 'Merchant Center Feed Export'; Detail = 'Product ID, Title, Description, GTIN/MPN, Brand, Google Product Category, Price, Availability, and Diagnostics.' },
    @{ Field = 'SKU Unit Economics'; Detail = 'Gross margin %, return rate, and AOV by product or category.' },
    @{ Field = 'PMax Performance Breakdown'; Detail = 'Spend, conversions, and conversion value by asset group, listing group, and search term insights.' },
    @{ Field = 'Creative Assets Inventory'; Detail = 'Available product lifestyle images, short-form videos, headlines, and descriptions.' }
)
$Checklist = @(
    'Merchant Center diagnostic cleanup log with zero critical disapprovals.',
    'Title optimization template and Custom Label taxonomy rules.',
    'Segmented PMax campaign and asset group architecture mapped to margin tiers.',
    'Brand exclusion and search-category audit report.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Optimizing Google Shopping Feeds and Performance Max Asset Groups'
            Category = 'Growth, Paid Ads & CRO'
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
