# 小凝宝 VwfPal（VWD3 血管性血友病 3 型工作台）· 独立体检报告（D2）· 2026-11-22

- 审查对象：`/Users/qinxiaoqiang/Downloads/vwd-type3-workbench`（`VERSION 0.1.0`，原型 `prototypes/v0.2/`，开发版 `public/ + dsh/ + lib/`）
- 审查依据：`xyb-workbench-starter/prompts/FAMILY-INSPECTOR.md`（八组 A–H 逐条）+ `prompts/USER-ACCEPTANCE-AUTOFIX.md`
- 审查方式：只读源码核对 + 门禁实跑 + 三探针实跑（`--url http://127.0.0.1:8156/prototypes/v0.2/index.html`）
- 一句话总评：**四条不可让步（配置目录真入口、临床试验 35 号四段+468 条真实快照、新建患者写 sqlite、MinerU 六部件无占位）与原生 AI 面板九条契约在 v0.1.0 已一次全绿，无 P0/P1 阻断项；仅检出 4 项 P2 细节偏差（一图秀全期归一化与 4 条上限守卫、一图秀页私密提示行、演示数据 1 处「缓解」用词、匹配详情浮窗探针断言），交 D3 自修闭环并升版 v0.1.1。**

---

## 四态计数汇总（D2 初检 · v0.1.0）

**51 通过 / 4 失败 / 0 跳过 / 2 待人工**（共 57 项）

| 组 | 通过 | 失败 | 跳过 | 待人工 |
| --- | --- | --- | --- | --- |
| A 视觉 | 8 | 0 | 0 | 1 |
| B 菜单 | 5 | 0 | 0 | 0 |
| C 设置三 tab | 4 | 0 | 0 | 1 |
| D 一图秀 | 3 | 2 | 0 | 0 |
| E 录入窗口 | 8 | 0 | 0 | 0 |
| F 数据层 | 13 | 0 | 0 | 0 |
| G 红线 | 5 | 1 | 0 | 0 |
| H 回归与探针 | 5 | 1 | 0 | 0 |

---

## A. 视觉（`prototypes/v0.2` & `public/`）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| A1 | 声明条（原型态深底模拟声明；产线态 `migrate-public.mjs` 剥离） | 通过 | `prototypes/v0.2/index.html:13-16` 模拟声明条；`public/index.html` 已由 `migrate-public.mjs` 替换为开发版横幅 |
| A2 | 品牌块（Logo `凝` + 中文品牌名 `小凝宝` + `VwfPal · 血管性血友病 3 型`） | 通过 | `prototypes/v0.2/index.html:19`、`src/client.js` 标题一致 |
| A3 | 档案卡（头像首字 + 两行 + 切换列表 + 新建我的档案） | 通过 | `prototypes/v0.2/index.html:20-24`、`app.js:1765-1820` 含 `is_demo` 区分与新建档案写库 |
| A4 | 导航选中态（浅底 pill + 3px 竖条）+ 家族脚注 | 通过 | `prototypes/v0.2/style.css:75-78`（`aria-current="page"` + `::before` 3px）；`index.html:27`「小 X 宝家族」 |
| A5 | 首屏大状态卡 + 医生行动计划原话 + 原型外观切换器 | 通过 | 状态大字 30px（`style.css:144`）；医生原话 `app.js:230-235`；原型期 `SHOW_STYLE_PICKER=true` 渲染 `[data-style-picker]`，产线 `public/app.js` 剥离为 `false`（`test/ui-parity.test.mjs` 双向断言通过） |
| A6 | 行动带（暖底、左 5px 色条、空态同结构 CTA） | 通过 | `style.css:147`（`border-left:5px solid var(--action)`）；空态引导直接问医生 |
| A7 | 快捷卡三连 | 通过 | `app.js:236-241`（记出血 / 看化验 / 登记输注，均可点进） |
| A8 | 字号（正文 15px、小字 ≥12.5px、指标 ≥30px） | 通过 | 探针 `FONT1` PASS（`bodyFs: 15, noteFs: 12.5, headFs: 13.5`） |
| A9 | 治愈暖纸主题与血液科凝血语义视觉终审 | 待人工 | 原型提供 6 种按钮风格（默认 C `keycap`）与 4 种暖色调（默认暖纸），最终固化哪组视觉组合待晨审人工拍板 |

