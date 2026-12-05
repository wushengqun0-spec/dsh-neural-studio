<#
  dsh-neural-studio 一键卸载脚本
  从 DeepSeek Harness profiles 与 plugins 中干净移除插件（保留用户自建笔记 data）。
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
$dshRootPath = (Resolve-Path -LiteralPath $DshRoot).Path
$pluginsDir = Join-Path $dshRootPath 'plugins'
$destDir = Join-Path $pluginsDir $pluginName
$profilesRoot = Join-Path $dshRootPath 'profiles'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

Write-Host "`n正在卸载 $pluginName ($dshRootPath)..." -ForegroundColor Yellow

if (Test-Path -LiteralPath $profilesRoot -PathType Container) {
    $profileDirs = @(Get-ChildItem -LiteralPath $profilesRoot -Directory | Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName 'package.json') -PathType Leaf })
    foreach ($profile in $profileDirs) {
        $pkgPath = Join-Path $profile.FullName 'package.json'
        $raw = [IO.File]::ReadAllText($pkgPath, [Text.Encoding]::UTF8)
        $pkg = $raw | ConvertFrom-Json
        if ($pkg.dependencies) {
            $pkg.dependencies.PSObject.Properties.Remove($pluginName)
        }
        if ($pkg.dsh -and $pkg.dsh.profile -and $null -ne $pkg.dsh.profile.bundles) {
            $pkg.dsh.profile.bundles = @($pkg.dsh.profile.bundles | Where-Object { $_ -ne $pluginName })
        }
        $jsonOut = ($pkg | ConvertTo-Json -Depth 100) + [Environment]::NewLine
        [IO.File]::WriteAllText($pkgPath, $jsonOut, $utf8NoBom)

        $entry = Join-Path $profile.FullName "node_modules\$pluginName"
        if (Test-Path -LiteralPath $entry) {
            $item = Get-Item -LiteralPath $entry -Force
            if ($item.LinkType -eq 'Junction' -or $item.LinkType -eq 'SymbolicLink') {
                [IO.Directory]::Delete($entry)
            } else {
                Remove-Item -LiteralPath $entry -Recurse -Force
            }
        }
        Write-Host "[OK] 已从 profile 移除: $($profile.Name)" -ForegroundColor Green
    }
}

if (Test-Path -LiteralPath $destDir) {
    Remove-Item -LiteralPath $destDir -Recurse -Force
    Write-Host "[OK] 已删除插件目录: $destDir" -ForegroundColor Green
}

Write-Host "`n卸载完成。重启 DeepSeek Harness 即可恢复原状（用户自建笔记保留在 $dshRootPath\neural-studio）。"
