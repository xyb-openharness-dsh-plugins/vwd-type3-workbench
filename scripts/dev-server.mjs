#!/usr/bin/env node
/**
 * 独立启动：`npm start -- --root <资料目录>`（不装 Desktop 也能看开发版）。
 *
 * 与宿主里跑的是**同一份** createHandler + 同一个 Workbench：独立启动 API_BASE=''，
 * 宿主里 API_BASE='/api/vwd3'。两种形态都由 test/api-base.test.mjs 与 ui-parity 兜底。
 */
import { parseArgs } from 'node:util';
import { Workbench } from '../dsh/workbench.js';
import { createHandler } from '../dsh/server.js';
import { DEV_PORT } from '../lib/identity.js';
import { version, displayVersion, build as buildDate } from '../lib/version.js';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const { values } = parseArgs({ options: { root: { type: 'string' }, port: { type: 'string' } } });
/* 位置参数兜底只接受非选项 token（--port 单独传时 process.argv[2] 是 '--port'，不能当资料目录） */
const positional = process.argv.slice(2).find((a) => !a.startsWith('--') && a !== (values.port ?? ''));
const root = values.root || positional;
if (!root) {
  console.error('用法：npm start -- --root <用户资料目录>\n（本机目录由用户明确指定；不接受主目录/桌面/下载根/tmp）');
  process.exit(2);
}
const forbidden = [/^\/$/, /^\/Users\/[^/]+$/, /\/Desktop$/, /\/Downloads$/, /^\/tmp/, /^\/private\/tmp/];
if (forbidden.some((re) => re.test(root))) { console.error(`✗ 拒绝把 ${root} 当资料目录（主目录/桌面/下载根/tmp）`); process.exit(2); }

const port = Number(values.port || process.env.PORT || DEV_PORT);
const workbench = new Workbench({ root });
workbench.open();
const handler = createHandler({
  apiBase: '',
  publicDir: join(dirname(fileURLToPath(import.meta.url)), '..', 'public'),
  services: {
    version, displayVersion, buildDate,
    capabilities: ['bootstrap', 'profile', 'health', 'data-root', 'subjects', 'records'],
    bootstrap: () => workbench.bootstrap(),
    trialMatch: (keyword) => workbench.trialMatch(keyword),
    /* 与宿主形态共用同一个 Workbench 方法：dev 与装机的读模型必须是同一条路径，
       否则"本地验过、装进去不一样"（ATTR 第 6 类的常见成因）。
       资料目录与档案也走同一份：页面「配置目录」「新建我的档案」在独立启动必须可用。 */
    dataRoot: () => workbench.dataRoot,
    setDataRoot: (dir) => workbench.setDataRoot(dir),
    mineruStatus: () => workbench.mineruStatus(),
    saveMineruToken: (input) => workbench.saveMineruToken(input),
    mineruImport: (input) => workbench.mineruImport(input),
    mineruExtractLocal: (input) => workbench.mineruExtractLocal(input),
    mineruCloudExtract: (input) => workbench.mineruCloudExtract(input),
    mineruVerify: (input) => workbench.mineruVerify(input),
    saveHospital: (input) => workbench.saveHospital(input),
    listSubjects: () => workbench.listSubjects(),
    createSubject: (input) => workbench.createSubject(input),
    addRecord: (input) => workbench.addRecord(input),
    deleteSubject: (key) => workbench.deleteSubject(key),
  },
});
const { createServer } = await import('node:http');
createServer(handler).listen(port, '127.0.0.1', () => {
  console.log(`VWD3 工作台开发版：http://127.0.0.1:${port}/  （资料目录 ${root}）`);
  console.log(`健康检查：http://127.0.0.1:${port}/api/health`);
});
process.on('SIGINT', () => { workbench.close(); process.exit(0); });
