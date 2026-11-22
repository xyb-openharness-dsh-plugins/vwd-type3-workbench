#!/usr/bin/node
/**
 * public/ 定点移植（小凝宝 VwfPal · VWD3 工作台版）：**复制原型 → 定点替换**，不手抄。
 *
 * 替换点（只有这些，其它与原型逐字符相同——ui-parity 口径）：
 *   1. index.html：加 noindex；「交互原型」条改开发版措辞；ver-chip 与页脚版本/构建日期
 *      走 __VERSION_DISPLAY__ / __BUILD_DATE__ 占位（server.js 注入，两种形态同一份文件）；
 *   2. app.js：SHOW_STYLE_PICKER 置 false（开发版剔除风格预览选择器）；APP_INFO 版本/构建走占位符；
 *      boot 后追加「bootstrap 混合数据源」块——宿主形态拉 /api/bootstrap（读模型还原 demo 形状），
 *      file:// 与拉取失败一律回退演示数据（禁裸 throw，禁白屏）。
 *   3. style.css / demo-data.js / trial-match.js / primer-data.js / primer.js / primer.css：
 *      逐字节复制。
 *
 * 内置 L162 三道闸：
 *   ① sub() 函数 replacement + 替换未命中直接抛；
 *   ② assertHtmlIntegrity()（属性缺闭引号 / 标签内嵌 < / script·style 开闭不平衡）；
 *   ③ assertCodeIntegrity()（源里 $$( 在产物里必须一个不少）+ SHOW_STYLE_PICKER 必须置 false。
 *
 * 用法：node scripts/migrate-public.mjs [--check] [--self-test]
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC = join(ROOT, 'prototypes/v0.2');
const OUT = join(ROOT, 'public');
const CHECK = process.argv.includes('--check');
const FILES = ['index.html', 'app.js', 'style.css', 'demo-data.js', 'trial-match.js', 'primer-data.js', 'primer.js', 'primer.css'];

const TITLE_OLD = '<title>小凝宝 VwfPal · 血管性血友病 3 型工作台（交互原型 v0.2）</title>'; // leftover-allow: 定点移植替换源常量
const TITLE_NEW = '<title>小凝宝 VwfPal · 血管性血友病 3 型工作台</title>\n<meta name="robots" content="noindex,nofollow">';
const BAR_OLD = '    <span>交互原型 v0.2 · 全部为模拟资料 · 合成示例</span>\n    <span>仅本页演示 · 未接入 DSH/AI</span>';
const BAR_NEW = '    <span>开发版 · 本机数据 · 不上传 · AI 面板由宿主提供 · 业务数据仍为演示内容直到导入真实资料</span>\n    <span>版本 <b>__VERSION_DISPLAY__</b></span>';
const CHIP_OLD = '<span class="ver-chip" id="ver-chip">v0.1.1</span>';
const CHIP_NEW = '<span class="ver-chip" id="ver-chip">__VERSION_DISPLAY__</span>';
const FOOT_OLD = '<b id="app-version">v0.1.1</b><em id="app-build">BUILD_DATE_LITERAL</em>';
const FOOT_NEW = '<b id="app-version">__VERSION_DISPLAY__</b><em id="app-build">__BUILD_DATE__</em>';
const APPINFO_OLD = "var APP_INFO = { version: 'v0.1.1', build: 'BUILD_DATE_LITERAL' }";
const APPINFO_NEW = "var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }";
const PICKER_ON = 'var SHOW_STYLE_PICKER = true';
const PICKER_OFF = 'var SHOW_STYLE_PICKER = false';

const BOOT_BLOCK = `

/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）──
   宿主形态优先 bootstrap（读模型还原 demo 形状，parity 由测试断言）；
   file:// 与拉取失败回退演示数据：不裸 throw、不白屏。 */
