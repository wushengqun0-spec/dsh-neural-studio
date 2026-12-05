# 神经串接 · Neural Bridge (`dsh-neural-studio`)

[![Platform](https://img.shields.io/badge/DeepSeek%20Harness-%3E%3D0.2.0--rc.1-blueviolet)](#安装与部署)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D22-green)](#安装与部署)
[![Engine](https://img.shields.io/badge/3D%20Engine-Three.js%20%2B%20WebGL-cyan)](#视觉与交互亮点)
[![Memory](https://img.shields.io/badge/Context-3--Layer%20Full%20Memory-orange)](#三层全量记忆架构)
[![License](https://img.shields.io/badge/License-MIT-blue)](./LICENSE)

**「神经串接 · Neural Bridge」** 是专为 **DeepSeek Harness（`@deepseek-ai/dsh` Cordis 架构）** 打造的原生 3D 跨会话神经串联与多链路协同工作台插件。

它把散落在各个工作区中的历史对话，转化为悬浮于深空星云中的 **8 颗发光粒子大脑**；你只需从任意一条对话按住接口向外拖出一条神经光线，连向另一个工作区大脑或指定会话，就能在不打断、不污染原会话记录的前提下，拉起跨工作区、多链路隔离、且保留完整早期记忆的全新融合对话。

---

## 实机界面展示

工作区总览：粒子大脑围绕中心核心排布，已串接的会话通过神经光线连接，底部可切换单条连线或全部融合。

![工作区总览与跨会话神经连线实机截图](./docs/screenshots/overview.png)

---

## 为什么做「神经串接」？（痛点对比）

在多项目并行开发中，方案设计在 **Project A**、报错排查在 **Project B**、接口规范在 **Project C**——传统 AI 客户端里想把它们串起来非常别扭。对比手动复制粘贴：

| 对比维度 | 传统手动复制粘贴 | 神经串接（Neural Bridge） |
| :--- | :--- | :--- |
| **操作方式** | 反复切工作区、选中文字、Ctrl+C/V | **一拖一线直连**：按住任意会话圆点直接连向目标大脑/会话 |
| **原对话隔离** | 容易在旧对话末尾追问把上下文聊乱 | **专属融合工作区 `Project_串接`**：自动新建独立会话，绝不篡改原记录 |
| **长对话记忆** | 自己手动截断重点，很容易漏掉早期设定 | **三层全量记忆**：48,000 字动态无损注入 + 首轮/目录/尾部 + AI 工具翻阅早期原话 |
| **多任务并行** | 多个话题挤在一起互相污染上下文 | **多组独立链路**：点「`链路 1`」「`链路 2`」「`连线 N`」或点击连线本体切换独立会话 |
| **老串接续聊** | 聊天记录找不回关联关系 | **历史续聊 + 恢复连线**：右上角 `历史 ▾` 直接续聊，一键恢复画布连线 |
| **工作区整理** | 工作区一多平铺一片，分不清谁是谁 | **二梯折叠树状收拢**：主视角 8 颗大脑，超出自动折叠进 `其他工作区`，拖线悬停自动展开 |
| **余额感知** | 需要切回主设置页查余额 | **顶栏实时余额显示**，边串接边看剩余额度 |
| **隐私安全** | 人工操作误贴敏感密钥 | **`ReadGuard` 严格只读白名单**：显式拦截 `.credentials`、`.env`、Cookies 与私钥 |

---

## 视觉与交互亮点

1. **Three.js + WebGL 3D 粒子大脑与星云宇宙**
   - **8 颗 3D 神经粒子大脑**围绕中心金色脉冲核心排布（当工作区超过 8 个时，第 8 个自动收纳为可展开的 `其他工作区`）。
   - **三股丝绸星云流 + 1,350 颗锐利前景星辰**：独立分层渲染景深星点与右侧流动星云带，支持**全局平滑视差跟随鼠标移动**。
   - **思考 / 生成共振动效**：DeepSeek 开始深度思考与流式输出时，对应连接大脑与神经光束自动提速脉冲。
2. **自然多谐波曲线 + 双股编织神经光线**
   - 采用确定性 11 点 Catmull-Rom 多谐波样条算法与左右双端固定接入点，多条连线自然弯折不僵硬、不挤在一起；光线与底部输入栏分层隔离，不穿模、不挡字。
3. **两级折叠树 + 拖线悬停自动展开 + Apple Dock 邻近放大**
   - 拖着线头靠近左侧 `其他工作区` 或二级浮窗子工作区时，**无需松手**会自动向下展开该工作区的具体会话；
   - 线头扫过哪条对话，那一条会像 iOS / macOS Dock 栏一样顺滑放大突出，视觉焦点清晰明确。

展开工作区后，可从具体会话接口拖线连接其他会话，并在底部切换各组独立链路。

![工作区展开、星云背景与多链路独立对话实机截图](./docs/screenshots/multi-chain.png)

---

## 核心功能特性

### 1. 多组独立链路 · 点哪组跟哪组聊
- 在画布上同时串起几组不同话题时（例如 A⇄B 聊后端架构，C⇄D 聊 UI 动效），系统会自动识别独立连通链路（`链路 1`、`链路 2`…）；即使交叉合并在同一张网内，也可通过顶栏单条 **`连线 1` / `连线 2` / `全部融合`** 随时切换或单独断开某条线。
- **任意变更即开启全新会话窗口**：每当你新连一组对话、增减会话或切换链路时，右侧与底部会自动切换到对应组合的独立新窗口，绝不把上一组聊过的无关历史带进新窗口。

### 2. 三层全量记忆架构（告别「只记得最后 4 轮」）
过去只传最后几轮的方案一旦遇到二三十轮的老对话，早期设定就会丢失。**神经串接**后端内建完整三层记忆管线：

<p align="center">
  <img src="./docs/images/three-layer-memory.svg" alt="三层全量记忆架构示意图" width="100%" />
</p>

- **中小对话**：从第 1 轮到最后一轮 **100% 全文直传**；
- **超长对话**：保留开篇第 1～2 轮设定 + 中段每一轮的逐轮索引目录 + 近期完整对话，同时在提示词中告知 DeepSeek 可随时调用 `neural_read_session_turns` 翻阅早期代码或细节原话。

### 3. 历史串接续聊 · 一键恢复连线 · 内置独立追问框
- 右侧聊天抽屉内置独立追问输入框；点击右上角 **`历史 ▾`** 查看以往所有融合会话并直接在抽屉里继续追问。
- 续聊历史会话时，系统与画布当前连线**完全隔离**，不会误把新连线混入老会话；同时提供 **`恢复连线`**（把老会话关联的连线重新画回画布）与 **`返回当前链路`** 按钮。

![右侧串接聊天抽屉与历史会话列表实机截图](./docs/screenshots/history-chat.png)

### 4. 零外部依赖原生挂载 + `ReadGuard` 安全隔离

<p align="center">
  <img src="./docs/images/readguard-architecture.svg" alt="原生 Cordis 零依赖架构与 ReadGuard 只读安全隔离图" width="100%" />
</p>

- 完全打包在 `dsh-neural-studio` 中随 DeepSeek Harness 宿主一同启动，无需额外部署或手动开端口。
- 扫描本地会话严格通过 `ReadGuard` 路径白名单与后缀黑名单校验，**仅允许只读安全范围**，坚决屏蔽 `.credentials*`、`.env*`、`.key`/`.pem`、`Cookies`、数据库与插件自目录；所有交互审计与新建笔记仅落盘在可控数据目录中。

---

## 目录结构

仓库同时包含**开箱即用的原生插件运行包**与**完整 3D 前端工程源码**：

```text
dsh-neural-studio/                  # 仓库根目录
├── README.md                       # 本说明文档
├── LICENSE                         # MIT 开源协议
├── .gitignore
├── docs/
│   ├── images/                     # 三层记忆与安全隔离架构原理图
│   └── screenshots/                # 总览、多链路与历史续聊实机截图
├── dsh-neural-studio/              # 【直接可用】DeepSeek Harness 原生 Cordis 插件包
│   ├── index.js                    # 宿主入口：挂载 /neural-studio 路由、5 个 AI 工具、Skill、斜杠命令
│   ├── client.js                   # 编译后的宿主客户端挂载脚本（含全套 Three.js / UI / CSS）
│   ├── cordis.patch.yml            # Cordis Bundle 声明
│   ├── package.json                # 插件元数据与依赖声明
│   ├── install.ps1                 # Windows 一键安装脚本（自动备份 profile 并注册插件）
│   ├── install.mjs                 # Windows / macOS / Linux 安装与卸载（Node.js）
│   ├── uninstall.ps1               # Windows 一键无痕卸载脚本（保留自建笔记）
│   ├── lib/
│   │   └── engine.js               # 零依赖 ESM 引擎：图谱聚合、ReadGuard 安全守卫、三层记忆构建器
│   ├── skills/
│   │   └── neural-studio/SKILL.md  # 原生 Skill 提示词
│   ├── web-dist/                   # 生产构建后的 WebGL 静态资源
│   └── test/
│       └── plugin.test.mjs         # 完整插件集成测试与三层记忆回归测试
└── neural-panel/                   # 【二次开发】完整前端 React + Three.js + TypeScript 源码
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── config.example.json         # 配置模板（不含个人敏感路径）
    ├── scripts/
    │   └── build-dsh-client.mjs    # 构建并打包 client.js 到 dsh-neural-studio
    ├── server/                     # 本地开发测试用独立 Sidecar 引擎
    ├── web/
    │   └── src/
    │       ├── NeuralBridgeApp.tsx # 主工作台、拖线物理、Apple Dock 动效、多链路状态机
    │       ├── scene/
    │       │   ├── NeuralScene.tsx         # 8 大脑布局、全局鼠标视差、粒子神经树
    │       │   └── backgroundNebula.ts     # 三股丝绸星云流与 1,350 颗前景星辰着色器
    │       ├── api.ts
    │       └── styles.css          # 磨砂玻璃界面与光束动效样式
    └── test/
        └── smoke.mjs               # Sidecar 与 ReadGuard 冒烟验收测试
```

---

## 环境要求

- **DeepSeek Harness**（`@deepseek-ai/dsh` `0.2.x`）
- **Node.js** `>= 22`；使用跨平台安装器时，终端中的 `node` 命令也需满足此版本要求。
- **系统**：Windows 10 / 11、macOS、Linux，均需先有可正常运行的兼容版 DeepSeek Harness。Windows PowerShell 安装方式要求 PowerShell 5.1+；macOS / Linux 使用下方 Node.js 安装方式。

---

## 安装与部署

### 方式一：交给 AI Agent 安装（推荐）

把下面这段话复制给支持访问本地文件、执行命令的 AI Agent，它就可以按步骤帮你下载和安装。也可以将下载好的插件 ZIP 一起交给它。

普通安装会自动定位已有的 Harness 数据目录，无需移动缓存或手动创建链接。只有使用自定义数据目录时，才需要额外指定路径。

```text
请根据我当前的操作系统（Windows、macOS 或 Linux），安装「神经串接 · Neural Bridge」DeepSeek Harness 插件。
仓库：https://github.com/wushengqun0-spec/dsh-neural-studio
当前源码包：https://github.com/wushengqun0-spec/dsh-neural-studio/archive/refs/heads/main.zip

1. 先阅读仓库安装说明，确认本机已安装兼容的 DeepSeek Harness 0.2.x，宿主 Node.js 版本不低于 22。
2. 使用我提供的插件包，或下载当前源码包并解压，定位内层 dsh-neural-studio 运行包目录。确认其中包含 package.json、index.js、client.js、lib、skills、web-dist 和 install.mjs；无需 npm install 或重新构建前端。旧包没有 install.mjs 时，改用当前源码包。
3. 优先检查 DSH_HOME：Windows 再检查 %USERPROFILE%\.dsh、%LOCALAPPDATA%\DeepSeekHarness\dsh；macOS / Linux 再检查 ~/.dsh。确认实际数据目录及 profiles，找不到时再向我询问路径，不要全盘扫描。
4. 阅读 install.mjs，在终端确认 node --version 不低于 22，然后执行：
   node "<插件运行包目录>/install.mjs"
   将运行包目录替换为实际绝对路径。默认数据目录由安装器定位；仅使用自定义目录时，追加 --dsh-root "<实际DSH数据目录>"。保留生成的 profile 和旧插件备份，以及已有会话、凭据和自建笔记。无需迁移缓存目录，插件注册由安装器自动完成。
5. 检查安装后的插件关键文件与 profile 注册状态，向我报告安装位置、备份位置和检查结果。完成后提醒我完全退出并重新启动 DeepSeek Harness，在左侧栏打开「神经串接」验证界面。
```

### 方式二：Windows 手动安装（PowerShell）

克隆或下载本仓库的 Release 压缩包后，在 PowerShell 中运行安装脚本：

```powershell
# 自动探测 DSH_HOME / %USERPROFILE%\.dsh / %LOCALAPPDATA%\DeepSeekHarness\dsh
powershell -ExecutionPolicy Bypass -File ".\dsh-neural-studio\install.ps1"
```

默认位置的用户直接使用上面的命令即可。只有将 DeepSeek Harness 数据目录设在自定义位置时，才需额外指定 `-DshRoot`：

```powershell
powershell -ExecutionPolicy Bypass -File ".\dsh-neural-studio\install.ps1" -DshRoot "你的DSH数据根目录"
```

> 安装脚本会自动：
> 1. 校验插件包关键文件完整性；
> 2. 复制插件到 `<DshRoot>\plugins\dsh-neural-studio`；
> 3. 为 `<DshRoot>\profiles\*` 下每个 profile **自动创建带时间戳的 `package.json.bak-neural-*` 备份**，随后自动注册 `dsh-neural-studio`。

安装完成后，**请完全退出并重新启动 DeepSeek Harness**，即可在左侧栏、会话顶栏与输入栏上方看到 **「神经串接」** 入口。

### 方式三：macOS / Linux 手动安装（Node.js）

在 macOS 的「终端」或 Linux 终端中操作。请先确认 `node --version` 为 22 或更高版本，并已运行过 DeepSeek Harness、生成了实际数据目录和 profile。

下载[当前仓库源码 ZIP](https://github.com/wushengqun0-spec/dsh-neural-studio/archive/refs/heads/main.zip)并解压，进入解压后的仓库根目录，也可以使用 Git：

```bash
git clone https://github.com/wushengqun0-spec/dsh-neural-studio.git
cd dsh-neural-studio

# 自动使用 DSH_HOME；未设置时使用 ~/.dsh
node ./dsh-neural-studio/install.mjs
```

如果数据目录在自定义位置，改为显式指定实际绝对路径：

```bash
node ./dsh-neural-studio/install.mjs --dsh-root "/实际的/DSH数据目录"
```

`install.mjs` 会校验运行包和 profiles、备份配置，将插件复制到 `<DshRoot>/plugins/dsh-neural-studio`，并自动完成各 profile 的插件注册。更新安装时会保留旧插件备份；已有会话与笔记保持不变。安装完成后，完全退出并重新启动 DeepSeek Harness，在左侧栏打开「神经串接」。

> macOS / Linux 请使用当前仓库源码包；早期 `v1.0.0` Release 附件尚未包含新增的 `install.mjs`。源码包已包含编译好的前端，无需自行构建。此安装器也支持 Windows。

### 卸载

**Windows（PowerShell 安装方式）**：

```powershell
powershell -ExecutionPolicy Bypass -File "<DshRoot>\plugins\dsh-neural-studio\uninstall.ps1"
```

卸载会移除各 profile 注册与插件本体，你在 `<DshRoot>\neural-studio` 下沉淀的自建笔记会安全保留，不会被误删。

**macOS / Linux（Node.js 安装方式）**：

```bash
# 适用于 DSH_HOME 或默认 ~/.dsh 数据目录
node "${DSH_HOME:-$HOME/.dsh}/plugins/dsh-neural-studio/install.mjs" --uninstall

# 自定义数据目录时，用实际绝对路径替换下面两处占位路径
node "/实际的/DSH数据目录/plugins/dsh-neural-studio/install.mjs" --dsh-root "/实际的/DSH数据目录" --uninstall
```

Node.js 卸载方式会备份 profile 配置、移除插件注册，并将插件目录移至同级的 `.dsh-neural-studio-uninstalled-*` 备份目录；`<DshRoot>/neural-studio` 中的自建笔记保留。完成后重启 DeepSeek Harness。Windows 使用 `install.mjs` 安装的用户也可运行同一命令，按 Windows 语法填写实际路径。

---

## 四步上手指南

1. **打开工作台**：在 DeepSeek Harness 左侧栏点击 **`神经串接`**，进入 3D 深空神经宇宙总览界面。
2. **拖线连接对话**：
   - 点击任意颗粒子大脑展开该工作区对话列表；
   - 按住某条对话右侧的小圆点，向任意**另一条对话**或**左侧其他工作区大脑**拖线；
   - 悬停到目标大脑（含二梯折叠的 `其他工作区`）时，浮窗会自动展开，移到目标对话上松手即可建立亮光神经连接。
3. **选择链路并开聊**：
   - 支持分别建立多条互不干扰的链路，点底部 **`链路 1` / `链路 2` / `连线 N` / `全部融合`** 或直接点击画布神经光线即可切换专属对话窗口；
   - 在底部或右侧输入框输入问题并发送，DeepSeek 会在 `Project_串接` 工作区为你创建独立融合会话并实时流式回应。
4. **随时翻看或续聊历史**：
   - 点右侧面板顶部 **`历史 ▾`** 可重新打开任意一条旧串接会话并直接继续追问，也可以点 **`恢复连线`** 把旧关联重新画回画布。

---

## AI 原生工具与斜杠命令

安装插件后，DeepSeek 智能体会自动获得以下 **5 个原生工具** 与 `/neural` 快捷命令：

### 内置 AI 工具列表

| 工具名称 | 核心用途 |
| :--- | :--- |
| `neural_graph_overview` | 读取知识图谱全局统计、五大模块分布、连接最密核心枢纽与高频概念 |
| `neural_search` | 按关键词与归属模块快速检索本地历史会话与笔记 |
| `neural_item_detail` | 获取单个会话或笔记节点的完整正文、结构指标与双向关联 |
| `neural_create_note` | 将复盘结论、方法沉淀或成稿直接保存为本地 Markdown 并实时刷新图谱 |
| `neural_read_session_turns` | **长对话历史按需回溯**：按轮次区间 `[startTurn..endTurn]` 或关键词 `query` 精确调取早/中段任意轮次完整原文 |

### 斜杠命令

- `/neural status` — 查看当前扫描到的工作区、会话数、图谱规模与构建耗时
- `/neural core` — 列出连接度数最高的核心主题节点与高频概念
- `/neural search <关键词>` — 检索相关历史会话与方法笔记
- `/neural reindex` — 手动触发本地会话索引全量重扫

---

## 开发者从源码重新构建

如果你希望修改 `neural-panel` 中的 Three.js 粒子、着色器、神经曲线或 React 交互并重新打包插件：

```powershell
# 1. 构建前端源码并生成 dsh-neural-studio/web-dist 与 dsh-neural-studio/client.js
cd neural-panel
npm install
npm run typecheck
npm run build:dsh
npm test

# 2. 运行插件语法检查、集成测试与安装器回归测试
cd ../dsh-neural-studio
npm run check
npm test
```

确认通过后，重新执行 `install.ps1` 部署并在 DeepSeek Harness 中重启或按 `Ctrl + R` 刷新前端即可生效。

---

## 常见问题（FAQ）

<details>
<summary><b>Q1：串联超长老对话（几十轮）时，早期内容会丢吗？</b></summary>

不会。后端采用**三层全量记忆架构**：总字数在 48,000 字动态预算内会 100% 从第 1 轮到最后一轮全文直传；超出预算的超长会话也会自动保留「开篇第 1～2 轮原文 + 中段逐轮目录 + 近期完整原文」，并允许 DeepSeek 自动调用 `neural_read_session_turns` 精确读取任意早期轮次原文。

</details>

<details>
<summary><b>Q2：工作区太多时界面会乱吗？</b></summary>

主画布最多展示最活跃的 8 颗大脑，其余工作区会自动收拢进第 8 颗「`其他工作区`」，支持两级折叠展开；当你把连线拖到它上面时会自动展开浮窗，无需提前切换页面就能跨工作区直连。

</details>

<details>
<summary><b>Q3：刷新客户端或重开软件后，连线与聊天记录还在吗？</b></summary>

在的。画布连线状态、多链路映射与新建的融合会话均已持久化保存，融合会话本体存放在 DeepSeek Harness 的 `Project_串接` 工作区内；你既可以在插件面板的 `历史 ▾` 中继续聊，也可以在 DeepSeek 主窗口查看完整对话。

</details>

<details>
<summary><b>Q4：插件会不会扫描我的账号密钥或敏感配置？</b></summary>

不会。`lib/engine.js` 内置严格的 `ReadGuard` 只读白名单访问守卫，显式拒绝 `.credentials*`、`.env*`、`*.key`、`*.pem`、`Cookies` 等任何敏感文件与敏感目录。

</details>

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 与二次定制。