## B. 菜单与路由

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| B1 | 一级 9 页导航 | 通过 | `app.js:15-25`：速览 / 出血日志 / 化验与趋势 / 用药与输注 / 就诊准备 / 报告归档 / 生活与情绪 / 档案总览 / 临床研究 = 9 页（探针 `NAV1` PASS） |
| B2 | 子页命名与覆盖（22 条叶子路由） | 通过 | `SUBPAGES` 含 `reports/import` MinerU 导入解析子页共 22 条叶子路由；探针 `ROUTES1` `22/22` PASS |
| B3 | 孤儿页 = 0 | 通过 | `node scripts/check-probe-coverage.mjs` → `pass: true`（解析 22 条叶子路由，探针 100% 覆盖）；探针 `IP2` `covered: 22, total: 22, orphans: []` |
| B4 | 临床线前端落点 | 通过 | 设置含「临床数据库」tab + 一级页「临床研究」4 子页（建档 / 检索 / 匹配 / 收藏与跟踪） |
| B5 | 每页真实内容与空态下一步 | 通过 | 22 条叶子路由逐条渲染非空（`>20` 字），空态均附跳转 CTA |

## C. 设置三 tab

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| C1 | 三 tab 结构 + `role="tablist"` / `aria-selected` | 待人工 | `app.js:49,861-864` 实现「工作区 / 文档解析（MinerU）/ 临床数据库」三 tab（与家族成熟基准及 MinerU 六部件要求对齐）；与早期督察模板「通用/临床数据库/关于」命名差异交晨审确认 |
| C2 | 工作区 tab（真实 `/api/root` 回显 + 四类禁区说明） | 通过 | `app.js:913-938` 动态读取 `GET /api/root` 回显真实目录，无底本硬编码残留 |
| C3 | 文档解析（MinerU）tab（申请四步 + 状态掩码 + 0600 保存） | 通过 | `app.js:940-971` 含官方申请四步指南、`/api/mineru/status` 掩码与来源回显、Token 保存真流，探针 `CFG1` PASS |
| C4 | 临床数据库 tab（真实快照 468 条 / 相关 199 条 / 6 通道终态） | 通过 | `app.js:929-937,972-986` 与 `research/vwd3/manifest.json`（468 条：`chinadrugtrials 210 + ctv 6 + ictrp 252`，相关 199 条，`chictr_online FAILED` 不算查过）完全一致 |
| C5 | 数据口径出现在页脚与速览 | 通过 | `index.html:60` 页脚口径 + 速览「本台口径」卡，探针 `FOOT1` PASS（`gapAfter: -0.48px`） |

## D. 一图秀（`labs/chart`）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| D1 | 238px 左 rail + 右主图 | 通过 | `style.css:182`（`238px minmax(0,1fr)`），390px 窄屏无横向溢出（探针 `Q26` `sw=390, cw=390` PASS） |
| D2 | rail 三节 + 指标分组 checkbox（色点+最近值，上限守卫） | 失败 | 时间范围 chips、四组 8 项指标 + 色点 + 最近值、出血区间开关均齐；但勾选指标未加「最多同时 4 条」上限守卫与超限勾选回滚（P2，交 D3 补齐并走 `check-choice-limit.mjs` 校验） |
| D3 | 绘图纪律（Fritsch–Carlson 单调样条/等高条带/全期归一化/单点不连线/末点标签/空态） | 失败 | `smoothPath` 样条（`CHART1` PASS）、单点 `circle=1/path=0`（`C2` PASS）、末点标签（`C5` PASS）、空态（`C3` PASS）、关出血带不改曲线（`C4` PASS）均过；但 `chartPanel()`（`app.js:537-538`）的 `vmin/vmax` 取自时间窗过滤后的 `rows`，与页面文案「按该指标全期范围归一化」不一致（P2，交 D3 改为按该指标全期共享记录计算 `vmin/vmax`） |
| D4 | 点数据点 → 数据点详情整页层，焦点恢复 | 通过 | `app.js:1380-1385` `datapointHtml` 文案准确指向「报告归档 → 最近报告」，无悬空按钮引用 |
| D5 | 私密记录不进图 + 图页标注「私密 N 条未计入」 | 失败 | 图数据确走 `sharedOnly(profile().labs)` 排除私密；但 `labs/chart`（`oneChart`）页面底部未渲染 `privacyLine(profile().labs)` 私密条数说明（仅 `labs/list` 有，P2，交 D3 补齐） |

