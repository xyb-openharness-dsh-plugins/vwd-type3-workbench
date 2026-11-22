# Release notes 草稿 · v0.1.2（冻结待授权）

- 包：`xyb-community-vwd-type3-workbench-0.1.2.tgz`
- sha256：`ae7f4a52d75fb5816385973286d026bbc1b9832faff720cea39ff83ac0596584`
- 变更：
  - 品牌名称定名为「**小友宝**」（小友宝 VwfPal · 血管性血友病 3 型工作台），消除与家族已存工作台的重名冲突。
  - 侧边栏与顶栏 Brand Mark 更新为「**友**」（原为「凝」）。
  - 十处版本与品牌同源升版（`VERSION`、`package.json`、`lib/version.js`、`src/client.js`、`lib/client.js`、`prototypes/v0.2/index.html`、`prototypes/v0.2/app.js`、`scripts/migrate-public.mjs`、`README.md`、`CHANGELOG.md`）。
  - 产线重新定点移植并同步至 `public/`，重新打包安装到本机 DSH Desktop profile 验证通过（`check-profile` 1/1 通过）。
- 已知限制：V3 真机走查待人工（不重启宿主）；医学阈值与重组 VWF 国内审批状态全部【待核】；`chictr_online` 通道 `FAILED`（如实记录，不计入查过）；2025 版《86 个罕见病病种诊疗指南》第 84 篇官方 PDF 原件因直连 SSL 重置未取得，如实标注据官方通知页目录二次来源。
- 发布动作（`git tag v0.1.2` + GitHub Release 附 tgz+sha256 + CHANGELOG 发版段）**未执行**，等维护者明确授权（M7 冻结）。
