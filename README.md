# Python 知识星图

> 一张可旋转、缩放、点击的 Python 知识地图。  
> 用「星系」组织知识，用「轨道」表达关联，让学习路径可见。

**版本**：ATLAS v3.1 · 2026-12  
**形态**：单文件 HTML 产物 / Vite + TypeScript 源码 / 纯前端 Canvas 2D  
**规模**：117 个知识点 · 206 条关联 · 12 条学习路线 · 12 个知识簇 · 11 类来源 · 31 个库节点  
**在线体验**：<https://player0225.github.io/python-knowledge-star-map/>  
**GitHub**：<https://github.com/player0225/python-knowledge-star-map>  
**Gitee**：<https://gitee.com/player-0225/python-knowledge-star-map>  
**豆包在线版**：<https://fcndnorlgd0r.doubao.link/app/app_17kk55hcc91>  
**本地文件**：`dist/index.html`（构建产物）或 `docs/index.html`（Pages 产物）

---

## 摘要

「Python 知识星图」把 Python 学习内容从线性目录改造成一张可探索的知识地图。每个星点是一个知识点，颜色代表所属知识簇，连线代表前置、延伸或并列关系；点击星点可以查看定义、代码示例、易错点和视频讲解。

项目在核心知识星系之外，单独建立了「Python 库星系」，把 NumPy、Pandas、FastAPI、Django 等常用库放进一条独立轨道。两个星系在星图、球面、分层三种视图下保持各自的形状；库与核心知识之间的关联线默认隐藏，只有选中节点时才出现，避免大量长线破坏可读性。

源码使用 Vite + TypeScript 组织，构建后输出一个自包含 HTML 文件，运行时不需要框架、构建工具或后端；同时支持本地知识库上传、搜索、学习路线、学习清单导出、URL 深链分享和键盘操作。

### v3.1 更新

- 核心知识从 86 个扩充到 117 个，新增「类型系统」「工具链与质量」两个簇，并补充 19 个库节点。
- 新增 28 个核心知识点，覆盖 Python 3.12+ 类型参数、3.11 异常组/TaskGroup、3.15 默认 UTF-8 等新语义。
- 新增学习进度、已掌握标记、下一站推荐、随机漫游、悬停速览、簇自动聚焦和 12 站路线进度。
- 桌面端侧栏改为双列簇网格，库星系独立占整行；主视图限制库标签数量，进入库星系后展开全部。
- 交互层继续使用 Canvas 2D 帧预算、`prefers-reduced-motion` 降级和 Pointer Events，保持移动端无横向溢出。

---

## 目录

