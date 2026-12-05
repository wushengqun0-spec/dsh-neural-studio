# dsh-neural-studio · 神经串接（Neural Bridge）插件运行包

本目录为可直接安装到 **DeepSeek Harness**（`@deepseek-ai/dsh` `0.2.x` Cordis）的原生插件运行包，已包含打包好的 3D WebGL 前端资源（`web-dist/`）、客户端挂载模块（`client.js`）、零依赖后端引擎（`lib/engine.js`）与自动化安装脚本（`install.ps1` / `uninstall.ps1`）。

> 完整项目功能介绍、架构说明、三层全量记忆原理及源码二次开发指南，请查看仓库根目录的 [README.md](../README.md)。

## 快速安装与卸载（Windows PowerShell）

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
