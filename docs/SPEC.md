# 项目规格 · 小友宝 VwfPal（血管性血友病 3 型 VWD3 工作台）v0.1

状态：无人值守草案（0 访谈 · 0 临床审核）；确认人/日期：待晨审追认。

## 服务主体与价值

已确诊血管性血友病 3 型（VWD3）的成人患者本人（+照护者/家长代记）：把散落的双相出血记录（黏膜出血如鼻出血/牙龈出血/月经过多/消化道出血，以及继发性 FVIII 极度缺乏导致的关节腔出血/肌肉深部血肿）、含 VWF/FVIII 凝血因子浓缩物输注与氨甲环酸等止血记录、四组实验室化验（VWF/FVIII 特异活性、常规凝血筛查、血常规、铁代谢）和医生原话，整理成一条可核对、可回看的出血与替代时间轴，门诊前知道该问什么。全程不出现任何“你这属于什么分型/出血风险高低/该不该换药”式判断。

## 参考基准（WORKBENCH-DEV-CHECKLIST §1）

- 成熟基准（小粉宝）：`breast-cancer-workbench/prototypes/v0.4/`（复用首页 hero 与疾病介绍双入口、分类区块眉题、3D 翻转最近值/差值/次数/来源卡、最近报告表、折叠卡、设置三 tab 结构；不搬肿瘤分期、线序、疗效应答与肿瘤标志物）。
- 结构基准（小橙宝）：`aml-workbench/prototypes/v0.2/index.html` 的 `#mind/mind-burden`（复用一级/二级导航分组、心智负担与生活影响线、时间线事件泳道、视口锁高与右侧 AI 面板 35% 布局；不搬血液肿瘤阶段与危险度分层）。
- 风格基准：`squamous-cell-skin-cancer-workbench`（治愈暖纸 Healing Paper 令牌、按钮 C keycap 默认；原型保留 `SHOW_STYLE_PICKER = true` 供演示，开发版构建期由 `migrate-public.mjs` 置 `false` 并双向断言）。

## 页面与数据

- 一级 9 页 / 二级 21 叶子（路由清单见 `docs/INTERACTION-DESIGN.md`）。
- 数据模型：`subjects`（含 `is_demo` 标记）+ `bleed_events`（第一实体，含黏膜/关节深部部位与处置原话）+ `lab_results`（`metric_defs` 四组：`factor` VWF/FVIII 因子活性、`coag` 凝血筛查、`cbc` 血常规、`iron` 铁代谢）+ `treatment_events` + `meds` + `visit_questions` + `hospitals` + `reports` + `documents` + `mind_notes` + `profile_facts` + 导入三表（`import_batches` / `import_candidates` / `import_conflicts`）+ `saved_trials` + `app_setting`；判读列 0；派生值读时算（`docs/SCHEMA.md`）。
- 演示数据两套（`prototypes/v0.2/demo-data.js` 唯一源）：A 套刚确诊记录少（但含 ≥2 时间点 × ≥3 指标共 8 条基础化验，满足 L163 首屏一图秀/指标卡非空） / B 套多年随访（黏膜与关节出血多次、32 条化验、8 条因子替代与抗纤溶治疗）。

## 关键口径

- 双相出血—止血表达（非肿瘤、非固定周期）：未出血第 N 天 / 距上次出血 N 天 / 近 90 天出血次数读时算。
- 可比组 = `method + org`（及单位），跨组不合并、不连线、不算差值（如 VWF:RCo 与 VWF:GPIbM、不同实验室免疫比浊与 ELISA 分列）。
- 私密三出口（看板摘要 / 导出 / AI 上下文）共用同一代码级过滤；更正 = 新增版本（`ver` 递增，历史可查）。
- 临床试验线四段（35 号）：建档（仅已确认入库字段）→ 检索（条件排序不掺分）→ 匹配（`pct = 符合 ÷ 已对照`，待确认按 0 计，可对照 <2 不给百分数，四档分层 + 证据链三态）→ 呈现/收藏（`saved_trial` 拒收零副作用）。
- MinerU 六部件（18 号 v2）：1 密钥 `0600` 落盘+后 4 位掩码回显 / 2 导入登记 / 3 本机抽取 E2E+云链真实实现 / 4 候选 `in_use=0` / 5 核对入库+重复进 `import_conflicts` / 6 状态回显与四步指南。

## 验收

六件门禁（`check-data-dir` / `check-trial-chain` / `check-patient-create` / `check-trial-snapshot` / `check-trial-matching` / `check-placeholder-free`）+ 三探针（M2 业务探针 / `probe-disease-primer` / `probe-page-view`）+ `check-agent-pane-contract` + `dsh-wb-cli audit` + V2/V3；测试用例 2 条（`docs/TEST-CASES.md`）。
