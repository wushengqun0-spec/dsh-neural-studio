# dsh-neural-studio · 神经串接（Neural Bridge）插件运行包

本目录为可直接安装到 **DeepSeek Harness**（`@deepseek-ai/dsh` `0.2.x` Cordis）的原生插件运行包，已包含打包好的 3D WebGL 前端资源（`web-dist/`）、客户端挂载模块（`client.js`）、零依赖后端引擎（`lib/engine.js`）、Windows PowerShell 安装脚本和跨平台 Node.js 安装器（`install.mjs`）。

> 完整项目功能介绍、架构说明、三层全量记忆原理及源码二次开发指南，请查看仓库根目录的 [README.md](../README.md)。

## 交给 AI Agent 安装（Windows / macOS / Linux，推荐）

将本运行包的路径或 ZIP 交给支持访问本地文件、执行命令的 AI Agent，并复制以下提示词：

安装会自动定位已有数据目录，无需迁移缓存或手动创建链接；自定义目录仅需额外指定路径。

```text
请根据我当前的操作系统（Windows、macOS 或 Linux），安装这个「神经串接 · Neural Bridge」插件运行包。
项目说明：https://github.com/wushengqun0-spec/dsh-neural-studio

请先阅读运行包中的 README.md 和 install.mjs，确认本机已安装兼容的 DeepSeek Harness 0.2.x，终端中的 node --version 不低于 22。
优先检查 DSH_HOME；Windows 再检查 %USERPROFILE%\.dsh、%LOCALAPPDATA%\DeepSeekHarness\dsh，macOS / Linux 再检查 ~/.dsh。确认实际数据目录及 profiles，找不到时向我询问，不要全盘扫描。
定位运行包中的 install.mjs，用实际绝对路径执行：
node "<插件运行包目录>/install.mjs"
默认数据目录由安装器自动定位；仅使用自定义目录时，追加 --dsh-root "<实际DSH数据目录>"。
无需 npm install 或重新构建前端。保留已有会话、凭据、自建笔记及安装器生成的备份。
安装器会自动完成插件注册，无需迁移缓存目录。安装后检查插件关键文件与 profile 注册状态，报告安装和备份位置，并提醒我完全退出后重新启动 DeepSeek Harness，在左侧栏打开「神经串接」验证界面。
```

## 手动安装与卸载（Windows PowerShell）

```powershell
# 自动探测 DeepSeek Harness 数据目录并安装
powershell -ExecutionPolicy Bypass -File ".\install.ps1"

# 或手动指定数据目录
powershell -ExecutionPolicy Bypass -File ".\install.ps1" -DshRoot "你的DSH数据目录"

# 卸载（自动清理 profile 注册与插件目录，保留自建笔记）
powershell -ExecutionPolicy Bypass -File "<DshRoot>\plugins\dsh-neural-studio\uninstall.ps1"
```

安装完成后，**请完全退出并重新启动 DeepSeek Harness**。

## macOS / Linux 安装与卸载（Node.js）

需先安装可在本机正常运行的兼容版 DeepSeek Harness，并确认终端中的 `node --version` 不低于 22。在当前运行包目录执行：

```bash
# 自动使用 DSH_HOME，未设置时使用 ~/.dsh
node ./install.mjs

# 数据目录在自定义位置时，改用实际绝对路径
node ./install.mjs --dsh-root "/实际的/DSH数据目录"
```

安装器会先检查运行包和 profiles，备份配置，将插件复制到数据目录的 `plugins/dsh-neural-studio`，并自动完成各 profile 的插件注册。更新时保留旧插件备份。完成后，完全退出并重新启动 DeepSeek Harness。Windows 也可使用此安装器。

卸载时执行：

```bash
node "${DSH_HOME:-$HOME/.dsh}/plugins/dsh-neural-studio/install.mjs" --uninstall

# 自定义目录：用实际绝对路径替换下面两处路径
node "/实际的/DSH数据目录/plugins/dsh-neural-studio/install.mjs" --dsh-root "/实际的/DSH数据目录" --uninstall
```

卸载会备份配置、移除插件注册，并将插件目录移为同级 `.dsh-neural-studio-uninstalled-*` 备份；自建笔记保留，重启宿主后生效。

## 运行插件自检测试

```powershell
npm run check
npm test
```
