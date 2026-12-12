param(
  [ValidateSet("antigravity", "claude", "codex", "cursor", "project", "all")]
  [string]$Agent = "antigravity",

  [string]$Bundle = "all",

  [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"

$skillsSource = Join-Path $RepoRoot "skills"
$bundlesFile = Join-Path $RepoRoot "bundles.json"

if (-not (Test-Path $skillsSource)) {
  throw "Could not find skills directory at $skillsSource"
}

$selectedSkills = @()
if ($Bundle -eq "all") {
  $selectedSkills = Get-ChildItem $skillsSource -Directory | Select-Object -ExpandProperty Name
} else {
  $bundles = (Get-Content $bundlesFile -Raw | ConvertFrom-Json).bundles
  $bundleObj = $bundles.$Bundle
  if (-not $bundleObj) {
    $available = ($bundles.PSObject.Properties.Name) -join ", "
    throw "Unknown bundle '$Bundle'. Available: all, $available"
  }
  $selectedSkills = $bundleObj.skills
}

$targets = @{
  antigravity = Join-Path $HOME ".gemini\config\skills"
  claude      = Join-Path $HOME ".claude\skills"
  codex       = Join-Path $HOME ".codex\skills"
  cursor      = Join-Path $HOME ".cursor\skills"
  project     = Join-Path (Get-Location) ".agents\skills"
}

$destList = if ($Agent -eq "all") {
  @($targets.antigravity, $targets.claude, $targets.codex, $targets.cursor)
} else {
  @($targets[$Agent])
}

foreach ($dest in $destList) {
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  foreach ($skill in $selectedSkills) {
    $src = Join-Path $skillsSource $skill
    $dst = Join-Path $dest $skill
    if (Test-Path $src) {
      Copy-Item -Path $src -Destination $dst -Recurse -Force
    }
  }
  Write-Host "Installed $($selectedSkills.Count) skills to $dest" -ForegroundColor Green
}