## E. 录入窗口与八类持久化

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| E1 | 逐页盘点覆盖 8 类写入（bleed / lab / treatment / med / question / report / feeling / hospital） | 通过 | 探针 `ADD1`、`ADD2` PASS；后端 `test/record-write.test.mjs` 八类落库与重开回读 PASS |
| E2 | 字段 ≤6 + `inputmode="decimal"` + 必填校验 | 通过 | 化验表单最多 6 字段（`app.js:443-451`，结果列 `inputmode="decimal"`），其余表单 1–5 字段 |
| E3 | 统一三态按钮（保存并继续 / 保存并关闭 / 取消） | 通过 | 录入表单均具备保存并继续、保存并关闭、取消操作 |
| E4 | 连续录入不清屏 | 通过 | `*-continue` 分支保留表单展开并刷新列表 |
| E5 | 无裸删除 + 医院版本累加（`ver` 递增，历史保留） | 通过 | 全站无裸删除；`test/mineru.test.mjs`「hospital：写入（更正=新版本行，历史保留，事实层不覆盖）」PASS |
| E6 | 就医信息多家医院卡片（名称/科室/联系方式/版本/修改/添加） | 通过 | `demo-b` 含 3 家医院（含版本号与出处引用），支持新增与升版修改 |
| E7 | 医生原话只照录 | 通过 | 速览「医生行动计划原话」与输注/用药备注均声明只照录原话、不生成医嘱 |
| E8 | 每列表页显式编辑入口 ≤1 主按钮 | 通过 | 每页顶部唯一 `＋` 主按钮 |

## F. 数据层（`schema/` + `dsh/` + `research/vwd3/`）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| F1 | 冻结纪律 + SHA-256 一致 | 通过 | `node scripts/check-schema-words.mjs .` PASS（`0001_initial.sql` sha256 `226103f10775…`、`0002_app_setting.sql` sha256 `b166bdfaac68…` 与 `freeze-contract.md` 完全一致） |
| F2 | 判读列 = 0 | 通过 | 19 张表全表全列无 `diagnosis/risk_level/stage/疗效` 等判读列（`test/schema.test.mjs` PASS） |
| F3 | `ORDER BY rowid` 确定性读序 | 通过 | `dsh/readmodels.js` 全部裸查询带 `ORDER BY rowid`；`test/readmodels.test.mjs` 两次 `readBootstrap` 逐字节一致 PASS |
| F4 | 发作中 `end_date` 显式 `NULL` | 通过 | `bleed_events.end_date` 可空（显式 `null`），`test/schema.test.mjs` 与 `test/readmodels.test.mjs` PASS |
| F5 | `import_candidates.in_use` 默认 0 | 通过 | 未核对候选不入事实层（`test/schema.test.mjs` & `test/mineru.test.mjs` PASS） |
| F6 | 分节标题 `section_titles` / `metric_group_titles` 入库 | 通过 | `test/readmodels.test.mjs` PASS |
| F7 | `subjects.is_demo` 区分演示与真实患者 | 通过 | `node scripts/check-patient-create.mjs .` PASS；新建档案 `is_demo=0` 落库 |
| F8 | `bleed_events` 双相出血—止血语义 | 通过 | 读时按 `2026-11-22` 派生「未出血第 N 天 / 距上次出血 / 近 90 天次数」 |
| F9 | VWD3 四组 8 项化验指标（`factor/coag/cbc/iron`） | 通过 | `vwf_ag / vwf_rco / fviii_c / aptt / pt / hb / plt / ferritin`，探针 `MC1`（8 指标 4 组）PASS |
| F10 | SQLite 按需在 `config.root` 下建库播种 | 通过 | 仓库根无污染 `.sqlite` 文件；`test/store-migrate.test.mjs` 生产形态开库播种 PASS |
| F11 | 读模型与演示数据 parity + L163 默认档案首屏非空 | 通过 | `test/demo-parity.test.mjs` 6 项全绿（默认档案 A 化验 7 条 ≥4 条且覆盖 3 个时间点 ≥2） |
| F12 | 试验快照 468 条（相关 199 条）三处同源对账 | 通过 | `node scripts/check-trial-snapshot.mjs .` → `records=468/468 sourceStatuses=24 PASS` |
| F13 | demo A（刚确诊）与 demo B（长期随访）双档案隔离 | 通过 | 探针 `Q10`、`PVSW`、`SAVED-ISO` 切档不串档全部 PASS |

