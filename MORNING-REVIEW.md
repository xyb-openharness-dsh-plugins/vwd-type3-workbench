# MORNING-REVIEW · 2026-11-22 晨审报告（血管性血友病 3 型工作台 · 小友宝 VwfPal）

## 一、一句话结论

自动认领《86 个罕见病病种诊疗指南（2025 年版）》#84「血管性血友病 3 型」（[issue #92](https://github.com/xyb-openharness-dsh-plugins/.github/issues/92) `claim`+`claimed` 机器人回执）并走完 `vwd-type3-workbench` M0–M9 与 D1–D4：`npm run check` exit=0 / `npm test` 43/43 / `npm run audit` 44/44 / 三探针 58·10·13 全绿且 `--self-test` 全部验红 / 任务 B 原生 AI 面板九条契约一次验证合规 / 品牌定名为「小友宝」（小友宝 VwfPal）/ `v0.1.2` 已打包安装到本机 DSH Desktop profile（`check-profile` 本仓 1/1 通过，全量 61/63）；宿主重启后的真机点按（V3）按纪律标「未验证 / 待人工」。

## 二、原型与开发版审查入口

- 静态原型预览：浏览器打开 `prototypes/v0.2/index.html`（含首页英雄卡内外观切换器 `[data-style-picker]`，可即时切换 A–F 6 种按钮风格与 4 种暖色调）。
- 独立开发版服务：`npm start -- --root <本机资料目录>`（默认端口 `7809`，禁主目录/桌面/下载根/tmp）。
- 截图墙：`README.md`「关键功能」10 张 1280×860 真实渲染截图（`docs/screenshots/v0.1-01-dashboard-A.png` ～ `v0.1-10-clinical-search.png`）。
- 探针复核命令：
  - `node scripts/probe-vwd-type3-m2.mjs --port 8157 --url http://127.0.0.1:8157/prototypes/v0.2/index.html`（58/58）
  - `node scripts/probe-disease-primer.mjs --port 8158 --url http://127.0.0.1:8158/prototypes/v0.2/index.html`（10/10）
  - `node scripts/probe-page-view.mjs --port 8159 --url http://127.0.0.1:8159/prototypes/v0.2/index.html`（13/13）

## 三、自动签认清单（全部待晨审追认）

- `docs/signoffs/G1-自动签认.md`（需求与方向）
- `docs/signoffs/G2-自动签认.md`（可点原型 v0.2）
- `docs/signoffs/G3-自动签认.md`（数据模型冻结）
- `docs/signoffs/V1-自动签认.md`（开发版检查链）
- `docs/signoffs/V2V3-自动签认.md`（V2 装机层自动签认通过；V3 真机走查待人工）

## 四、待用户决策项（最多 3 项，默认值见 `docs/DEV-REQUIREMENTS.md` §五）

1. **品牌与视觉定稿（D-1 / D-7 / D2-A9）**：当前默认品牌名「小友宝 VwfPal」（slug: `vwd3`），产线构建默认采用治愈暖纸（Healing Paper）+ 按钮变体 C（键帽微立体 `keycap`）；原型页保留外观切换器供挑款，是否改用其他按钮变体/色调或调整设置三 tab 命名请拍板。
2. **M7 发版与 M8 BACKLOG 回填授权**：`v0.1.2` Release 草稿（`docs/release-draft/RELEASE-NOTES-0.1.2.md`）与 `.github/BACKLOG.md` #84 状态回填 PR 步骤（`docs/release-draft/BACKLOG-PR-STEPS.md`）已就绪冻结，确认后即可打 tag 发 Release 并提 PR。
3. **V3 宿主重启真机点按与脚手架回流推送**：请完整退出并重开 DSH Desktop 后点按验证「AI 对话」「配置目录」「新建我的档案」3 条真机交互；同时确认是否将 `xyb-workbench-starter` 本地回流 commit 推送至远端。

## 五、未验证与异常记录

- **宿主重启后真机 UI 点按（V3）**：严守「不关闭、不重启正在运行的 DSH Desktop」纪律，装机已完成到 `profiles/web` 落盘与 `check-profile.mjs` 静态校验通过，重启后列表展示与面板真机点击标「未验证 / 待人工」。
- **外部通道与文献原件异常（已如实披露）**：
  - 国家卫健委 2025 版《86 个罕见病病种诊疗指南》官方 PDF 直连下载出现 SSL 连接重置（`curl exit 35`），按纪律不伪造页码细节，在 `docs/SOURCES-LEDGER.md`（S04）与 `primer-data.js` 如实标注 `original: false`（据国家卫健委官方通知页目录二次来源，页码 500 待核），并以已获全文的《血管性血友病诊断与治疗中国指南（2022 年版）》（`PMC8980664`）与 2021 ASH/ISTH/NHF/WFH 指南（`PMC7805340` / `PMC7805326`）支撑医学事实。
  - `unified-trial-mcp` 采集中 `chictr_online` 返回 `FAILED`（`UPSTREAM_UNKNOWN_ERROR`），已如实写入 `source_statuses` 并在界面三处注明「`FAILED` 不算查过、不计入覆盖率」。
  - MinerU 云端解析链路因本机无真实有效云 Token，实测了真实请求 `https://mineru.net/api/v4/file-urls/batch` 返回 `HTTP 401 -> kind: 'UNAUTHORIZED'` 的诚实分类路径；真实有效 Token 云解析成功路径标「未实测 — 本机无有效 MinerU 云 Token」。
