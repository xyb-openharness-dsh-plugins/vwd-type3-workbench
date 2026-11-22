# BACKLOG 回填 PR 步骤草稿（31 号口径，冻结待授权）

1. `cd ~/Downloads/.github`（确认本地 `.github` 仓工作区干净）
2. `git pull --ff-only origin main`（改 `BACKLOG.md` 前先拉取最新 `main`）
3. 编辑 `BACKLOG.md`：R2 罕见病表 #84 行「血管性血友病 3 型（Von Willebrand Disease Type 3）」状态列 `⬜` → `🔵`（`2026-11-22` · issue #92 认领 + `vwd-type3-workbench` 开发版装机）
4. 只改状态列与仓库登记，不动其他行
5. `git checkout -b backlog/vwd3-status && git commit -am "docs(backlog): mark #84 vwd-type3-workbench in progress" && git push -u origin backlog/vwd3-status` → 提 PR 到 `.github` `main`
6. PR 描述引用 issue #92 与 `vwd-type3-workbench` commit
- **未执行**：等维护者明确授权（M8 冻结）。
