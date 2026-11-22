# 里程碑证据账 · VWD3 工作台（小凝宝 VwfPal，逐里程碑登记）

| 里程碑 | 交付物 | 验证命令与关键输出（原文数字） | 未验证项 |
| --- | --- | --- | --- |
| M0 | issue #92 自动认领（`claim`+`claimed` bot 回执）+ init 269 文件 + `cordis.patch.yml` `config.root: !!js dshHomePath('vwd3')` | `gh issue view 92 -R xyb-openharness-dsh-plugins/.github` → `@samqin123 已认领 ✅` | — |
| M1 | `docs/MEDICAL-CONSTRAINTS-DRAFT.md`（十主题 T1–T10）/ `docs/SOURCES-LEDGER.md`（S01–S08）/ `docs/DIFF-MATRIX.md` / `SPEC` / `SCENARIOS` / `PATIENT-FLOW` / `USER-RESEARCH` / `INTERACTION-DESIGN` | 字面重名率 `0/10 = 0%`；结构主题同构率 `3/10 = 30.0% ≤ 70%` | 0 患者访谈 · 0 临床审核（如实声明）；2025 指南 #84 PDF 原件 SSL 重置（`curl exit 35`），如实标二次来源 |
| M2 | `prototypes/v0.2/` 八件套 + `docs/screenshots/v0.1-*.png` 10 张真渲截图 | `probe-vwd-type3-m2.mjs`：**58/58 pass, 0 fail**；`probe-disease-primer.mjs --url http://127.0.0.1:8158/prototypes/v0.2/index.html`：**10/10 通过**（`--self-test` 7/10 · 3 FAIL 验红）；`probe-page-view.mjs`：**PASS 13/13**（`--self-test` FAIL 9/13 验红）；`check-primer-links.mjs`：**22/22 通过** | 真机视觉终审待晨审确认 |
| M3 | `schema/0001_initial.sql` + `schema/0002_app_setting.sql` + `schema/freeze-contract.md` + `docs/SCHEMA.md` | `node scripts/check-schema-words.mjs .` → `pass: true`（19 张表、0 判读列；sha256 `226103f10775…` / `b166bdfaac68…` 与账本一致） | — |
| M4 | `scripts/fetch-vwd3-trials-2026.mjs` + `research/vwd3/` 四件套 | `node scripts/check-trial-snapshot.mjs .` → `records=468/468 sourceStatuses=24 PASS`（`chinadrugtrials=210, ctv=6, ictrp=252`，相关 `199` 条；`chictr_online` `FAILED` 如实披露不算查过） | `chictr_online` 上游 `UPSTREAM_UNKNOWN_ERROR` |
| M5 | `dsh/` + `lib/` + `src/client.js` + `public/` + `scripts/dev-server.mjs` + 11 个单测文件 + 版本 `0.1.1` 十处同源 | `npm run check` **exit=0**；`npm test` **43/43 pass**；`npm run audit` **44/44 通过**；E2E HTTP 实测四条不可让步与 MinerU 六部件全通（云端假 Token 实测 `HTTP 401 -> UNAUTHORIZED`） | MinerU 云端真实有效 Token 成功路径未实测（本机无有效云 Token） |
| M6 | `release/xyb-community-vwd-type3-workbench-0.1.1.tgz` + DSH Desktop profile 装机 | tgz 53 文件 · sha256 `127086ad69eabc05e263723141358341bc28423e874fd788a3579f96de325fca`；`pnpm add -w` 成功；`bundles: 85 -> 86`；`check-profile.mjs --only vwd-type3` → `1/1 通过`（全量 `61/63`） | Desktop 重启后列表可见与真机三条点击（V3 待人工，不重启宿主） |
| M7/M8 | `docs/release-draft/RELEASE-NOTES-0.1.1.md` + `docs/release-draft/BACKLOG-PR-STEPS.md` | 冻结草稿未执行 | 待维护者授权 |
| M9 | `xyb-workbench-starter` 回流（L164 + 模板与门禁加固） | `node scripts/check-starter.mjs` PASS + `npm test` PASS | starter 本地 commit 未 push |
