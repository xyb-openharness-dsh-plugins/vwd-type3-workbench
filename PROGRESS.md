# PROGRESS · vwd-type3-workbench（小友宝 VwfPal · 血管性血友病 3 型工作台）

- 当前里程碑：M0–M6 完成 + D1–D4 全绿（定名「小友宝」，升版 `v0.1.2`）；M7/M8 冻结草稿；M9 经验回流 `xyb-workbench-starter` 完成。
- 认领记录：2026-11-22 无人值守自动认领，[issue #92](https://github.com/xyb-openharness-dsh-plugins/.github/issues/92)（`claim`+`claimed`，`github-actions` bot 回执 `@samqin123 已认领 ✅`），私有仓 `xyb-openharness-dsh-plugins/vwd-type3-workbench`。
- 选择理由：《86 个罕见病病种诊疗指南（2025 年版）》#84「血管性血友病 3 型（Von Willebrand Disease Type 3）」（R2 非肿瘤慢病，按整仓最高标准交付）；兼具黏膜出血与关节/肌肉深部血肿的双相止血缺陷，四组 8 项化验（`VWF:Ag / VWF:RCo / FVIII:C / APTT / PT / HGB / PLT / 铁蛋白`）与含 VWF 因子替代输注（禁用单方纯 FVIII、DDAVP 无效、5%–10% 抗 VWF 同种抗体风险）高度结构化。
- 已完成：
  - M0：建仓 + `dsh-wb-cli init` + `cordis.patch.yml` `config.root: !!js dshHomePath('vwd3')`
  - M1：十主题医学调研（`S01–S08`）+ `DIFF-MATRIX`（字面重名 `0%`，结构同构 `30.0% ≤ 70%`）+ 核心规范文档套装
  - M2：原型 `prototypes/v0.2/` 八件套（A/B 双合成档案、四组 8 项指标、整页疾病概要四段、整页报告详情、原型期外观切换器 `SHOW_STYLE_PICKER`）+ 三探针全绿（M2 `58/58` · primer `10/10` · page-view `13/13`；`--self-test` 均验红）+ 10 张 1280×860 真实截图
  - M3：19 张表 Schema 首次冻结（`0001_initial.sql` + `0002_app_setting.sql`，0 判读列，SHA-256 账本对账通过）
  - M4：`unified-trial-mcp` 实跑采集 `research/vwd3/` 四件套（468 条记录 = jsonl = sqlite，相关 199 条，`source_statuses` 24 行，如实披露 `chictr_online` FAILED 不算查过）
  - M5：`dsh/` + `lib/` + `src/client.js` + `public/` 双形态同源组装，四条不可让步（配置目录真入口、临床试验四段、新建患者写 sqlite + 八类记录持久化、MinerU 六部件全链路）与原生 AI 面板九条契约一次全绿；D2 独立督察（51 通过 / 4 失败 / 0 跳过 / 2 待人工）→ D3 四项自修闭环并升版 `v0.1.1` 重跑 D1 全绿（55 通过 / 0 失败 / 0 跳过 / 2 待人工）
  - M6（D4）：打包 `release/xyb-community-vwd-type3-workbench-0.1.2.tgz`（53 文件，sha256 `ae7f4a52d75fb5816385973286d026bbc1b9832faff720cea39ff83ac0596584`），装入 DSH Desktop `profiles/web`（`bundles: 86`），`check-profile.mjs --only vwd-type3` 1/1 通过
- 闸口结论：G1 / G2 / G3 / V1 / V2 自动签认（`docs/signoffs/`，全部待晨审追认）；V3 待人工（不重启正在运行的 DSH Desktop）。
- 下一步：晨审追认五份签认单 → 用户完整退出重开 DSH Desktop 执行 V3 真机三点击 → 授权后执行 M7 Release 与 M8 BACKLOG PR。
