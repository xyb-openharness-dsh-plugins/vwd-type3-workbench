# 数据主体—关系—表（血管性血友病 3 型 VWD3 工作台）

## 1. 19 张核心表与职责边界

本工作台采用本地 SQLite 单库（`vwd3_workbench.sqlite`），由 `schema/0001_initial.sql`（18 张业务表）与 `schema/0002_app_setting.sql`（1 张运行时配置表）共 19 张表组成：

| 序号 | 表名 | 所属分层 | 主键 / 约束 | 核心字段与职责 |
| --- | --- | --- | --- | --- |
| 1 | `subjects` | 档案级 | `profile_key TEXT PRIMARY KEY` | 患者档案主表，含 `name, meta, headline, action_plan, dash_keys, created_on, is_demo`（`is_demo` 区分内置合成示例与真实患者档案） |
| 2 | `section_titles` | 档案级 | `PRIMARY KEY (profile_key, key)` | 各档案一图秀分节标题定制（按 `ord` 排序，无行则不渲染对应分节） |
| 3 | `metric_defs` | 指标层 | `key TEXT PRIMARY KEY` | 指标定义目录（`title, category, unit, color, ord`），`category` 仅作分组展示键 |
| 4 | `lab_results` | 指标层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 化验结果事实表，外键 `metric_key -> metric_defs(key)`，可比组 `method + org`，带 `ver / superseded_by / is_private` |
| 5 | `metric_group_titles` | 指标层 | `PRIMARY KEY (profile_key, category)` | 指标页与一图秀共用的四组分组标题与顺序（`factor / coag / cbc / iron`） |
| 6 | `reports` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 检查与化验报告登记（`report_key, title, kind, reported_on, source_state, key_finding` 原话照录） |
| 7 | `hospitals` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 多家就诊医院与科室联系方式卡片 |
| 8 | `visit_questions` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 门诊复诊问题清单（`answered_on IS NULL` 为待问问题） |
| 9 | `mind_notes` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 心理与家庭支持记录（`kind` 为 `feel` 或 `family`，只记录不打分） |
| 10 | `viewpoints` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 患者/家属个人看法（恒不为医学结论，无 `is_conclusion` 列） |
| 11 | `documents` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 资料库原件登记（`name, doc_type, doc_date, state, file_path`） |
| 12 | `meds` | 通用层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 日常用药与预防性替代方案照录（无推荐剂量列，医嘱写进 `schedule_text / note`） |
| 13 | `bleed_events` | 病种专属 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | **第一实体**：黏膜与关节/肌肉深部出血发作事件（`start_date, end_date, note`，`end_date IS NULL` 表示出血未止） |
| 14 | `treatment_events` | 病种专属 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 按次治疗登记（`event_date, kind, name, note, bleed_id`，覆盖含 VWF/FVIII 浓缩物输注、冷沉淀、氨甲环酸调药、复诊） |
| 15 | `profile_facts` | 病种专属 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 确诊档案键值事实（`UNIQUE(profile_key, fact_key, ver)`，原文照录基因检测、家系、同种抗体筛查等记录） |
| 16 | `import_batches` | 导入缓冲层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | MinerU / Markdown 资料导入批次记录（`imported_on, source_desc, status`） |
| 17 | `import_candidates` | 导入缓冲层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 导入候选行（`target_table, payload, in_use`，未确认前 `in_use = 0` 不污染事实表） |
| 18 | `import_conflicts` | 导入缓冲层 | `id INTEGER PRIMARY KEY AUTOINCREMENT` | 导入冲突记录（`duplicate / unit_mismatch / method_mismatch`） |
| 19 | `app_setting` | 运行时配置 | `key TEXT PRIMARY KEY` | 持久化键值设置（如 `data_root` 资料目录覆盖路径） |

## 2. VWD3 四组 8 项核心指标（`metric_defs` & `dsh/extract.js` 对齐）

VWD 3 型因血浆 VWF 几乎完全缺失且继发 FVIII 严重缺乏，临床随访围绕以下四组 8 项指标展开，数据库底层键（`db` / `metricCode`）与展示键严格对齐：

1. **VWF 与 FVIII 因子活性（`category = 'factor'`）**：
   - `vwf_ag`（展示键 `VWF抗原`）：VWF 抗原（VWF:Ag），单位 `IU/dL`
   - `vwf_rco`（展示键 `VWF活性(RCo)`）：VWF 瑞斯托霉素辅因子活性（VWF:RCo / VWF:GPIbM），单位 `IU/dL`
   - `fviii_c`（展示键 `因子VIII活性`）：凝血因子 VIII 活性（FVIII:C），单位 `IU/dL`
2. **常规凝血筛查（`category = 'coag'`）**：
   - `aptt`（展示键 `APTT`）：活化部分凝血活酶时间（APTT），单位 `秒`
   - `pt`（展示键 `PT`）：凝血酶原时间（PT），单位 `秒`
3. **血常规失血监测（`category = 'cbc'`）**：
   - `hb`（展示键 `血红蛋白`）：血红蛋白（Hb），单位 `g/L`
   - `plt`（展示键 `血小板计数`）：血小板计数（PLT），单位 `×10⁹/L`
4. **缺铁随访（`category = 'iron'`）**：
   - `ferritin`（展示键 `铁蛋白`）：血清铁蛋白（SF），单位 `ng/mL`

不同医院或不同检测方法（如胶乳免疫比浊法 vs 化学发光法、一步凝固法）以 `method + org` 作为可比组（`groupKey`），不在数据层强行跨组合并。

## 3. 无判读列与读时派生原则

1. **零判读列（Schema 冻结红线）**：
   - 全库 19 张表严禁出现 `diagnosis`、`risk_level`、`activity_score`、`grade`、`stage`、`line_of_treatment`、`efficacy`、`response_status`、`relapse_score`、`severity_grade`、`day_index`、`prognosis` 等医学判读或评分列。
   - 由 `scripts/check-schema-words.mjs` 自动扫描全部 `.sql` 列名并核对 `schema/freeze-contract.md` 的 SHA-256 账本。
2. **读时派生（Read-time Derivation）**：
   - 状态卡核心数字——**未出血第 N 天（`remissionDays`）**、**距上次出血天数（`sinceLastDays`）**、**近 90 天出血次数（`count90d`）**、**最长未出血天数（`longestClearDays`）**——全部在读模型（`dsh/readmodels.js`）或前端视图由 `bleed_events` 结合参考日期 `today` 实时计算，绝不落库存储。
3. **只增不改与隐私隔离**：
   - 事实修订通过新增 `ver + 1` 并回填旧行 `superseded_by` 实现，保留完整审计轨迹。
   - `is_private = 1` 的记录在看板公开摘要、导出包与 AI 对话上下文三处出口显式过滤。
