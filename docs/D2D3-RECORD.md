# D2 独立体检 + D3 验收自修 · 处理记录（2026-11-22）

## D2 体检（`docs/INSPECTOR-2026-11-22.md`，审查人不改代码）

四态：**51 通过 / 4 失败 / 0 跳过 / 2 待人工**（共 57 项）。H 组回归：`npm run check` exit=0 · `npm test` 43/43 · M2 探针 57/57 · primer 10/10 · page-view 13/13 · audit 44/44。

## D3 修复映射（全部修复后全量复跑）

| 体检发现 | 级别 | 处理 | 复验 |
| --- | --- | --- | --- |
| D3-1：`demo-data.js:139` `b-b03` 备注含「制动后缓解」 | P2 | `prototypes/v0.2/demo-data.js:139` 改为出血—止血口径「制动后止血消肿」并重跑 `migrate-public.mjs` | `grep -rn "缓解" prototypes/ public/` = 0 命中；`test/demo-parity.test.mjs` PASS |
| D3-2：一图秀（`labs/chart`）底部缺 `privacyLine` 私密条数说明 | P2 | `prototypes/v0.2/app.js` `oneChart()` 追加 `<p class="notice plain">` 渲染 `privacyLine(profile().labs)` | 一图秀页与化验列表页同源展示私密排除条数 |
| D3-3：一图秀 `vmin/vmax` 按当前时间窗而非全期归一化，且勾选未强制 4 条上限回滚 | P2 | `chartPanel()` 改为取 `sharedOnly(profile().labs)` 该指标全期记录算 `vmin/vmax`；`data-action="metric"` 两个入口均加 `pickedCount >= 4` 守卫、`checked = false` 状态回滚与 toast 提示 | `check-choice-limit.mjs` PASS；`C1a/C4/C8` 探针 PASS |
| D3-4：M2 探针缺临床匹配卡「详情 →」右侧浮窗（35 号 E5）点击断言 | P2 | `scripts/probe-vwd-type3-m2.mjs` 新增 `CLIN5`（点击 `[data-action="trial-detail"]` → `#trial-detail-root .trial-detail[role="dialog"]` 打开 → `#trial-detail-close` 关闭并恢复焦点） | `probe-vwd-type3-m2.mjs` **58/58 pass, 0 fail** |

2 项待人工（A9 治愈暖纸与 6 种按钮变体视觉终审、C1 设置三 tab 命名口径）留晨审拍板。D3 修复后 D2 57 项复核为：**55 通过 / 0 失败 / 0 跳过 / 2 待人工**。

## D3 后全量复跑（D1 重跑）

`npm run check` **exit=0** · `npm test` **43/43** · M2 **58/58** · primer **10/10**（`--self-test` 7/10 · 3 FAIL 验红）· page-view **13/13**（`--self-test` FAIL 9/13 验红）· audit **44/44** · ui-parity ✓ · 底本残留扫描 0（78 文件 36 条词表）。

## 改包必升版（0.1.0 → 0.1.1）

`0.1.0` → **`0.1.1`**（`VERSION` / `package.json` / `lib/version.js` / `src+lib client.js` / `prototypes/v0.2/app.js` `APP_INFO` / `prototypes/v0.2/index.html` `#ver-chip`+`#app-version` / `scripts/migrate-public.mjs` 三常量 / `README.md` / `CHANGELOG.md` 十处同源）；打包 `release/xyb-community-vwd-type3-workbench-0.1.1.tgz`（53 文件 · sha256 `127086ad69eabc05e263723141358341bc28423e874fd788a3579f96de325fca`）；装入 DSH Desktop profile（`bundles: 85 -> 86`）；`check-profile.mjs --only vwd-type3` → `✓ @xyb-community/vwd-type3-workbench 0.1.1 1/3 public/ ✓ ✓`（通过 1/1，全量 61/63）。
