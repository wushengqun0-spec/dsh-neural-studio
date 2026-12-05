<#
  dsh-neural-studio 一键安装脚本
  将神经串接插件安装到 DeepSeek Harness 的 plugins 与 profiles 目录。
#>
[CmdletBinding()]
param(
    [string]$DshRoot = $(
        if ($env:DSH_HOME -and (Test-Path -LiteralPath $env:DSH_HOME)) { $env:DSH_HOME }
        elseif (Test-Path -LiteralPath (Join-Path $env:USERPROFILE '.dsh')) { Join-Path $env:USERPROFILE '.dsh' }
        elseif ($env:LOCALAPPDATA -and (Test-Path -LiteralPath (Join-Path $env:LOCALAPPDATA 'DeepSeekHarness\dsh'))) { Join-Path $env:LOCALAPPDATA 'DeepSeekHarness\dsh' }
        elseif (Test-Path -LiteralPath 'D:\Programs\DeepseekHarnessData\dsh') { 'D:\Programs\DeepseekHarnessData\dsh' }
        else { Join-Path $env:USERPROFILE '.dsh' }
    )
)

$ErrorActionPreference = 'Stop'
$pluginName = 'dsh-neural-studio'
$srcDir = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$dshRootPath = (Resolve-Path -LiteralPath $DshRoot).Path
$pluginsDir = Join-Path $dshRootPath 'plugins'
$destDir = Join-Path $pluginsDir $pluginName
$profilesRoot = Join-Path $dshRootPath 'profiles'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

Write-Host "`n神经串接 ($pluginName) · 安装到 $dshRootPath" -ForegroundColor Cyan

# 1. 校验插件包完整性
foreach ($rel in @('package.json', 'index.js', 'client.js', 'cordis.patch.yml', 'lib\engine.js', 'skills\neural-studio\SKILL.md', 'web-dist\index.html')) {
    $p = Join-Path $srcDir $rel
    if (-not (Test-Path -LiteralPath $p -PathType Leaf)) {
        throw "插件包缺少必要文件: $p"
    }
}

if (-not (Test-Path -LiteralPath $profilesRoot -PathType Container)) {
    throw "未找到 DSH profiles 目录: $profilesRoot"
}
$profileDirs = @(Get-ChildItem -LiteralPath $profilesRoot -Directory | Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'package.json') -PathType Leaf })
if (-not $profileDirs.Count) {
    throw "未在 $profilesRoot 下找到包含 package.json 的 profile"
}

# 2. 复制插件文件到 <DshRoot>\plugins\dsh-neural-studio
$token = Get-Date -Format 'yyyyMMdd-HHmmss'
$stageDir = Join-Path $pluginsDir ".$pluginName-stage-$token"
$backupPluginDir = Join-Path $pluginsDir ".$pluginName-prev-$token"

New-Item -ItemType Directory -Path $pluginsDir -Force | Out-Null
New-Item -ItemType Directory -Path $stageDir -Force | Out-Null

try {
    foreach ($item in @('package.json', 'index.js', 'client.js', 'cordis.patch.yml', 'README.md', 'install.ps1', 'uninstall.ps1')) {
        $srcItem = Join-Path $srcDir $item
        if (Test-Path -LiteralPath $srcItem) {
            Copy-Item -LiteralPath $srcItem -Destination (Join-Path $stageDir $item) -Force
        }
    }
    foreach ($dir in @('lib', 'skills', 'web-dist')) {
        Copy-Item -LiteralPath (Join-Path $srcDir $dir) -Destination (Join-Path $stageDir $dir) -Recurse -Force
    }

    if (Test-Path -LiteralPath $destDir) {
        Move-Item -LiteralPath $destDir -Destination $backupPluginDir
    }
    Move-Item -LiteralPath $stageDir -Destination $destDir
    if (Test-Path -LiteralPath $backupPluginDir) {
        Remove-Item -LiteralPath $backupPluginDir -Recurse -Force
    }
} catch {
    if (Test-Path -LiteralPath $stageDir) { Remove-Item -LiteralPath $stageDir -Recurse -Force -ErrorAction SilentlyContinue }
    if (-not (Test-Path -LiteralPath $destDir) -and (Test-Path -LiteralPath $backupPluginDir)) {
        Move-Item -LiteralPath $backupPluginDir -Destination $destDir
    }
    throw
}

# 3. 为每个 profile 备份 package.json、创建 Junction 并注册依赖与 bundle
foreach ($profile in $profileDirs) {
    $pkgPath = Join-Path $profile.FullName 'package.json'
    $raw = [IO.File]::ReadAllText($pkgPath, [Text.Encoding]::UTF8)
    $bakPath = "$pkgPath.bak-neural-$token"
    [IO.File]::WriteAllText($bakPath, $raw, $utf8NoBom)

    $pkg = $raw | ConvertFrom-Json
    if (-not $pkg.dependencies) {
        $pkg | Add-Member -NotePropertyName dependencies -NotePropertyValue ([pscustomobject]@{}) -Force
    }
    $pkg.dependencies | Add-Member -NotePropertyName $pluginName -NotePropertyValue "file:../../plugins/$pluginName" -Force

    if ($pkg.dsh -and $pkg.dsh.profile -and $null -ne $pkg.dsh.profile.bundles) {
        $bundles = @($pkg.dsh.profile.bundles | Where-Object { $_ -ne $pluginName }) + @($pluginName)
        $pkg.dsh.profile.bundles = $bundles
    }

    $nm = Join-Path $profile.FullName 'node_modules'
    New-Item -ItemType Directory -Path $nm -Force | Out-Null
    $entry = Join-Path $nm $pluginName
    if (Test-Path -LiteralPath $entry) {
        $item = Get-Item -LiteralPath $entry -Force
        if ($item.LinkType -eq 'Junction' -or $item.LinkType -eq 'SymbolicLink') {
            [IO.Directory]::Delete($entry)
        } else {
            Remove-Item -LiteralPath $entry -Recurse -Force
        }
    }
    New-Item -ItemType Junction -Path $entry -Target $destDir | Out-Null

    $jsonOut = ($pkg | ConvertTo-Json -Depth 100) + [Environment]::NewLine
    [IO.File]::WriteAllText($pkgPath, $jsonOut, $utf8NoBom)
    Write-Host "[OK] 已注册 profile: $($profile.Name) (备份: $(Split-Path $bakPath -Leaf))" -ForegroundColor Green
}

Write-Host "`n[OK] 插件已就位: $destDir" -ForegroundColor Green
Write-Host "请完全退出并重启 DeepSeek Harness，随后可在左侧栏看到「神经串接」。"
Write-Host "如需回退或卸载，运行: & '$destDir\uninstall.ps1'"
