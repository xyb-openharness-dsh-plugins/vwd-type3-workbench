# Changelog

## 0.1.2 (2026-11-22)

- **品牌定名与防撞闭环**：
  - 品牌名称定名为「**小友宝**」（小友宝 VwfPal · 血管性血友病 3 型工作台），解决家族同类工作台品牌命名重复问题。
  - 侧边栏与顶栏 Brand Mark 更新为「**友**」（原为「凝」）。
  - 十处版本与品牌同源升版（`VERSION`、`package.json`、`lib/version.js`、`src/client.js`、`lib/client.js`、`prototypes/v0.2/index.html`、`prototypes/v0.2/app.js`、`scripts/migrate-public.mjs`、`README.md`、`CHANGELOG.md`）。
  - 产线重新定点移植并同步至 `public/`，重新打包安装到本机 DSH Desktop profile 验证通过。

## 0.1.1 (2026-11-22)

- **D2 独立督察与 D3 验收自修闭环**：
  - 一图秀（`labs/chart`）`vmin/vmax` 改为按该指标全期共享记录归一化，与页面口径严格一致；新增同时最多勾选 4 条指标线的上限守卫与 checkbox 状态回滚（`check-choice-limit.mjs` 2 处回滚分支验证通过）。
  - 一图秀页底部补齐 `privacyLine(profile().labs)` 私密排除条数说明。
  - 演示数据 `demo-b` 的 `b-b03` 出血备注由「制动后缓解」统一为出血—止血口径「制动后止血消肿」。
  - `scripts/probe-vwd-type3-m2.mjs` 新增 `CLIN5`（临床匹配卡「详情 →」右侧浮窗打开、关闭与焦点恢复断言），探针断言数升至 `58/58`。

## 0.1.0 (2026-11-22)

- **M0–M1 建仓与医学/交互立项**：认领《86 个罕见病病种诊疗指南（2025 年版）》#84「血管性血友病 3 型」（issue #92），确立「小友宝 VwfPal」（slug: `vwd3`）与出血—止血双相事件表达（黏膜出血 + 关节腔/深部肌肉血肿）、四组化验（`factor` VWF:Ag/VWF:RCo/FVIII:C、`coag` APTT/PT、`cbc` HGB/PLT、`iron` 铁蛋白）、含 VWF 因子替代输注与同种抗体备注、围术期与经期私密保护。
- **M2 可点原型与三探针全绿**：完成 9 顶层页 / 22 叶子路由 HTML/CSS/JS 原型（`prototypes/v0.2/`），包含整页疾病概要（`primer-data.js` / `primer.js` / `primer.css`）、整页报告详情（Page-View）、指标卡 3D 翻面、用药/输注折叠卡、原型期外观切换器（`SHOW_STYLE_PICKER` 产线构建剥离）。
- **M3–M4 冻结 Schema 与临床研究快照**：冻结 12 张核心表（`0001_initial.sql` + `0002_app_setting.sql`），通过 `unified-trial-mcp` 采集 `research/vwd3/` 四件套（快照 468 条、相关 199 条、`source_statuses` 24 行，如实披露 `chictr_online` FAILED 不算查过）。
- **M5–M6 DSH 插件组装、MinerU 六部件与六道门禁**：接通配置目录四类禁区拦截、35 号临床研究四段闭环、新建患者写库（`is_demo=0`）与八类记录落库、MinerU 六部件全链路（0600 密钥、导入登记、本机/云端双模抽取、候选 `in_use=0`、核对入库防重、状态回显）及 DSH 原生 AI 面板九条契约。