- [1. 项目简介](#1-项目简介)
- [2. 功能特性](#2-功能特性)
- [3. 内容体系](#3-内容体系)
- [4. 技术架构](#4-技术架构)
- [5. 快速开始](#5-快速开始)
- [6. 使用说明](#6-使用说明)
- [7. 本地知识库](#7-本地知识库)
- [8. 自定义与扩展](#8-自定义与扩展)
- [9. 部署](#9-部署)
- [10. 项目结构](#10-项目结构)
- [11. 兼容性与性能](#11-兼容性与性能)
- [12. 已知限制](#12-已知限制)
- [13. 常见问题](#13-常见问题)
- [14. 设计说明](#14-设计说明)
- [15. 版本与版权](#15-版本与版权)

---

## 1. 项目简介

Python 知识星图是一个面向 Python 学习者的**知识可视化单页应用**。它适合三类场景：

- **自学导航**：不想从第一页读到最后一页，而是先看清知识结构，再选择路径。
- **课堂演示**：用星系图讲“变量、类型、函数、对象、并发”之间的关系。
- **知识产品原型**：展示纯前端知识图谱、本地知识库和现代 Web 交互的实现方式。

项目当前以 Python 3.15.3 为内容基准，重点覆盖语言基础、数据结构、函数与迭代、面向对象、异常与资源、标准库、进阶机制、并发与性能、工程实践，以及第三方库生态。

---

## 2. 功能特性

### 2.1 双星系结构

- **核心知识星系**：86 个知识点，按 11 个核心知识簇分布；叠加 31 个库节点后总计 117 个知识点。
- **Python 库星系**：31 个常用库，作为独立卫星星系存在。
- **独立形状**：星图、球面、分层三种模式下，主星系与库星系各自保持独立布局，不会混成一个整体。
- **按需连线**：库星系与核心星系之间的关联线默认不绘制；只有当前选中节点是关联端点时，才绘制并提亮相关连线。

### 2.2 三种视图

| 视图 | 视觉形态 | 适合场景 |
| --- | --- | --- |
| 星图 `galaxy` | 三维投影的星云分布，簇与簇之间保持轨道感 | 总览、寻找知识簇 |
| 球面 `sphere` | 知识点分布在球体表面，可旋转观察 | 展示整体结构、课堂演示 |
| 分层 `layers` | 按层级/簇展开为多层轨道 | 观察难度层次与学习顺序 |

快捷键 `1`、`2`、`3` 可直接切换；顶部工具栏也有对应按钮。

### 2.3 探索与交互

- 拖拽旋转，带惯性；滚轮或双指缩放。
- 点击星点打开详情面板，展示名称、所属簇、难度、关联数、说明、代码示例、易错点、来源、视频入口和学习操作。
- 双击星点将其设为视图中心。
- 桌面端悬停星点显示速览卡；移动端不显示，避免遮挡。
- 搜索框支持输入关键词、上下键选择、回车定位；`/` 或 `Ctrl/Cmd+K` 直接聚焦。
- 知识簇筛选：点击左侧簇名称进入该簇并自动聚焦质心，再次点击取消。
- 学习进度：详情内可标记「已掌握」，左侧进度环、路线每站进度和导出清单同步更新。
- 下一站：详情底部按关联顺序推荐下一个未掌握节点；随机漫游优先选择未掌握节点。
- 视图开关：自转、流光、标签可独立开关。
- 品牌 Logo 点击回到总览；`G` 也可回到总览。
- 全屏按钮进入沉浸视图；`Esc` 关闭详情、搜索或侧栏。

### 2.4 学习路线

内置 12 站路线：

1. 语法底座
2. 数据组织
3. 函数与迭代
4. 对象与类型
5. 可靠性与工具箱
6. 进阶机制
7. 并发与性能
8. 工程化
9. 工具链与质量
10. 数据与 AI
11. Web、API 与数据库
12. CLI 与工程库

路线弹窗把每站的知识点做成可点击的 chips，点击后直接定位到星图中的对应星点；每站显示完成数和进度条，并提供「开始/继续这条线」按钮。快捷键 `R` 打开路线。

### 2.5 全部知识点与导出

- 「全部知识点」按知识簇列出所有节点，支持点击定位。
- 「导出学习清单」会生成一份 Markdown 文件，包含知识点、难度、关联数、视频链接、来源、说明、代码、易错点和「已掌握」状态。
- 如果导入过本地知识库，导出内容也会包含「本地知识库」章节。

### 2.6 视频讲解

- 每个知识簇有默认片单，个别节点有更贴题的覆盖视频。
- 详情面板展示视频卡，点击后在新窗口打开 B 站视频。
- 视频采用外链播放，不在页面内嵌入；B 站 iframe 在部分环境下会黑屏，外链更稳定。
- 视频版权归原作者，页面不缓存视频文件。

### 2.7 本地知识库

- 支持 Markdown、TXT、JSON，多文件上传或直接粘贴文本。
- 文件只在当前浏览器解析与保存，不上传服务器。
- 自动切分章节/段落，提取代码块和易错点，并接入现有星系。
- 导入内容形成「我的知识库」知识簇（琥珀色），可与原知识点建立最多 4 条桥接关联。
- 数据保存在 `localStorage`，刷新后仍在；清空浏览器站点数据会丢失。

---

## 3. 内容体系

### 3.1 知识簇分布

| 知识簇 | 英文 | 节点数 | 说明 |
| --- | --- | ---: | --- |
| 语法基础 | SYNTAX | 10 | 名字、类型与流程控制 |
| 数据结构 | DATA STRUCTURES | 10 | 组织与访问数据的容器 |
| 函数与迭代 | FUNCTIONS | 9 | 把逻辑封装成可复用单元 |
| 面向对象 | OBJECT MODEL | 8 | 用类型描述状态与行为 |
| 异常与资源 | ERRORS & I/O | 6 | 让失败可控，让资源释放 |
| 标准库 | STDLIB | 11 | 电池内置的日常工具箱 |
| 进阶机制 | INTERNALS | 7 | 解释器与对象模型的深处 |
| 并发与性能 | CONCURRENCY | 8 | 同时做事，并把事做快 |
| 工程实践 | ENGINEERING | 6 | 从脚本走向可交付项目 |
| 类型系统 | TYPE SYSTEM | 6 | 协议、泛型、注解与重载 |
| 工具链与质量 | TOOLING & QUALITY | 5 | 依赖、检查、CI 与安全 |
| Python 库星系 | LIBRARY GALAXY | 31 | 数据、Web、AI、工程与可视化生态 |

合计 117 个节点。导入本地资料后，会动态增加「我的知识库」簇。

### 3.2 难度分布

| 等级 | 标签 | 数量 |
| --- | --- | ---: |
| 1 | 入门 | 22 |
| 2 | 进阶 | 69 |
| 3 | 深入 | 26 |

### 3.3 库星系节点

`numpy`、`pandas`、`polars`、`pyarrow`、`scipy`、`matplotlib`、`seaborn`、`plotly`、`sklearn`、`torch`、`transformers`、`requests`、`httpx`、`aiohttp`、`fastapi`、`starlette`、`flask`、`django`、`jinja2`、`sqlalchemy`、`alembic`、`redis`、`pydantic`、`rich`、`click`、`typer`、`poetry`、`black`、`mypy`、`hypothesis`、`beautifulsoup`（显示名 Beautiful Soup）。

### 3.4 资料来源

内置 11 类来源，详情面板和侧栏可跳转：

- Python 3.15 官方文档
- PEP 8 · Style Guide
- PEP 484 · Type Hints
- Fluent Python, 2nd ed.
- Python Cookbook, 3rd ed.
- CPython Internals
- PyPI · Python Package Index
- Python Packaging User Guide
- Astral · Ruff / uv
- NumPy / SciPy Docs
- PyTorch Docs

### 3.5 内容基准

内容以 Python 3.15 为基准，包含 t-string（3.14 引入）、`frozendict`、lazy import、推导式解包、默认 UTF-8、profiling / Tachyon，以及 free-threaded 构建稳定 ABI 等变化。具体边界以 Python 官方文档为准。

---

## 4. 技术架构

### 4.1 技术栈

- **HTML5**：语义化区块与 `<dialog>` 弹窗；Vite 入口模板。
- **CSS**：独立 `src/styles.css`，使用 CSS 变量、Grid/Flex、容器查询、`color-mix()`、`@starting-style`、`transition-behavior: allow-discrete`、`text-wrap: pretty` 等现代能力。
- **JavaScript / TypeScript**：原生 ES2022+；Vite 负责模块打包，最终通过 `vite-plugin-singlefile` 内联为一个 HTML。
- **Canvas 2D**：负责星图、连线、标签、光晕和动画；交互帧 60fps，环境动画 24–30fps，后台标签页暂停。
- **字体**：Manrope（拉丁/数字）、Noto Sans SC（中文）、JetBrains Mono（等宽）；只请求 400/500/600 三个字重。
- **存储**：`localStorage`，键名 `python-atlas-kb-v1`。
- **深链**：`#n=<node>&v=<mode>&c=<cluster>` 可还原选中节点、视图和知识簇。

### 4.2 渲染与交互

- 数据层：`CLUSTERS`、`NODES`、`EDGES`、`PATHS`、`SOURCES`、视频映射表；v3.1 新增内容集中在 `src/atlas-extra.ts`，避免主数据文件继续膨胀。
- 布局层：根据当前模式生成三维坐标，再投影到二维 Canvas；主星系与卫星星系分别计算中心和缩放；库星系节点超过 18 个时自动变为三臂。
- 渲染层：星点、光晕、轨道线、关联线、标签分层绘制；使用 `requestAnimationFrame` 驱动动画；已掌握节点带薄荷色弧线。
- 交互层：Pointer Events 处理拖拽、双指缩放、点击命中；滚轮缩放；选中任意知识簇时镜头自动聚焦质心；桌面悬停显示速览卡。
- 学习层：详情标记「已掌握」写入 `python-atlas-progress-v1`；侧栏环形进度、路线每站进度、推荐下一站与随机漫游共享同一状态。
- 响应式：`ResizeObserver` 监听画布容器，按设备像素比缩放 Canvas；移动端默认隐藏库标签，避免与核心标签重叠。
- 状态：当前模式、选中节点、筛选簇、缩放目标、自转/流光/标签开关、搜索状态、学习进度。

### 4.3 数据模型

```js
// 知识簇
{ id: 'syntax', name: '语法基础', en: 'SYNTAX', color: '#7dd3fc', hint: '名字、类型与流程控制' }

// 知识点
{
  id: 'var',
  name: '变量与对象',
  en: 'Variables & Objects',
  c: 'syntax',
  level: 1,
  src: 'doc',
  desc: '变量不是装值的盒子，而是贴在对象上的名字……',
  code: 'a = [1, 2]',
  warn: '可选：易错点'
}

// 关联边：[起点, 终点, 类型]
['types', 'var', 'pre']
```

边类型：

- `pre`：前置/依赖
- `next`：延伸/后续
- `rel`：并列/相关

### 4.4 现代 CSS 与无障碍

- 容器查询：标题字号使用容器单位，随主内容宽度变化。
- `color-mix()`：在主题色基础上生成半透明、高亮和边框色。
- `@starting-style` + `allow-discrete`：详情面板、弹窗、Toast 的现代入场/退场。
- `text-wrap: pretty`：减少中文标题和段落的孤行。
- `prefers-reduced-motion`：用户偏好减少动态时，关闭自转和流光。
- `prefers-reduced-transparency` / `prefers-contrast`：适配透明度和对比度偏好。
- 无障碍：skip-link、`aria-current`、`aria-pressed`、`aria-expanded`、`aria-controls`、`aria-labelledby`、搜索 combobox/listbox 语义、Canvas `tabindex` 与键盘操作。

---

## 5. 快速开始

### 5.1 安装与开发

需要 Node.js 20.19+（推荐 22+）：

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:5173/app.html`。开发模式支持热更新；源码位于 `src/`。

### 5.2 构建单文件

```bash
npm run build
```

构建会执行 TypeScript 检查、Vite 打包，并输出多个发布位置：

- `dist/index.html`：完整单文件产物，可直接双击打开。
- `docs/index.html`：GitHub Pages 备用产物副本。
- `index.html` / `Python知识星图.html`：根目录可直接打开、也用于 GitHub Pages 的同步副本。

构建后的页面不依赖 Node、数据库或后端接口；上传知识库仍保存在浏览器本地。

### 5.3 浏览器验收

```bash
npm run check:v31          # 117 节点、进度、路线、随机漫游、簇聚焦
npm run check:visual       # 桌面/移动端截图与字号
npm run check:interaction  # 深链、分享、筛选
npm run check:perf         # Canvas 帧预算
npm run check:online       # 线上 GitHub Pages 端到端
```

### 5.4 本地 HTTP 服务

构建后可在 `dist` 目录执行：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000/
```

### 5.4 在线访问

```text
https://player0225.github.io/python-knowledge-star-map/
```

GitHub Pages 为主站；Gitee 为源码镜像。豆包在线版仍保留：

```text
https://fcndnorlgd0r.doubao.link/app/app_17kk55hcc91
```

豆包预览器可能在右下角注入「分享 / 豆包 AI 生成」浮层，详见[已知限制](#12-已知限制)。

---

## 6. 使用说明

### 6.1 鼠标与触控

| 操作 | 效果 |
| --- | --- |
| 拖拽画布 | 旋转星图，松手带惯性 |
| 滚轮 / 双指捏合 | 缩放 |
| 单击星点 | 打开详情面板 |
| 双击星点 | 将星点设为视图中心 |
| 点击左侧知识簇 | 筛选该簇；再次点击取消 |
| 点击顶部视图按钮 | 切换星图/球面/分层 |
| 点击「自转 / 流光 / 标签」 | 开关对应效果 |
| 点击「学习路线」 | 打开 12 站路线 |
| 点击「全部知识点」 | 打开全量索引 |
| 点击「导出学习清单」 | 下载 Markdown |

### 6.2 键盘快捷键

| 按键 | 功能 |
| --- | --- |
| `1` | 星图模式 |
| `2` | 球面模式 |
| `3` | 分层模式 |
| `0` | 重置缩放 |
| `R` | 打开学习路线 |
| `G` | 回到总览（清除选中与筛选） |
| `/` | 聚焦搜索框 |
| `Esc` | 关闭搜索/详情/侧栏 |
| `←` `→` | 水平旋转 |
| `↑` `↓` | 垂直旋转 |
| `+` / `-` | 放大 / 缩小 |

搜索框内使用 `↑` `↓` 选择结果，`Enter` 定位，`Esc` 关闭。

### 6.3 分享与深链

详情面板顶部的分享按钮会生成带状态的链接：

```text
#n=str&v=sphere&c=text
```

- `n`：知识点 id，例如 `str`
- `v`：视图，`galaxy` / `sphere` / `layers`
- `c`：知识簇 id，例如 `syntax`、`libs`

桌面端优先复制链接并提示；移动端支持系统分享面板时直接调起分享。打开链接会自动恢复节点、视图和筛选。

### 6.4 详情面板

详情面板包含：

- 知识点名称、英文名、所属知识簇、难度标签
- 关联数量、来源
- 说明文字
- Python 代码示例（如有）
- 易错点（如有）
- 视频讲解卡（如有）
- 相关知识点 chips，可直接跳转

---

## 7. 本地知识库

### 7.1 支持格式

| 格式 | 扩展名 | 解析方式 |
| --- | --- | --- |
| Markdown | `.md` / `.markdown` | 按 `#` 到 `####` 标题切分章节 |
| 纯文本 | `.txt` | 按段落聚合为约 300–500 字的片段 |
| JSON | `.json` | 读取 `nodes` / `edges` 结构化数据 |

限制：单文件不超过 **2 MB**，每份资料最多 **60 个知识点**；支持一次选择多个文件，也可以直接粘贴文本。

### 7.2 Markdown 示例

````markdown
# 我的 Python 笔记

## 迭代器协议

迭代器需要实现 `__iter__` 和 `__next__`……

```python
it = iter([1, 2, 3])
next(it)
```

> 注意：迭代器耗尽后不会自动重置。

## 生成器

生成器用 `yield` 逐步产出值……
````

解析规则：

- 标题会成为知识点名称；没有标题的长文本会按段落自动切片。
- 围栏代码块会提取为代码示例。
- 包含「注意 / 易错点 / 警告 / warning / pitfall」的行会提取为易错点。
- 同一文件内默认按顺序建立 `next` 关联。
- 导入后会自动挑选最多 4 个节点，与原星系中的知识点建立桥接关联。

### 7.3 JSON 示例

```json
{
  "title": "我的 Python 笔记",
  "nodes": [
    {
      "id": "iterator",
      "name": "迭代器协议",
      "en": "Iterator Protocol",
      "desc": "迭代器需要实现 __iter__ 和 __next__。",
      "level": 2,
      "code": "it = iter([1, 2, 3])\nnext(it)",
      "warn": "迭代器耗尽后不会自动重置。"
    },
    {
      "name": "生成器",
      "desc": "生成器用 yield 逐步产出值。",
      "level": 2
    }
  ],
  "edges": [
    ["iterator", "生成器", "next"]
  ]
}
```

`edges` 的端点可以是节点 `id`、节点名称或数组下标；类型支持 `pre`、`next`、`rel`，也兼容「前置 / 延伸 / 依赖」等中文写法。

### 7.4 存储与隐私

- 解析和保存全部在浏览器本地完成，不上传服务器。
- 数据保存在 `localStorage` 的 `python-atlas-kb-v1` 键下。
- 同一浏览器、同一设备可见；换设备或清除站点数据后不会保留。
- 「清空全部」会删除所有已导入资料，请谨慎操作。

---

## 8. 自定义与扩展

数据和逻辑都在 `src/legacy.ts`，v3.1 的扩展内容在 `src/atlas-extra.ts`，样式在 `src/styles.css`；修改后运行 `npm run build` 重新生成单文件。主要修改以下常量：

| 常量 | 位置 | 用途 |
| --- | --- | --- |
| `CLUSTERS` | `src/legacy.ts` | 知识簇名称、颜色、英文名、提示 |
| `NODES` | `src/legacy.ts` | 知识点内容 |
| `EDGES` | `src/legacy.ts` | 知识点关联 |
| `PATHS` | `src/legacy.ts` | 12 站学习路线 |
| `SOURCES` | `src/legacy.ts` | 资料来源 |
| `VIDEO_META` | `src/legacy.ts` | 视频标题与时长 |
| `VIDEO_GUIDES` | `src/legacy.ts` | 每个知识簇的默认片单 |
| `VIDEO_NODE` | `src/legacy.ts` | 单个知识点的覆盖视频 |
| `EXTRA_*` | `src/atlas-extra.ts` | v3.1 新增簇、节点、关联、路线与视频 |

### 8.1 新增知识点

1. 在 `NODES` 中增加一个对象，保证 `id` 唯一。
2. 设置 `c` 为已有知识簇的 `id`。
3. 设置 `level` 为 `1`、`2` 或 `3`。
4. 在 `EDGES` 中添加至少一条关联，避免成为孤立星点。
5. 可选：在 `VIDEO_NODE` 中绑定视频。

### 8.2 新增知识簇

在 `CLUSTERS` 中增加 `{ id, name, en, color, hint }`，然后在 `NODES` 中使用该 `id`。侧栏数量会自动统计。若扩展内容较多，优先写进 `src/atlas-extra.ts` 的 `EXTRA_CLUSTERS / EXTRA_NODES / EXTRA_EDGES`，由主文件合并。

### 8.3 修改主题

在 `:root` 中调整 CSS 变量：

```css
:root {
  --bg: #0c101a;
  --surface: #111623;
  --ink: #ecedf5;
  --muted: #a1aabd;
  --accent: #c5bef4;
  --canvas: #090e1b;
}
```

字体通过 `<link>` 引入；离线时会回退到系统中文字体。

---

## 9. 部署

### 9.1 静态托管

将 `docs/index.html`、`dist/index.html` 或根目录 `Python知识星图.html` 上传到任意静态托管服务即可：

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- 自有 Nginx / Apache

不需要 Node 运行时、数据库或后端接口。若托管平台有缓存，更新后可通过文件名加版本号或查询参数刷新。

### 9.2 GitHub Pages

当前主站部署在 GitHub Pages：

```text
https://player0225.github.io/python-knowledge-star-map/
```

发布源为 `main` 分支根目录，`index.html` 由 `npm run build` 生成；`.nojekyll` 用于关闭 Jekyll 处理。也可以把 Pages 发布目录切换到 `/docs`，内容相同。

`.github/workflows/deploy.yml` 在源文件变化时执行 `npm ci && npm run build`，并把新的 `index.html`、`Python知识星图.html` 与 `docs/` 自动提交回 `main`；构建与发布均可在 GitHub Actions 中追踪。

### 9.3 Gitee

Gitee 镜像仓库：

```text
https://gitee.com/player-0225/python-knowledge-star-map
```

Gitee Pages 服务已下线，因此 Gitee 只作为源码镜像；源码浏览、克隆和 Issue 不受影响。

### 9.4 豆包托管

当前在线版本部署在豆包应用托管：

```text
https://fcndnorlgd0r.doubao.link/app/app_17kk55hcc91
```

注意：豆包预览器会在页面右下角注入「分享 / 豆包 AI 生成」浮层。它是跨域 iframe，不属于本项目 DOM，网页代码无法移除；本地打开或自建静态托管不会出现。

---

## 10. 项目结构

```text
Python知识星图/
├─ app.html                # Vite 开发入口模板
├─ index.html              # 构建后的单文件（GitHub Pages 入口）
├─ Python知识星图.html     # 构建后的单文件（兼容入口）
├─ src/
│  ├─ main.ts              # 入口：样式 + 应用
│  ├─ legacy.ts            # 布局、Canvas、交互、UI
│  ├─ atlas-extra.ts       # v3.1 新增知识簇、节点、关联与路线
│  └─ styles.css           # 全部样式与 v3.1 可读性/交互层
├─ scripts/
│  ├─ split-legacy.mjs     # 从 v2.1 单文件拆出源码（一次性）
│  ├─ copy-pages.mjs       # 复制 dist/app.html 到多个发布位置
│  ├─ visual-check.mjs     # 桌面/移动端截图与字号验收
│  ├─ interaction-check.mjs# 深链、分享、筛选验收
│  ├─ v31-check.mjs        # 学习进度、路线、随机漫游、簇聚焦验收
│  ├─ perf-check.mjs       # 帧预算验收
│  └─ online-check.mjs     # 线上 GitHub Pages 桌面/移动端验收
├─ dist/index.html         # 构建后的单文件
├─ docs/index.html         # GitHub Pages 备用产物
├─ archive/
│  └─ Python知识星图-v2.1.html  # 重构前基线
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
└─ README.md
```

运行时不会生成额外文件；上传的知识库保存在浏览器 `localStorage` 中。

---

## 11. 兼容性与性能

### 11.1 浏览器

推荐使用较新的 Chrome、Edge、Safari 或 Firefox。

- 核心星图依赖 Canvas 2D、Pointer Events、`requestAnimationFrame`，现代浏览器均支持。
- 容器查询、`color-mix()`、`@starting-style` 等新 CSS 在旧浏览器中可能降级，但不影响星图主体。
- 不支持 IE。

### 11.2 性能

- 117 个节点、206 条边属于轻量级 Canvas 场景。
- Canvas 按设备像素比缩放，避免高分屏模糊；低端设备（≤4 核或 ≤4GB 内存）DPR 上限为 1.5。
- 帧预算：拖拽/缩放/聚焦时 60fps；自转、流光和选中呼吸动画 24–30fps；后台标签页与 `prefers-reduced-motion` 下暂停绘制。
- `ResizeObserver` 响应容器尺寸变化。
- 自转和流光可关闭；系统开启「减少动态效果」时会自动关闭。
- 本地知识库有单文件 2 MB、每份 60 个节点的上限，避免一次性导入过多内容。

### 11.3 无障碍

- 提供「跳到星图」skip-link。
- 按钮、筛选器、搜索框、弹窗均有 ARIA 状态。
- Canvas 可通过键盘聚焦，方向键旋转、加减号缩放。
- 详情、弹窗、Toast 有明确的显示/隐藏状态。
- 支持 `prefers-reduced-motion`、`prefers-contrast` 等系统偏好。

---

## 12. 已知限制

1. **平台水印**：豆包托管版右下角会出现「分享 / 豆包 AI 生成」白色浮层，由平台跨域 iframe 注入，页面 CSS/JS 无法删除。需要干净界面时，请使用本地 HTML 或自建静态托管。
2. **纯前端、无后端**：没有账号、云同步、多人协作和服务端检索；知识库只存在当前浏览器。
3. **内容为静态整理**：知识点、关联和路线需要手动维护在 HTML 中，不包含自动抓取或 LLM 生成。
4. **视频为外链**：B 站视频在新窗口播放，不内嵌；视频可用性和版权由原平台/作者决定。
5. **跨断点缩放**：页面在加载时计算窄屏布局；如果从桌面宽度直接拖到窄屏，个别卫星布局可能需要刷新页面后才会完全重排。
6. **本地存储限制**：浏览器隐私模式、清除站点数据或更换设备都会导致导入内容丢失。

---

## 13. 常见问题

**Q：右下角白色方块是什么？**  
A：是豆包预览器的分享水印 iframe，不是本项目的网页元素。它位于 `comment.doubao.link` 跨域框架内，网页无法通过 CSS 隐藏。使用本地 HTML 或独立静态托管即可避免。

**Q：上传的资料会上传到服务器吗？**  
A：不会。文件在浏览器内解析，保存在 `localStorage`，不会发起上传请求。

**Q：刷新后上传的内容还在吗？**  
A：同一浏览器、同一设备下会保留；清除站点数据、使用隐私模式或换设备后会丢失。

**Q：为什么视频在新窗口打开？**  
A：B 站 iframe 在部分本地/内嵌环境下会黑屏，外链播放更稳定；页面不缓存视频文件。

**Q：导入后在哪里看到新知识点？**  
A：左侧会出现「我的知识库」簇，也可以在「全部知识点」或搜索中查找。导入节点使用琥珀色标识。

**Q：如何恢复初始状态？**  
A：在知识库弹窗点击「清空全部」，或清除浏览器中该站点的 `localStorage`。

**Q：字体没有加载怎么办？**  
A：字体通过 CDN 加载，离线时会回退到系统字体；星图功能不受影响。

**Q：双击没有反应？**  
A：双击需要落在星点上；空白区域双击不会聚焦。

---

## 14. 设计说明

视觉上采用「深空 + 星云 + 轨道」的隐喻：

- 深色背景降低长时间阅读的视觉压力。
- 每个知识簇有独立颜色，星点、标签、筛选器保持一致。
- 星点大小表达关联数量，连线亮度表达与当前选中节点的距离。
- 库星系作为卫星存在，保持独立轨道；只有选中节点时才显示跨星系关联，避免视觉噪声。
- 字体使用 Manrope + Noto Sans SC + JetBrains Mono：标题更挺拔，中文正文更耐读，代码更清晰。

交互上遵循「渐进披露」：

1. 先看总览，理解知识簇。
2. 再点星点，查看定义和关联。
3. 需要系统学习时打开路线。
4. 需要个人资料时导入知识库。
5. 需要输出时导出 Markdown 清单。

---

## 15. 版本与版权

**当前版本**：ATLAS v3.1 · 2026-12

主要能力：双星系、三种视图、库关联按选中显示、本地知识库、视频讲解、12 站学习路线、学习进度与已掌握标记、悬停速览、随机漫游、下一站推荐、学习清单导出、现代 CSS 排版与键盘操作。

内容为学习整理，参考 Python 官方文档、PEP、技术书籍与 PyPI；具体细节请以官方文档为准。B 站视频版权归原作者所有，页面仅提供外链。项目未单独声明开源许可证，二次分发前请确认内容与素材的授权范围。