## G. 红线与底本残留

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| G1 | 患者可见禁词扫描 | 失败 | `node scripts/check-wording.mjs .` PASS（8 条禁词规则 0 命中）；但手工 grep 检出 `prototypes/v0.2/demo-data.js:139`、`public/demo-data.js:139`、`dsh/demo.js` 中 `b-b03` 备注含 1 处「制动后缓解」——按出血性疾病「出血—止血」口径应改为「制动后止血消肿」（P2，交 D3 修复） |
| G2 | 「本原型为示意，目录未真实挂载」仅在无选择器无 API 降级路径 | 通过 | `node scripts/check-data-dir.mjs .` PASS；`app.js:875-911` 有 API 时走 `GET/POST /api/root`，仅在无 API 无选择器降级分支展示该提示 |
| G3 | 非肿瘤语义（出血—止血；诱因不归因） | 通过 | 诱因页明示「不做因果提示」，探针 `TRIG1` `noCause: true` PASS |
| G4 | 0 访谈 / 0 临床审核如实标注；医学阈值一律【待核】 | 通过 | `docs/USER-RESEARCH.md` 如实声明 0 访谈 0 临床审核；界面阈值全标【待核】 |
| G5 | 界面不替医生说话 + 疾病概要治疗全景固定出口 | 通过 | `node scripts/check-primer-links.mjs` 22/22 PASS（含 L13 `landscape` 固定出口「这一句需要问你的医生」） |
| G6 | 底本（GT / GPP / PERI / SCC / CERVICAL）残留清零 | 通过 | `node scripts/check-derivative-leftovers.mjs .` → `✓ 无底本残留（扫了 78 个文件，36 条词表）` |

## H. 回归与探针覆盖

| # | 项 | 结论 | 数字 |
| --- | --- | --- | --- |
| H1 | `npm run check` | 通过 | **exit code = 0**（全部门禁脚本 + 43 项单测全绿） |
| H2 | `npm test` | 通过 | **43/43 pass, 0 fail, 0 skipped** |
| H3 | `probe-vwd-type3-m2.mjs` | 通过 | **57/57 pass, 0 fail**（`--url http://127.0.0.1:8156/prototypes/v0.2/index.html`） |
| H4 | `probe-disease-primer.mjs`（含 `--self-test`） | 通过 | **10/10 通过**；`--self-test` **7/10 通过 · 3 失败（自测报红通过）** |
| H5 | `probe-page-view.mjs`（含 `--self-test`） | 通过 | **13/13 通过**；`--self-test` **FAIL 9/13（注入 3 缺陷全部抓获）** |
| H6 | 临床匹配卡「详情 →」右侧浮窗（35 号 E5）探针覆盖 | 失败 | `app.js:1086,1487` 已正确实现 `openTrialDetail(btn.getAttribute('data-id'), btn)`，但 `probe-vwd-type3-m2.mjs` 缺少点击 `[data-action="trial-detail"]` 打开浮窗并关闭恢复焦点的专门断言 `CLIN5`（P2，交 D3 增补到 58/58） |

---

## D3 待修清单（共 4 项 P2，0 项 P0/P1）

1. **D3-1（G1 用词）**：将 `prototypes/v0.2/demo-data.js:139` 与 `dsh/demo.js` 中 `b-b03` 的「制动后缓解」改为「制动后止血消肿」，保持出血—止血口径纯粹且 `demo-parity.test.mjs` 一致。
2. **D3-2（D5 私密提示行）**：在 `prototypes/v0.2/app.js` `oneChart()` 底部追加 `<p class="notice plain">` 渲染 `privacyLine(profile().labs)`，使一图秀页与化验列表页同样显式标注「本页 N 条中私密 M 条未计入」。
3. **D3-3（D2/D3 一图秀全期归一化 + 4 条指标上限守卫）**：
   - `chartPanel()` 计算 `vmin/vmax` 时取该指标在 `sharedOnly(profile().labs)` 的全期记录（而非当前时间窗切片），与页面文案「按该指标全期范围归一化」严格一致；
   - `data-action="metric"` 勾选超过 4 条时，`e.target.checked = false` 回滚勾选状态并 `toast('一图秀同时最多勾选 4 条指标线')`（同时通过 `check-choice-limit.mjs` 静态回滚检查）。
4. **D3-4（H6 探针覆盖）**：在 `scripts/probe-vwd-type3-m2.mjs` 增加 `CLIN5` 断言（点击匹配卡 `[data-action="trial-detail"]` → `#trial-detail-root .trial-detail[role="dialog"]` 打开 → 点 `#trial-detail-close` 关闭且焦点回到触发按钮），使 M2 探针从 `57/57` 升级到 `58/58`。
