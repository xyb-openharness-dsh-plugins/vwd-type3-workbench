# 开发需求与默认值 · 小凝宝 VwfPal（血管性血友病 3 型工作台）

> 无人值守开发窗口（2026-11-22）：不提问、不停等；以下默认值全部记入 §五，汇总进晨审报告待用户追认。

## 一、范围

- 服务主体：已确诊血管性血友病 3 型（VWD3）的成人患者本人 + 照护者/父母代记（见 `docs/USER-RESEARCH.md`）。
- 病程覆盖：确诊后终身随访（双相出血发作—含 VWF 因子替代与抗纤溶止血—缓解期与预防性替代随访—关节与缺铁监测）；不含诊断鉴别引导或分型判定。
- 一期场景：`docs/SCENARIOS.md` S1–S10；暂缓项明确列出。

## 二、四条不可让步（本仓落点）

1. **配置目录真入口**：顶栏「配置目录」优先调用 `bridge.uiWorkspace.pickDirectory()`，拿不到才降级 `showDirectoryPicker`；主目录本身 / 桌面 / 下载根目录 / tmp 在客户端与服务端双重硬拒；落点 `cordis.patch.yml` 的 `config.root: !!js dshHomePath('vwd3')` + `dsh/index.js` 真读 `config.root`，选完回显并持久化至 `app_setting`。
2. **临床试验四段齐全**：按 35 号实现建档（仅已确认字段）→ 检索（关键词/病理/状态/阶段/地区，按条件排、不掺分）→ 匹配（`pct = 符合 ÷ 已对照`、待确认按 0 计、四档分层、可对照 <2 不给百分数、证据链三态）→ 呈现/收藏（`saved_trial`，拒收零副作用）；卡头写清候选池口径与快照日期，`trialMatch` 返回全表计数 `total` 与 `honestyNote`。
3. **demo 之外可新建患者并写进 sqlite**：顶栏/侧栏档案级「新建我的档案」→ `POST /api/vwd3/profiles`（及 `/subjects` 别名兼容）→ `INSERT INTO subjects(..., is_demo=0)`；新建后立即切换、整页联动；多档案可列可切，会话与草稿按档案隔离；八类记录（`bleed / lab / treatment / question / hospital / report / doc / mind`）与私密切换均走 API 落库，刷新仍在。
4. **模块完整性（MinerU 六部件零占位）**：按 `templates/MINERU-SIXPART.md` 接通路由、services（`dsh/index.js` 与 `scripts/dev-server.mjs` 双形态同源）、UI（设置 MinerU tab 真表单 + 报告归档「导入解析」子页四步指南与候选核对表）、测试（`test/mineru.test.mjs` 四组 E2E）；全站零「表单为占位 / 未接入 MinerU」桩文案。

## 三、验收门禁

- 六件门禁（随 `npm run check`）：`check-data-dir` / `check-trial-chain` / `check-patient-create` / `check-trial-snapshot`（无 `--if-present`）/ `check-trial-matching` / `check-placeholder-free`；每件 `--self-test` 必须能红。
- 面板契约：`node scripts/check-agent-pane-contract.mjs .`（含 `--self-test`）。
- 探针：`probe-vwd-type3-m2.mjs` · `probe-disease-primer.mjs`（P1–P9）· `probe-page-view.mjs`（A1–A10），`--url` 均指向本仓 `prototypes/v0.2/index.html`，且 `--self-test` 能红。
- 家族一致性：`npm run audit`（`check-conformance.mjs`）0 失败。

## 四、隐私三出口

私密行（`is_private=1` 或 `private: true`）在读模型与前端过滤函数层统一排除：看板摘要预览 / 导出 / AI 上下文三出口共用同一过滤函数；页面内显式标注「N 条中私密 M 条未计入」；更正保留历史版本标记。

## 五、可回退默认值（待晨审追认）

| # | 默认值项 | 取值 | 回退方式 |
| --- | --- | --- | --- |
| D-1 | 品牌占位名 | 小凝宝 VwfPal（血管性血友病 3 型工作台） | 维护者定名后同步十处版本/品牌位 |
| D-2 | 病种选择 | 血管性血友病 3 型（《86 个罕见病病种诊疗指南（2025 年版）》#84，R2，T2 按整仓标准执行） | 见 `docs/DEV-PLAN.md` 选择理由 |
| D-3 | 服务主体 | 已确诊 VWD3 的成人患者本人 + 照护者/父母代记 | 真实患者访谈后可按成人/儿童分设视角 |
| D-4 | 视觉风格与色调 | 治愈暖纸（Healing Paper）+ 按钮效果 **C keycap（键帽）** + 色调 **暖纸**；原型保留 `SHOW_STYLE_PICKER = true`，开发版构建期置 `false` | 用户可在原型点选 A–F 变体与四色调后改默认 |
| D-5 | MinerU 接入 | **六部件全链接通**：密钥落 `~/.vwd3-workbench/vwd3/mineru-token`（0600，env `MINERU_TOKEN` 仅兜底）；本机抽取 txt/md/csv 必过 E2E；云解析真实实现（无有效 Token 时按 `NO_TOKEN` / `UNAUTHORIZED` 如实分类） | 用户填入有效 MinerU Token 后云通道即刻可用 |
| D-6 | TODAY 冻结日期 | `2026-11-22`（原型演示基准日） | 宿主态由 `/api/bootstrap` 注入运行日或保持合成快照一致性 |
| D-7 | 医学阈值与适应证 | VWF:Ag / VWF:RCo / FVIII:C 诊断分界、预防性替代剂量及重组 VWF 中国 NMPA 适应证一律【待核】占位，只呈现化验原值与医生原话 | 临床审核补位后更新证据台账 |
| D-8 | 对外发布冻结 | M7 tag/Release 与 M8 BACKLOG 回填 PR 只写草稿存 `docs/release-draft/`，不执行公开发布 | 用户晨审授权后执行 |

## 六、来源与红线（K1–K6）

- **K1 不做诊断与分型**：不根据 VWF:Ag / FVIII:C 数值自动判断 1/2/3 型或与血友病 A 鉴别。
- **K2 不做风险与严重度分级**：不根据出血次数或因子水平输出“高危/重度发作/疗效良好”，不内置 ISTH-BAT 自动计分。
- **K3 不推荐用药与制品替代**：不建议“改用某浓缩物/加量/停药”，只记录医生处方原话与明确标注“须含 VWF 还是纯 FVIII 以医嘱为准”的核对问题。
- **K4 中国适应证只认中国官方来源**：境外（FDA/EMA）批准的重组 VWF（vonicog alfa）等不外推为中国已批，中国状态标【待核】。
- **K5 私密三出口代码级隔离**：月经量、遗传家族史、心理困扰等标私密后绝不进入看板摘要、导出文件与 AI 提示词。
- **K6 0 访谈 0 临床审核诚实声明**：在首页、疾病概要、README 与签认文档中显式标注。