;(function () {
  var apiBase = "__API_BASE__"; /* 令牌会被宿主注入成字符串字面量；禁止把令牌挂在 window 对象上 */
  if (location.protocol === 'file:') return; /* 独立双击打开：走演示态，未接通后端，页面已明说 */
  /* 部署态：AI 对话由宿主原生面板承载（agent-draft 契约）——页面内「AI 对话（演示）」坞整体退场 */
  if (window.parent !== window) {
    for (var dieId of ['agent-pane', 'agent-splitter', 'agent-toggle']) {
      var dead = document.getElementById(dieId)
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    var app = window.VWD3_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.state.page = 'dash'
      app.state.sub = {}
      app.state.range = 'all'
      app.state.picked = { '血红蛋白': true, '因子VIII活性': true, 'VWF抗原': false, 'VWF活性(RCo)': false, 'APTT': false, 'PT': false, '血小板计数': false, '铁蛋白': false }
      app.render()
    }
    window.VWD3_API_BASE = apiBase
    console.info('[workbench] 已切换到本机数据库数据（' + b.profiles.length + ' 个档案）')
  }).catch(function (e) {
    console.warn('[workbench] bootstrap 不可用，继续使用演示数据：', String(e && e.message || e))
  });
})();`;

function sub(text, pattern, replacement, label) {
  const before = text;
  const out = text.replace(pattern, () => replacement);
  if (out === before) {
    throw new Error(`migrate-public: 替换点未命中（${label}）——原型文案可能改了；先对齐 TITLE_OLD/BAR_OLD 等常量，不许静默 no-op`);
  }
  return out;
}

export function assertHtmlIntegrity(text, label = 'index.html') {
  const problems = [];
  if (/(?:href|src)\s*=\s*"[^"]*>/.test(text)) problems.push('属性缺闭引号（形如 href="…>）');
  if (/<[a-z][^>]*<[a-z]/i.test(text)) problems.push('标签内出现未闭合的 <（属性串错乱）');
  const pairs = [['script', /<script\b/gi, /<\/script>/gi], ['style', /<style\b/gi, /<\/style>/gi]];
  for (const [name, openRe, closeRe] of pairs) {
    const open = (text.match(openRe) || []).length;
    const close = (text.match(closeRe) || []).length;
    if (open !== close) problems.push(`<${name}> 开闭不平衡（${open}/${close}）`);
  }
  if (problems.length) {
    throw new Error(`migrate-public: ${label} HTML 完整性失败——${problems.join('；')}（L162）`);
  }
  return text;
}

export function assertCodeIntegrity(produced, sources, label = 'app.js') {
  const count = (t, needle) => t.split(needle).length - 1;
  const want = sources.reduce((n, s) => n + count(s, '$$('), 0);
  const got = count(produced, '$$(');
  if (want !== got) {
    throw new Error(`migrate-public: ${label} 里 $$( 数量不符（产物 ${got} / 源 ${want}）——注入用了字符串 replacement（L162）`);
  }
  return produced;
}

function migrateIndex(s) {
  const out = sub(sub(sub(sub(s,
    TITLE_OLD, TITLE_NEW, 'TITLE'),
    BAR_OLD, BAR_NEW, 'BAR'),
    CHIP_OLD, CHIP_NEW, 'CHIP'),
    FOOT_OLD, FOOT_NEW, 'FOOT');
  return assertHtmlIntegrity(out, 'index.html');
}

function migrateApp(s) {
  const withPickerOff = sub(s, PICKER_ON, PICKER_OFF, 'SHOW_STYLE_PICKER');
  const out = sub(withPickerOff, APPINFO_OLD, APPINFO_NEW, 'APP_INFO') + BOOT_BLOCK;
  if (/var SHOW_STYLE_PICKER = true/.test(out)) throw new Error('开发版仍开启风格选择器（SHOW_STYLE_PICKER 应为 false）');
  if (!out.includes(PICKER_OFF)) throw new Error('开发版缺少 SHOW_STYLE_PICKER = false 开关');
  return assertCodeIntegrity(out, [s, BOOT_BLOCK], 'app.js');
}

function expectedFromPrototype(name) {
  const src = readFileSync(join(SRC, name), 'utf8');
  if (name === 'index.html') return migrateIndex(src);
  if (name === 'app.js') return migrateApp(src);
  return src;
}

export function expected(name) {
  if (existsSync(join(SRC, name))) return expectedFromPrototype(name);
  return readFileSync(join(OUT, name), 'utf8');
}

export function hasPrototype() {
  return existsSync(join(SRC, 'index.html')) && existsSync(join(SRC, 'app.js'));
}

export { FILES, migrateIndex, migrateApp, SRC, OUT };

function check() {
  const problems = [];
  for (const f of FILES) {
    if (!existsSync(join(OUT, f))) { problems.push(`public/${f} 缺失（跑 npm run build:public）`); continue; }
    if (hasPrototype()) {
      const current = readFileSync(join(OUT, f), 'utf8');
      const want = expectedFromPrototype(f);
      if (current !== want) problems.push(`public/${f} 与原型定点移植产物不一致（跑 npm run build:public 后人工复核 diff）`);
    }
  }
  if (problems.length) { console.error('✗ public/ 校验未通过：\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log(`✓ public/ 八件与 prototypes/v0.2 定点移植一致（index.html/app.js 仅白名单替换点，其余六件逐字节相同）`);
}

function build() {
  mkdirSync(OUT, { recursive: true });
  if (hasPrototype()) {
    for (const f of FILES) writeFileSync(join(OUT, f), expectedFromPrototype(f));
    console.log(`✓ public/ 已从 prototypes/v0.2 定点移植（${FILES.length} 件）`);
  } else {
    console.log(`✓ public/ 校验通过（无原型可移植）`);
  }
}

function selfTest() {
  const results = [];
  const expectThrow = (name, fn) => {
    try { fn(); results.push([name, false, '未报错（闸门失效）']); } catch (e) { results.push([name, true, String(e.message).slice(0, 90)]); }
  };
  const expectPass = (name, fn) => {
    try { fn(); results.push([name, true, '通过']); } catch (e) { results.push([name, false, String(e.message).slice(0, 90)]); }
  };
  expectThrow('HTML 属性缺闭引号必须红', () => assertHtmlIntegrity('<link rel="stylesheet" href="style.css?v=1>\n<div>', 'fixture'));
  expectThrow('标签内嵌未闭合 < 必须红', () => assertHtmlIntegrity('<div <span> x</span></div>', 'fixture'));
  expectThrow('script 开闭不平衡必须红', () => assertHtmlIntegrity('<script>var a=1;', 'fixture'));
  expectThrow('替换未命中必须红', () => sub('<p>别的文案</p>', '<title>旧</title>', '<title>新</title>', 'fixture'));
  expectThrow('$$( 被吃掉必须红', () => assertCodeIntegrity('function $(s){return document.querySelectorAll(s)}', ['function $$(s){return document.querySelectorAll(s)}'], 'fixture'));
  expectPass('正常 HTML 必须绿', () => assertHtmlIntegrity('<!doctype html><link rel="stylesheet" href="style.css?v=1"><script>var a=1;</script>', 'fixture'));
  expectPass('$$ 完整必须绿', () => assertCodeIntegrity('function $$(s){return a}', ['function $$(s){return a}'], 'fixture'));
  expectPass('替换命中必须绿', () => sub('<title>旧</title>', '<title>旧</title>', '<title>新</title>', 'fixture'));
  const bad = results.filter(([, ok]) => !ok);
  for (const [name, ok, note] of results) console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  — ${note}`);
  console.log(`\n${bad.length ? 'FAIL' : 'PASS'}  self-test ${results.length - bad.length}/${results.length}`);
  process.exit(bad.length ? 1 : 0);
}

const INVOKED_DIRECTLY = process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href;
const _invoked = INVOKED_DIRECTLY || (process.argv[1] && process.argv[1].endsWith('migrate-public.mjs'));
if (_invoked) {
  if (process.argv.includes('--self-test')) selfTest();
  else if (CHECK) check();
  else build();
}
