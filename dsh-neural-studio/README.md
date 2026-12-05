# dsh-neural-studio · 神经串接（Neural Bridge）插件运行包

本目录为可直接安装到 **DeepSeek Harness**（`@deepseek-ai/dsh` `0.2.x` Cordis）的原生插件运行包，已包含打包好的 3D WebGL 前端资源（`web-dist/`）、客户端挂载模块（`client.js`）、零依赖后端引擎（`lib/engine.js`）与自动化安装脚本（`install.ps1` / `uninstall.ps1`）。

> 完整项目功能介绍、架构说明、三层全量记忆原理及源码二次开发指南，请查看仓库根目录的 [README.md](../README.md)。

## 交给 AI Agent 安装（Windows，推荐）

将本运行包的路径或 ZIP 交给支持访问本地文件、执行命令的 AI Agent，并复制以下提示词：

```text
请帮我安装这个「神经串接 · Neural Bridge」插件运行包。
项目说明：https://github.com/wushengqun0-spec/dsh-neural-studio

请先阅读运行包中的 README.md 和 install.ps1，确认本机已安装 DeepSeek Harness 0.2.x，宿主 Node.js 版本不低于 22。
优先从 DSH_HOME、%USERPROFILE%\.dsh、%LOCALAPPDATA%\DeepSeekHarness\dsh 确认实际数据目录及 profiles；找不到时向我询问，不要全盘扫描。
定位运行包中的 install.ps1，使用实际绝对路径执行：
powershell -ExecutionPolicy Bypass -File "<插件运行包目录>\install.ps1" -DshRoot "<实际DSH数据目录>"
无需 npm install 或重新构建前端。保留已有会话、凭据、自建笔记及脚本生成的 profile 备份。
安装后检查插件关键文件、profile 依赖注册与目录联接，报告安装和备份位置，并提醒我完全退出后重新启动 DeepSeek Harness，在左侧栏打开「神经串接」验证界面。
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

## 运行插件自检测试

```powershell
npm run check
npm test
```
