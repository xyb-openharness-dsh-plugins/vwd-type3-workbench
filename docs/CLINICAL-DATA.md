# 临床数据与试验快照台账 · 小凝宝 VwfPal（血管性血友病 3 型工作台）

> **0 临床审核 · 0 患者访谈**：本文件汇总结算 M1 医学证据边界与 M4 临床研究快照（`research/vwd3/` 四件套）口径。

## 一、十主题医学约束摘要（详见 `docs/MEDICAL-CONSTRAINTS-DRAFT.md` 与 `docs/SOURCES-LEDGER.md`）

| 主题 | 核心事实边界 | 产品约束（K1–K6 红线） |
| --- | --- | --- |
| T1 定义与遗传 | 常染色体隐性遗传（*VWF* 基因双等位基因突变），血浆 VWF 几乎完全缺如，继发 FVIII:C 严重缺乏（双相止血缺陷） | 不自动分型（1/2/3 型），只抄录确诊病历原件 |
| T2 四组化验指标 | ① `factor`（VWF:Ag, VWF:RCo, FVIII:C）② `coag`（APTT, PT）③ `cbc`（HGB, PLT）④ `iron`（铁蛋白） | 不同方法（如 VWF:RCo vs GPIbM）或不同机构分可比组，跨组不合并不连线 |
| T3 双相出血谱 | 兼具严重黏膜皮肤出血（鼻出血/牙龈出血/月经过多/消化道出血）与关节腔积血/肌肉深部血肿 | 出血日志区分黏膜与关节深部部位；未出血天数/近 90 天次数读时算不落库 |
| T4 严重度评估 | ISTH-BAT 为临床初筛工具；已确诊随访看具体出血事件与 HGB/铁蛋白 | 不内置患者自测评分器，不写“轻/中/重度”判定列 |
| T5 DDAVP 与抗纤溶 | VWD3 缺乏内源 VWF 储备，DDAVP 无效；氨甲环酸是黏膜出血重要辅助药 | 只记录氨甲环酸等处方原话，不推荐给药方案 |
| T6 含 VWF 因子替代 | 必须使用含 VWF 的浓缩物（pdVWF/FVIII 等，基层或用冷沉淀），单纯纯 FVIII 无法纠正血小板黏附且半衰期极短；频繁严重出血可规律预防 | 32 号折叠卡按次记录制品名、VWF:RCo/FVIII:C 单位与批号，不计算剂量 |
| T7 同种抗体与反应 | 约 5%–10% VWD3 输注后可产生抗 VWF 同种抗体，致输注无效或严重过敏反应 | 单列「输注反应/抗体筛查备注」字段，照抄记录不自动判定耐药 |
| T8 围术期与牙科 | 拔牙/手术需提前制定含 VWF 浓缩物与氨甲环酸联合计划并监测 VWF/FVIII | 提供围术期沟通核对单与应急计划原话卡，目标值一律【待核】 |
| T9 女性经期与分娩 | 重度月经过多高发；妊娠期 VWF/FVIII 不生理性升高，分娩及产后出血高危 | 经期与生育记录支持标私密（`is_private=1`），三出口代码级排除 |
| T10 中国规范与审批 | 《第二批罕见病目录》#84（2023）、《中国指南（2022）》（PMC8980664）、《86 个罕见病指南（2025）》#84（页 500，PDF 原件未取得）；rVWF 中国 NMPA 状态【待核】 | 未取得原件如实声明；不从欧美审批外推中国适应证 |

## 二、M4 临床试验快照事实（`research/vwd3/` 四件套）

- **采集入口**：`scripts/fetch-vwd3-trials-2026.mjs`（唯一入口 `unified-trial-mcp` MCP stdio，快照日期 `2026-11-22`）。
- **查询词**：`血管性血友病` / `Von Willebrand Disease` / `Type 3 von Willebrand` / `von Willebrand factor`。
- **实测数字**：
  - `manifest.recordCount` = `trials-2026.jsonl` 行数 = `vwd3_trials_2026.sqlite` `trials` 表行数 = **468 条**（按来源：`chinadrugtrials=210`、`ctv=6`、`ictrp=252`）。
  - 标题相关命中（`/von\s*willebrand|\bvwd\b|\bvwf\b|血管性血友病/i`）= **199 条**（`relevant=199`）。
  - `source_statuses` 表 = **24 行**（4 个查询词 × 6 个通道）。
- **逐通道终态**：
  - `chinadrugtrials`：`SUCCESS`（OK）
  - `ctv`：`SUCCESS`（OK，本地子集索引 1434 条）
  - `ictrp`：`SUCCESS`（OK，英文查询词命中；中文查询词 unavailable）
  - `xyb_chinadrugtrials_archive`：`NO_RESULTS`（EMPTY_RESULT_SET，本地归档截止 2026-09-29）
  - `chictr_online`：**`FAILED`**（`UPSTREAM_UNKNOWN_ERROR`，上游连接/网关异常，**不算“查过”、不计入覆盖率**）
  - `chictr_pancreatic_archive`：`NEEDS_SETUP`（`PATH_MISSING`，仅胰腺癌覆盖）
- **四件套对账**：`research/vwd3/{manifest.json, trials-2026.jsonl, vwd3_trials_2026.sqlite, README.md}`；由 `node scripts/check-trial-snapshot.mjs .` 强制对账 `manifest.recordCount === jsonl 行数 === sqlite trials 行数`（468 = 468 = 468）。
- **三处同口径界面展示**：
  1. 临床研究·匹配页卡头：展示「已载 N 条 / 快照 468 条 · 相关 199 条 · 不是全库扫描」+ 快照日期 `2026-11-22`；明写「检索词命中才进池、不等于没有研究」。
  2. 临床研究·检索页：按关键词/状态/阶段/地区筛选，**按条件排、不掺分数（0 个 `%`）**。
  3. 设置·临床数据库 tab：逐通道展示 `sourceStatuses` 终态（`SUCCESS / NO_RESULTS / FAILED / TIMEOUT / NEEDS_SETUP`），**`FAILED`（`chictr_online`）不算“查过”、不计入覆盖率**。
- **诚实边界**：演示数据中的 2 条示例研究显式标记 `fictional: true`（不含可用登记号），与真实快照 `realSample` 严格分离；所有登记条目均附 `honestyNote`（含「未核实」「需人工核对」「快照会过期」）。
