---
title: Codex 桌面端汉化笔记
date: 2026-12-30
updated: 2026-12-30
categories:
  - 技术
tags:
  - Codex
  - 笔记
---

# Codex 桌面端汉化笔记

记录把 Codex 桌面端主界面改成中文的完整过程。结论先说：官方自带的简体中文词条是有的，只是主界面默认不加载，需要让它在本地读到 `enable_i18n = true`。

## 一、根因定位

1. 应用版本：`OpenAI.Codex 26.1218.14179.0`（MSIX 安装于 `C:\Program Files\WindowsApps\...`）。
2. 官方简体中文词条本来就内置在 `resources\webview\.asar` 中：`/webview/assets/locales/zh-CN.keys...json.codex-gzip`，约 49254 条，无需外部翻译包。
3. 主界面加载翻译的条件在 `webview.asar` 的 JS 里：

   ```js
   t = D?.get("enable_i18n", !1)   // 主界面 i18n：默认 false，不加载中文词条
   ```

   而设置里的语言下拉框判断用的是默认 `true`，所以会出现「设置显示简体中文、`config.toml` 里是 `localeOverride = "zh-CN"`、启动参数也带了 `--lang=zh-CN`，主界面却仍是英文」的情况。
4. `enable_i18n` 来自服务端 Statsig 层 `72216192`，仅通过 ChatGPT 账号登录态的 bootstrap 下发；本机只用 API Key + 本地桥接，拿不到这个开关。
5. 结论：改配置、清缓存、重建图标都无效，必须让应用在本地读到 `enable_i18n = true` 并加载自带中文包。

## 二、为什么不能直接改原版

- `C:\Program Files\WindowsApps` 下的 MSIX 文件受内核级写保护。即使管理员执行 `takeown` + `icacls` 把所有者改为自己并授予 `Administrators:F`，写入仍返回 `Access Denied`。
- 因此方案改为：**复制一份应用到可写目录，只改副本**，原版 MSIX 保持不动。

## 三、具体步骤

1. **停止进程**：结束所有 `ChatGPT.exe`。
2. **复制应用**：将原版 `...\OpenAI.Codex_26.1218.14179.0_x64__2p2nqsd0c76g0\app\` 复制到 `C:\Users\huawei\AppData\Local\Programs\CodexZh\app\`（约 1.9GB）。
3. **改开关字节**：在副本的 `resources\webview\.asar` 中，把唯一一处 `D?.get("enable_i18n",!1)` 改为 `D?.get("enable_i18n",!0)`。
   - 文件绝对偏移 `134584531` 的字符 `1` → `0`；
   - 该字节属于 asar 内文件 `webview/assets/async/509236.1786ba97b3.js`（offset `121569622`，size `16310426`，in-file 位置 `8977837`）。
4. **重算 asar 完整性哈希**（否则 Electron 启动会报 `Streaming ASAR file block hash failed`）：
   - asar 数据区起始偏移 = `8 + header_size + 4 = 4037072`；
   - 对被改文件重算 `integrity.blocks[2]`（4MB 分块）与整文件 SHA256；
   - 在 asar 头部 JSON 中**等长替换**旧哈希字符串（SHA256 十六进制均为 64 字符，文件总长度不变）。
5. **更新可执行文件里的头部哈希清单**（否则报 `Integrity check failed for asar archive`）：
   - `ChatGPT.exe` 内嵌一段 JSON 清单，含 `resources\app.asar` 和 `resources\webview\.asar` 的头部 SHA256；
   - 把 `webview.asar` 的原值 `31d08fe32ce05ca0...` 等长替换为修改后的头部哈希 `9181aaafad76a284...`。
6. **设置启动参数**：副本必须用 `--in-process-gpu --no-sandbox` 启动。
   - 直接启动时没有 MSIX 包标识，缺 `--no-sandbox` 会导致渲染进程崩溃（`exit_code=5`）、界面加载失败；
   - 仅 `--in-process-gpu` 不够；仅 `--no-sandbox` 可启动但较慢，组合使用最稳。
7. **创建快捷方式**：
   - 桌面 `Codex.lnk` 的目标改为 `...\CodexZh\app\ChatGPT.exe`，参数 `--in-process-gpu --no-sandbox`，图标用副本内 `resources\icon-chatgpt.ico`（保持黑白官方图标）；
   - 开始菜单新增 `Codex（中文）.lnk`，同样参数，方便区分原版英文入口。
8. **验证**：通过桌面快捷方式启动后，检查到 `document.documentElement.lang = "zh-CN"`，界面显示「文件 / 编辑 / 视图 / 帮助、新聊天、插件、更多、项目、最近、我们应该在…做些什么？」等中文文案，工作区和本地桥接正常。

## 四、注意事项与回退

- 原版 MSIX 未被修改，系统应用列表里的原始 Codex 仍是英文版；想用中文请走桌面 **Codex** 或开始菜单 **Codex（中文）**。
- 脱离 MSIX 启动后，首次到界面约需 20–35 秒白屏/转圈，属正常现象。
- 副本不随官方更新；以后更新原版 MSIX 后，需要按上述步骤重新复制并改一次。
- 回退：删除 `C:\Users\huawei\AppData\Local\Programs\CodexZh`，把桌面快捷方式改回原版入口（原快捷方式备份在 `C:\Users\huawei\AppData\Local\Temp\Codex.lnk.bak-zh`），删除开始菜单的 `Codex（中文）.lnk` 即可。
- 另：排查期间 `codex login` 曾移走 `auth.json`，已从备份恢复，并确认 `codex login status` 显示 API Key 正常，临时密钥备份已删除。
