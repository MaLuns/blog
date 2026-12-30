---
title: AI Coding 时代，为什么还需要一个 32MB 的原生编辑器 MTE
date: 2026-12-30 16:08:09
tags: [mte]
categories: 记录类
keywords: mte,code editor,mini text editor,editor,go
ai: true
---

现在写代码的方式和前几年不太一样了。越来越多的代码直接交给终端里的 AI Coding Agent 去生成和修改，人真正在编辑器里做的事，变成了看代码结构、审 Diff、改提示词和配置、翻报错日志，或者手动微调几行代码。

当主战场搬到终端之后，电脑里同时跑着几个 Agent 会话、浏览器和本地服务，内存本来就紧。只是为了看改动、改几行字，一直挂着重型 IDE 显得太重；退回系统记事本，又连语法高亮、目录树和 Git Diff 都没有。

[MTE（Mini Text Editor）](https://github.com/Open-Mte/Mte) 正好补上这块空档。它用 Go 和 [MyGo](https://github.com/egoist/mygo) 写原生界面，不依赖 Node.js 和 WebView，核心程序约 32 MiB，支持 macOS、Windows 和 Linux，按 GPL-3.0 协议开源。

![MTE 在 macOS 深色主题下的实机界面](https://img2024.cnblogs.com/blog/2194682/202612/2194682-20261230151318974-574876401.png)


## 性能实测

项目自带基准测试脚本（`go run ./benchmarks/run`），以下是 Apple M4 上 5 轮测试的中位数结果：

![MTE Apple M4 实测性能与 60 秒内存曲线](https://img2024.cnblogs.com/blog/2194682/202612/2194682-20261230151359964-1780869049.png)

- 空窗口冷启动约 **155ms**，静置后内存约 **48 MiB**，后台 CPU 接近 0。
- 打开整个 MTE 源码仓库，常驻内存约 **69 MiB**，开着陪跑终端 Agent 几乎没有存在感。
- 命令行直接打开 **50 MiB（约 44 万行）** 大日志，**203ms** 上屏，滚动稳在 **60 FPS**；静置几秒后内存从 207 MiB 回落至 **112 MiB**。

## 日常怎么用

![MTE 常见开发使用场景]![mte-arch-overview](https://img2024.cnblogs.com/blog/2194682/202612/2194682-20261230151510207-223758404.png)

### 1. 配合终端 Agent 审改动、防覆盖

- 内置完整 Git 面板：支持行内/并排 Diff、行尾 Blame、按行或按块（Hunk）暂存与还原，以及三方合并视图，方便筛选 AI 批量生成的代码。
- 保存前校验磁盘外部改动，避免覆盖 Agent 刚写入的内容；改乱了还能在本地历史时间线里直接 Diff 还原。

### 2. 翻大日志、改配置、处理文档与表格

- 终端运行 `mte prod.log` 或 `mte -g /etc/nginx/nginx.conf:42:8` 即可秒开定位，大文件搜索走分块流式扫描。
- 支持 Markdown 预览与章节吸顶、带彩虹列色的虚拟滚动 CSV 表格（兼容 Excel 复制粘贴），以及图片、SVG、音视频原生预览。

### 3. 逛源码、手动微调

- 内置 150+ 语言高亮，自动探测本机与项目内已装的 LSP（如 `gopls`、`rust-analyzer`、`clangd`、`basedpyright`、`typescript-language-server` 等），支持定义跳转、内联 Peek、诊断提示和 `Cmd/Ctrl+P` 快速定位。
- 支持无 BOM 的 GBK / Big5 编码自动识别；自带分屏终端可直接跑 CLI 工具，`Cmd/Ctrl+点击` 报错路径直达对应源码行列。

### 4. 命令行联动与陌生仓库防护

- 支持管道输入、双文件对比和等待模式：`git diff | mte -`、`mte --diff a.go b.go`、`GIT_EDITOR="mte --wait"`。
- 陌生仓库默认进入受限模式（Workspace Trust），拦截自动启动的 LSP、项目格式化配置和危险 Git 本地配置，确认安全后再放行。

## 技术实现

![MTE 核心技术架构一览]((https://img2024.cnblogs.com/blog/2194682/202612/2194682-20261230151437832-1451270298.png)

- **原生绘制与内存回收**：直接走各平台原生图形渲染，无浏览器内核。静置几秒光标停止闪烁后自动裁剪多余图形显存，关闭大文件或切换工作区后后台归还内存给操作系统。
- **增量高亮与内存上限**：采用 `limn` 增量字节码扫描器，启动时不编译语法，打开对应文件按需加载；大文件每 64 行记录检查点，缓存上限 4096 行，编辑时仅重扫受影响行。
- **共享底层缓冲**：同文件分栏共用一份文本缓冲和撤销栈，各自保留光标与滚动位置；CSV 表格改动按最小字节差回写同一缓冲，天然复用撤销历史与 Git 标记。
- **纯本地运行**：无账号、无云同步、无遥测，不静默下载外部二进制，依赖精简。

## 上手试用

预构建安装包（macOS `.dmg`、Windows 安装包与便携包、Linux `.deb`/`.rpm`/`.tar.gz`）发布在 GitHub Releases，支持应用内自动更新：

- 下载：[GitHub Releases](https://github.com/Open-Mte/Mte/releases/latest)
- 源码：[https://github.com/Open-Mte/Mte](https://github.com/Open-Mte/Mte)

如果本机装了 Go 1.27.3，也可以直接拉源码运行：

```sh
git clone https://github.com/Open-Mte/Mte.git && cd Mte
go run . .
```

有建议或遇到问题，欢迎直接去仓库提 Issue。
