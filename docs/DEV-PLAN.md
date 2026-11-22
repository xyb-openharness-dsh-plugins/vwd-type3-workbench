# 开发计划 · 小凝宝 VwfPal（血管性血友病 3 型工作台 · M0–M9）

## 认领与选择理由

- **认领记录**：2026-11-22，GitHub Issue [#92](https://github.com/xyb-openharness-dsh-plugins/.github/issues/92)（`claim` + `claimed` + `triage` 标签，评论 `/claim` 后 `github-actions` 机器人自动指派并回执 `@samqin123 已认领 ✅`）；远端私有仓 `xyb-openharness-dsh-plugins/vwd-type3-workbench` 已创建并初始化。
- **选择理由**：
  1. 实时核对 `.github` 仓库全部 69 条 Issue 与组织下 79 个仓库：BACKLOG 中标 `🔥`/`⬜` 的 T0/T1 病种（如白塞病 #56、大动脉炎 #59、软骨发育不全 #60、原发性免疫缺陷病 #74、Rett #72/VHL #66 等）及血液/凝血相邻病种（获得性血友病 #71、先天性凝血因子Ⅶ缺乏症 #89、血小板无力症 #90）均已被认领并建仓。
  2. 在剩余真正未认领池（无 Issue、无仓库）中，《86 个罕见病病种诊疗指南（2025 年版）》#84 **血管性血友病 3 型（Von Willebrand Disease Type 3, VWD3）** 属于 R2 非肿瘤慢性病型，随访资料高度结构化。
  3. **与已有仓差异化极强**：VWD3 是血浆 VWF 几乎完全缺失（常染色体隐性遗传）合并继发性 FVIII 严重缺乏的双相出血病——患者同时面临「VWF 介导的血小板黏附障碍（反复鼻出血、牙龈出血、女性重度月经过多、胃肠道血管发育不良出血）」与「类似重型血友病 A 的深部出血（关节腔积血、肌肉血肿）」；化验围绕 `VWF:Ag + VWF:RCo/VWF:GPIbM + FVIII:C + APTT + HGB/铁蛋白` 四组展开；替代治疗核心是**必须使用含 VWF 的浓缩物（或冷沉淀）而非单纯 FVIII**，且存在抗 VWF 同种抗体导致输注无效与过敏反应风险。这与 GT（血小板受体 αIIbβ3 缺陷、血小板输注+rFVIIa、无关节深部出血及无 FVIII 缺乏）及 FVII 缺乏症（单纯 PT 延长、FVII:C 降低）在病理机制、化验分组、出血部位谱和替代制品字段上完全不同。
- **样板与底本**：
  - 视觉与成熟基准：小粉宝 `breast-cancer-workbench/prototypes/v0.4/` + 小橙宝 `aml-workbench/prototypes/v0.2/`；
  - 风格选择器基准：`squamous-cell-skin-cancer-workbench`（治愈暖纸 + keycap 按钮 + 构建期 `SHOW_STYLE_PICKER` 置 `false`）；
  - 全链工程与 MinerU 六部件底本：`glanzmann-thrombasthenia-workbench`（0.2.0 全链跑通）。

## 里程碑推进表（M0–M9）

| 里程碑 | 目标与交付物 | 验收标准 | 闸口 |
| --- | --- | --- | --- |
| M0 骨架 | 自动认领 Issue #92 + 建仓 `vwd-type3-workbench` + `dsh-wb-cli init` + `cordis.patch.yml` 补 `config.root: !!js dshHomePath('vwd3')` + 文档九件原创落盘 | 文件齐备、无跨仓残留病种名 | — |
| M1 调研与 SPEC | 10 主题医学约束（`MEDICAL-CONSTRAINTS-DRAFT.md` + `SOURCES-LEDGER.md`）、用户研究（0 访谈如实声明）、家族对比与 `DIFF-MATRIX.md`（一级重名率 ≤70%） | 重名率实测数、K1–K6 红线落文档、`G1-自动签认.md` | G1 |
| M2 原型 | `prototypes/v0.2/` 八件套（含两套合成档案 A/B、四组 8 项指标 3D 卡、一图秀、双相出血折叠卡、35 号临床三子页、MinerU 导入解析子页与设置三 tab、疾病概要三件套、风格预览选择器）+ 实渲截图 | `probe-vwd-type3-m2` / `probe-disease-primer` / `probe-page-view` 全绿且 `--self-test` 能红、`G2-自动签认.md` | G2 |
| M3 数据模型 | `schema/0001_initial.sql` + `0002_app_setting.sql` + `freeze-contract.md`（sha256 账本）+ 判读列 0 断言 | `check-schema-words` 0 命中、迁移单测全过、`G3-自动签认.md` | G3 |
| M4 临床库 | `scripts/fetch-vwd3-trials-2026.mjs`（`unified-trial-mcp` 四通道实跑）→ `research/vwd3/` 四件套 | `manifest = jsonl = sqlite` 三方计数一致、`check-trial-snapshot` PASS | — |
| M5 开发版 | `dsh/` 服务层（八类写入 + 目录选择 + 临床匹配 + MinerU 六部件）+ `src/client.js` → `lib/client.js`（原生 AI 面板九条契约）+ `migrate-public.mjs`（含 L162 三道闸与 `SHOW_STYLE_PICKER` 剔除）+ 单测全套 | 六件门禁全 exit 0、`npm run check` / `npm test` / `npm run audit` 全绿、`V1-自动签认.md` | V1 |
| M6 装机与 D1–D4 | D1 六门禁 → D2 独立体检（A–I 逐项四态，P0 清零）→ D3 验收自修与全量复跑 → D4 `npm pack` + 装入本机 DSH Desktop `profiles/web` + `check-profile.mjs` 核验 | 装机副本 `check-profile` 通过，`V2V3-自动签认.md`（V3 实机点击待用户重启 Desktop） | V2/V3 |
| M7/M8 冻结草稿 | `docs/release-draft/` 备妥 Release Notes 与 BACKLOG 状态回填 PR 步骤 | 草稿落盘，未经授权不公开发布 | — |
| M9 经验回流 | 本轮实战新发现回流 `xyb-workbench-starter`（`LESSONS.md` / 检查器或模板 / `CHANGELOG.md` / prerelease 版本号）并跑 `check-starter.mjs` + `npm test` | starter 自检与单测全绿 | — |
