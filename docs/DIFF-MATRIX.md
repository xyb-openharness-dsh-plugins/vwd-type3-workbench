# 差异化矩阵 · 小凝宝 VwfPal（血管性血友病 3 型工作台）vs 家族样板与成熟基准

> **M1 实测（2026-11-22）**：对照工程底本 `glanzmann-thrombasthenia-workbench`（GT，10 条一级场景）、R2 罕见病基准 `gpp-workbench`（8 条一级场景）与成熟基准 `breast-cancer-workbench`（26 号肿瘤功能线）。
> **防换名复用要求**：每条差异均给出「患者场景 → 具体功能与字段 → 可执行验收方式」。

## 一、一级场景重名率实测

- 与 `gpp-workbench`（泛发性脓疱型银屑病）对比：
  - 字面重名（一级场景名完全同词）：**0 / 10 = 0%**
  - 主题同构（家族 R2 通用底座：化验归档 / 门诊问题清单 / 档案导出与新建）：**3 / 10 = 30.0% ≤ 70% 阈值 ✓**
- 与 `glanzmann-thrombasthenia-workbench`（血小板无力症 GT）对比：
  - 字面重名：**0 / 10 = 0%**
  - 领域差异：GT 为血小板受体 αIIbβ3 缺陷（血小板计数与凝血因子正常、靠 LTA 聚集试验与血小板输注/rFVIIa，无关节深部出血）；VWD3 为**血浆 VWF 几乎完全缺失伴继发性 FVIII 严重缺乏**（双相出血：黏膜出血＋关节腔积血/肌肉深部血肿；APTT 显著延长；化验核心为 `VWF:Ag + VWF:RCo + FVIII:C`；替代治疗必须用**含 VWF 的凝血因子浓缩物**且 DDAVP 无效、存在抗 VWF 同种抗体风险）。通用骨架同构 **3 / 10 = 30.0% ≤ 70% 阈值 ✓**。
- 与 `breast-cancer-workbench`（小粉宝，肿瘤分期/线序/疗效应答/肿瘤标志物）主题重合：**0%**（非肿瘤禁词扫描 0 命中）。

## 二、VWD3 核心差异化矩阵（6 条病种专属落地）

| # | 患者真实痛点场景（VWD3 专属） | 工作台功能与专属数据结构 | 可执行验收（探针 / 单测断言） |
| --- | --- | --- | --- |
| 1 | **双相出血记录**：“我既有鼻出血、牙龈出血、月经过多（黏膜出血），又会像重型血友病 A 一样踝关节、膝关节腔积血肿痛（深部出血），复诊时医生要分开看” | `bleed_events` 支持黏膜出血（鼻腔/牙龈/子宫经期/消化道）与深部出血（踝关节/膝关节/肘关节/肌肉血肿）部位与类型标签；32 号出血折叠卡与出血区间带可视化；读时派生「未出血第 N 天 / 距上次出血 N 天 / 近 90 天出血次数」 | `readmodels.test.mjs` 断言派生天数与次数计算；`probe-vwd-type3-m2.mjs` 断言 A/B 档案切换双相出血记录联动且不串档 |
| 2 | **VWF 与 FVIII 双缺四组化验体系**：“化验单上有 VWF:Ag、VWF:RCo（或 GPIbM）、FVIII:C，同时 APTT 明显延长，还要盯着 HGB 和铁蛋白防慢性失血贫血，不同医院试剂不一样不能乱连线” | `metric_defs` 按 VWD3 专属四组建模：① `factor`（`VWF:Ag`、`VWF:RCo`、`FVIII:C`）② `coag`（`APTT`、`PT`）③ `cbc`（`HGB`、`PLT`）④ `iron`（`铁蛋白`）；共 8 项 194px 定高 3D 翻转卡；可比组 = `method + org`，跨方法自动断线 | 探针 `TILE1` 断言 8 张 3D 指标卡高度 `194±1px`、翻转 `matrix3d`；`ONE1–ONE4` 断言一图秀归一化、单点不连线、关治疗节点 `path[d]` 不变 |
| 3 | **含 VWF 因子替代 vs 纯 FVIII 误用防范**：“急诊看到 FVIII 低有时想开纯 FVIII 或 DDAVP，但 3 型 VWD 对 DDAVP 无效、必须输含 VWF 的浓缩物（或冷沉淀），还要记清每次 VWF:RCo/FVIII:C 单位、批号和抗 VWF 抗体筛查” | `treatment_events` 32 号折叠卡专门记录含 VWF/FVIII 浓缩物（按需或规律预防）、冷沉淀、氨甲环酸联用、批号及「输注反应 / 抗 VWF 同种抗体筛查」字段；就诊准备页提供 VWD3 围术期/拔牙核对单 | `record-write.test.mjs` 断言 `treatment` 写入与回读一致；schema 判读列扫描 0 命中（无疗效/耐药列） |
| 4 | **女性重度月经过多与产后高危出血私密管理**：“3 型 VWD 女性几乎都有重度月经过多，且怀孕时 VWF 不会生理性升高，这些经期和生育问题在导出给外人时想隐藏” | 出血日志八类诱因含「月经期」；问题清单与心理笔记覆盖经期氨甲环酸/激素协同及围产期多学科准备；支持一键切换 `private`，三出口（看板摘要/导出/AI 上下文）代码级排除 | `record-write.test.mjs` 与探针 `PRIV1` 断言私密切换持久化及导出/AI 提示词 0 私密泄露 |
| 5 | **MinerU 检验报告六部件抽取（VWD3 指标别名表）**：“把外院的凝血与 VWF 报告文本或 PDF 导进来，自动识别出 VWF:Ag、VWF:RCo、FVIII:C、APTT、HGB、铁蛋白候选，我核对过再入库” | `dsh/extract.js` 定制 VWD3 专属 `METRIC_ALIASES`（精确区分 `VWF:Ag` / `VWF:RCo` / `FVIII:C` / `APTT` / `PT` / `HGB` / `PLT` / `铁蛋白`，排除无关干扰项）；完整接入 MinerU 六路由、设置真表单与报告「导入解析」子页 | `test/mineru.test.mjs` 四组 E2E（Token 0600 掩码、本机抽取 VWD3 报告→核对入库→事实层+N、重复进 `import_conflicts`、无 Token 返回 `NO_TOKEN`）+ 探针 `CFG1/MINERU1` |
| 6 | **VWD 真实临床试验快照与 35 号四段匹配**：“我想查国内外有没有针对 3 型 VWD、重组 VWF 或预防性替代的临床试验，我的建档记录对得上几项” | `scripts/fetch-vwd3-trials-2026.mjs` 经 `unified-trial-mcp` 实采四通道生成 `research/vwd3/` 四件套；`trial-match.js` 纯函数按 VWD3 确认建档字段算 `符合 ÷ 已对照`（`<2` 不给百分数）并展示三态证据链 | `check-trial-snapshot` / `check-trial-chain` / `check-trial-matching`（含 `--self-test`）全绿 + 探针 `CLIN1–CLIN3` |
