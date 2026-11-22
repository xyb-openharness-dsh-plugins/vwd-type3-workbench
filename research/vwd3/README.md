# research/vwd3 · 血管性血友病 3 型（VWD3）临床试验快照（M4）

- 采集时间：2026-11-22（snapshotDate 见 manifest.json）
- 唯一入口：unified-trial-mcp（MCP stdio；脚本 scripts/fetch-vwd3-trials-2026.mjs）
- 查询词：血管性血友病 / Von Willebrand Disease / Type 3 von Willebrand / von Willebrand factor
- 快照：468 条（合并前 468；bySource chinadrugtrials=210, ctv=6, ictrp=252）；**相关 199 条**（标题匹配 `/von\s*willebrand|\bvwd\b|\bvwf\b|血管性血友病/i`）
- 通道终态：chinadrugtrials SUCCESS · xyb_chinadrugtrials_archive NO_RESULTS · chictr_online **FAILED**（不算「查过」）· chictr_pancreatic_archive NEEDS_SETUP · ctv SUCCESS · ictrp SUCCESS
- 四件套：manifest.json · trials-2026.jsonl · vwd3_trials_2026.sqlite · 本 README
- 对账：node scripts/check-trial-snapshot.mjs .（manifest.recordCount = jsonl 行数 = sqlite trials 行数）
- 口径：登记 ≠ 有效 ≠ 安全 ≠ 可入组；状态一律「登记状态，未核实」；相关 0/少 ≠ 没有研究（检索词命中才进池）
