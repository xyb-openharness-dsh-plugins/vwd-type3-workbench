/* 演示数据（唯一源）· 两组合成档案（血管性血友病 3 型 VWD3）
 * A：刚确诊、记录少、多处未知；B：长期随访、双相出血发作多次、指标与输注/用药记录丰富。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：VWF抗原/VWF活性(RCo)/因子VIII活性归 factor，APTT/PT 归 coag，
 * 血红蛋白/血小板计数归 cbc，铁蛋白归 iron（可比组 = method + org，不做跨组合并）。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-22（宿主形态由 bootstrap 覆盖为当前日期）。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-22',
  /* 指标元数据（唯一源）：app.js 与服务端 metric_defs 都从这里读 */
  metricDefs: [
    { key: 'VWF抗原', db: 'vwf_ag', title: 'VWF 抗原（VWF:Ag）', category: 'factor', unit: 'IU/dL', color: '#2e7d5b', ord: 0 },
    { key: 'VWF活性(RCo)', db: 'vwf_rco', title: 'VWF 瑞斯托霉素辅因子活性（VWF:RCo）', category: 'factor', unit: 'IU/dL', color: '#1f6f8b', ord: 1 },
    { key: '因子VIII活性', db: 'fviii_c', title: '凝血因子 VIII 活性（FVIII:C）', category: 'factor', unit: 'IU/dL', color: '#6b5b95', ord: 2 },
    { key: 'APTT', db: 'aptt', title: '活化部分凝血活酶时间（APTT）', category: 'coag', unit: '秒', color: '#8a5a44', ord: 3 },
    { key: 'PT', db: 'pt', title: '凝血酶原时间（PT）', category: 'coag', unit: '秒', color: '#2f6f8f', ord: 4 },
    { key: '血红蛋白', db: 'hb', title: '血红蛋白（Hb）', category: 'cbc', unit: 'g/L', color: '#b03a2e', ord: 5 },
    { key: '血小板计数', db: 'plt', title: '血小板计数（PLT）', category: 'cbc', unit: '×10⁹/L', color: '#7a9e4f', ord: 6 },
    { key: '铁蛋白', db: 'ferritin', title: '血清铁蛋白（SF）', category: 'iron', unit: 'ng/mL', color: '#9c5b8f', ord: 7 }
  ],
  metricGroups: [
    { key: 'factor', title: 'VWF 与 FVIII 因子活性（双缺核心）', items: ['VWF抗原', 'VWF活性(RCo)', '因子VIII活性'] },
    { key: 'coag', title: '常规凝血筛查（APTT 常明显延长）', items: ['APTT', 'PT'] },
    { key: 'cbc', title: '血常规（失血监测 · 血小板计数通常正常）', items: ['血红蛋白', '血小板计数'] },
    { key: 'iron', title: '缺铁随访（慢性黏膜/经期失血）', items: ['铁蛋白'] }
  ],
  /* 临床样例池元信息（35 号原型态）：本地样例池，正式快照已采集 468 条 / 相关 199 条；登记状态一律未核实 */
  snapshotMeta: { count: 10, date: '2026-11-22', kind: '本地样例池（正式快照已采集：468 条 / 相关 199，见 research/vwd3）', snapshot: 468, relevant: 199 },
  /* 临床登记浏览的样例池：8 条含「血管性血友病」+ 2 条其他出血病对照 */
  trialsDemo: [
    { recordId: 'sample-01', registryNumbers: [{ registry: '登记号', value: 'CTR20223046（快照对账）' }], title: '人凝血因子Ⅷ/血管性血友病因子复合物在血管性血友病患者出血事件中按需治疗的有效性、安全性及药代动力学特征研究', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需 VWF:Ag/VWF:RCo/FVIII:C 检测记录', status: '招募中', sortDate: '2024-06-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-02', registryNumbers: [{ registry: '登记号', value: 'CTR20253153（快照对账）' }], title: '在中国血管性血友病受试者中评价重组血管性血友病因子（rVWF）的安全性、有效性和药代动力学', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需 VWF 活性与抗原确诊记录', status: '招募中', sortDate: '2025-08-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-03', registryNumbers: [{ registry: '登记号', value: 'CTR20254811（快照对账）' }], title: '评价 SR604 注射液在血管性血友病患者中的有效性、安全性和药代动力学特征的Ⅱ期临床试验', studyType: '介入性', phase: 'II期', region: '中国', pathology: '需重症 VWD 出血史记录', status: '招募中', sortDate: '2025-10-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-04', registryNumbers: [{ registry: '登记号', value: 'CTIS20245156228000（快照对账）' }], title: '艾美赛珠单抗（Emicizumab）预防性治疗血管性血友病 3 型患者的多中心 III 期研究（WP45338）', studyType: '介入性', phase: 'III期', region: '多国', pathology: '需 VWD3 确诊与出血发作记录', status: '招募中', sortDate: '2025-01-16', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=CTIS2024-515622-80-00' },
    { recordId: 'sample-05', registryNumbers: [{ registry: '登记号', value: 'CTIS20255220561001（快照对账）' }], title: 'VGA039 预防性治疗青少年与成人血管性血友病的 III 期开放标签研究（VIVID-6）', studyType: '介入性', phase: 'III期', region: '多国', pathology: '需 VWD 确诊与因子记录', status: '招募中', sortDate: '2025-08-13', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=CTIS2025-522056-10-01' },
    { recordId: 'sample-06', registryNumbers: [{ registry: '登记号', value: 'ChiCTR2500108310（快照对账）' }], title: '重组血管性血友病因子（rVWF）治疗中国血管性血友病受试者出血发作的临床研究', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需 VWF:Ag 与 FVIII:C 记录', status: '招募中', sortDate: '2025-08-28', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2500108310' },
    { recordId: 'sample-07', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '血管性血友病 3 型长期规律预防与关节积血结局观察队列（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需 VWD3 确诊记录', status: '招募中', sortDate: '2025-03-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-08', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '育龄期女性血管性血友病重度月经过多与铁缺乏管理路径登记（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需月经量与铁蛋白记录', status: '活跃，不招募', sortDate: '2025-05-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-09', registryNumbers: [{ registry: '登记号', value: '样例对照-01' }], title: '获得性血友病 A 免疫抑制治疗随访登记（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需 FVIII 抑制物记录', status: '招募中', sortDate: '2024-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-10', registryNumbers: [{ registry: '登记号', value: '样例对照-02' }], title: '遗传性凝血因子 XI 缺乏症围手术期出血登记（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需 FXI:C 检测记录', status: '已完成', sortDate: '2023-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' }
  ],
  /* 诱发/加重因素登记枚举（唯一源，8 项；登记不归因） */
  triggerDefs: [
    { key: 'dental', label: '牙科/小手术' },
    { key: 'trauma', label: '外伤磕碰' },
    { key: 'menses', label: '月经期' },
    { key: 'joint_load', label: '关节负重/扭伤' },
    { key: 'medication', label: '药物（NSAIDs 等）' },
    { key: 'infection', label: '感染/发热' },
    { key: 'unknown', label: '未知' },
    { key: 'other', label: '其他' }
  ],
  /* 诱发/加重因素登记记录：按档案分组的登记事实（只记当时经过，不做因果提示） */
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', bleedId: 'a-b1', on: '2026-11-02', triggers: ['dental'], note: '拔牙后鼻出血伴拔牙创面渗血不止（自述记录，未经医生确认归因）' }
    ],
    'demo-b': [
      { id: 'b-tg1', bleedId: 'b-b02', on: '2024-11-05', triggers: ['menses'], note: '月经期重度月经过多伴头晕乏力（自述记录）' },
      { id: 'b-tg2', bleedId: 'b-b03', on: '2025-03-02', triggers: ['joint_load'], note: '下楼扭伤后右踝关节腔积血肿痛（自述记录）' },
      { id: 'b-tg3', bleedId: 'b-b04', on: '2025-08-14', triggers: ['dental'], note: '拔智齿后创面出血不止（自述记录，处置细节见病历原件）' },
      { id: 'b-tg4', bleedId: null, on: '2026-11-12', triggers: ['medication'], note: '曾因头痛差点自行服用布洛芬，核对医嘱后未服（自述登记备查，不与出血绑定）' }
    ]
  },
  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '刚确诊 · 记录少',
      isDemo: true,
      profile: {
        起病经过: '2026-11-02 拔牙后创面渗血伴鼻出血不止，查出 VWF:Ag <1 IU/dL、VWF:RCo <2 IU/dL、FVIII:C 3.2 IU/dL、APTT 68.4 秒，转血液科确诊 VWD3（医生原话照录）',
        确诊登记: '2026-11-07 VWF 抗原/活性与 FVIII:C 联合检测报告已登记（数值见报告页，判读归医生；本台不自动判定分型）',
        就诊医院: '示例市第一医院 口腔科→血液科',
        医生行动计划原话: '若鼻出血或创面出血压迫 30 分钟不止、出现关节肿痛或黑便，或任何拔牙/手术前，当天联系我（李医生）。'
      },
      bleeds: [
        { id: 'a-b1', start: '2026-11-02', end: '2026-11-07', note: '鼻出血伴拔牙创面渗血不止，输注含 VWF/FVIII 浓缩物及局部处置后止血（原文照录）', private: false }
      ],
      labs: [
        { id: 'a-l1', metric: 'VWF抗原', date: '2026-11-03', value: 0.8, unit: 'IU/dL', method: '免疫比浊法', org: '示例市第一医院', private: false },
        { id: 'a-l2', metric: 'VWF活性(RCo)', date: '2026-11-03', value: 1.5, unit: 'IU/dL', method: '血小板凝集法', org: '示例市第一医院', private: false },
        { id: 'a-l3', metric: '因子VIII活性', date: '2026-11-03', value: 3.2, unit: 'IU/dL', method: '一期凝固法', org: '示例市第一医院', private: false },
        { id: 'a-l4', metric: 'APTT', date: '2026-11-03', value: 68.4, unit: '秒', method: '凝固法', org: '示例市第一医院', private: false },
        { id: 'a-l5', metric: 'PT', date: '2026-11-03', value: 11.8, unit: '秒', method: '凝固法', org: '示例市第一医院', private: false },
        { id: 'a-l6', metric: '血红蛋白', date: '2026-11-03', value: 118, unit: 'g/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l7', metric: '血小板计数', date: '2026-11-03', value: 210, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l8', metric: '血红蛋白', date: '2026-11-09', value: 114, unit: 'g/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l9', metric: '因子VIII活性', date: '2026-11-09', value: 4.0, unit: 'IU/dL', method: '一期凝固法', org: '示例市第一医院', private: false }
      ],
      treatments: [
        { id: 'a-t1', date: '2026-11-03', kind: '输注', name: '血源性 VWF/FVIII 浓缩物静脉输注（血液科急诊医嘱照录，合成示例）', note: '仅登记输注经过；不做止血效果判定', private: false },
        { id: 'a-t2', date: '2026-11-03', kind: '用药', name: '氨甲环酸口服辅助止血（医生处方，合成示例）', note: '剂量与疗程见处方原件，本台照录不换算', private: false },
        { id: 'a-t3', date: '2026-11-09', kind: '复诊', name: '复诊（原文照录：创面已止血，两周后复查血常规、铁蛋白及凝血因子）', note: '', private: false }
      ],
      meds: [
        { id: 'a-m1', name: '氨甲环酸', schedule: '遵处方（具体见处方原件）', since: '2026-11-03', note: '合成示例：黏膜出血辅助使用，何时启用与停用听医生的' }
      ],
      questions: [
        { id: 'a-q1', q: '为什么 VWD 3 型不能单用去氨加压素（DDAVP）或纯 FVIII 制剂？', addedOn: '2026-11-16', answered: false, private: false },
        { id: 'a-q2', q: '下次复查需要补查血清铁蛋白和 VWF 基因检测吗？', addedOn: '2026-11-16', answered: false, private: false }
      ],
      hospitals: [
        { id: 'a-h1', name: '示例市第一医院', dept: '口腔科→血液科', contact: '电话见挂号单（未录入）', ver: 1 }
      ],
      reports: [
        { id: 'a-r1', title: '口腔科与血液科会诊病历（2026-11-02）', date: '2026-11-02', kind: '病历', source: '原件已登记', finding: '拔牙创面渗血伴鼻出血不止（医生报告原文）', private: false },
        { id: 'a-r2', title: '血常规＋凝血筛查化验单（2026-11-03）', date: '2026-11-03', kind: '化验', source: '未取得原件', finding: '', private: false },
        { id: 'a-r3', title: 'VWF:Ag / VWF:RCo / FVIII:C 专项检测报告（2026-11-07）', date: '2026-11-07', kind: '病理', source: '原件已登记', finding: 'VWF:Ag 0.8 IU/dL、VWF:RCo 1.5 IU/dL、FVIII:C 3.2 IU/dL（报告原文照录；判读归医生）', private: false }
      ],
      docs: [
        { id: 'a-d1', name: '2026-11-02 会诊门诊病历', date: '2026-11-02', type: '病历', state: '已登记' },
        { id: 'a-d2', name: '（日期未知示例）外院凝血初筛单', date: null, type: '化验', state: '待核对' }
      ],
      mind: {
        feel: [
          { d: '2026-11-09', text: '第一次知道为什么从小流鼻血和拔牙这么难止血，查清楚是 VWD 3 型后知道该找哪个科了。', author: '本人', private: false },
          { d: '2026-11-10', text: '（私密记录示例）担心以后万一需要做手术或家里遗传咨询怎么开口。', author: '本人', private: true }
        ],
        family: [
          { d: '2026-11-10', text: '家属陪诊，记下了血液科急诊备有含 VWF 浓缩物的绿色通道流程。', author: '家属', private: false }
        ]
      }
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '长期随访 · 双相出血多次 · 记录多',
      isDemo: true,
      profile: {
        起病经过: '自幼反复重度鼻出血、皮肤瘀斑及外伤后关节肿痛，2008 年确诊血管性血友病 3 型（合成示例；更早经过未记，标注「未知」）',
        确诊登记: 'VWF 基因双等位基因突变与因子水平记录于病历原件；抗 VWF 同种抗体筛查阴性（原文照录；本台不判定分型）',
        就诊医院: '示例市中心医院血液科；2025 起跨院于示例大学附属医院血友病中心随诊',
        医生行动计划原话: '若鼻出血压迫 30 分钟不止、出现关节急性肿痛/黑便/头晕乏力，或输注后出现皮疹胸闷，当天联系我或到急诊。（陈医生 2026-10-28 门诊原话照录）'
      },
      bleeds: [
        { id: 'b-b01', start: '2024-05-10', end: '2024-05-13', note: '双侧鼻出血，局部填塞＋输注含 VWF/FVIII 浓缩物后止血（时间按病历整理）', private: false },
        { id: 'b-b02', start: '2024-11-05', end: '2024-11-12', note: '重度月经过多伴头晕乏力，输注含 VWF/FVIII 浓缩物＋口服氨甲环酸后好转', private: false },
        { id: 'b-b03', start: '2025-03-02', end: '2025-03-06', note: '下楼扭伤后右踝关节腔积血肿痛，急诊输注含 VWF/FVIII 浓缩物并制动后止血消肿', private: false },
        { id: 'b-b04', start: '2025-08-14', end: '2025-08-22', note: '拔智齿后创面出血不止，住院围手术期规律输注 VWF/FVIII 浓缩物＋氨甲环酸后止血（原文照录）', private: false },
        { id: 'b-b05', start: '2026-02-08', end: '2026-02-11', note: '消化道黑便伴乏力，住院输注 VWF/FVIII 浓缩物及护胃止血处置后黑便转黄', private: false },
        { id: 'b-b06', start: '2026-06-18', end: '2026-06-20', note: '牙龈渗血，氨甲环酸含漱联合按需输注后止血', private: false },
        { id: 'b-b07', start: '2026-10-26', end: '2026-10-30', note: '（私密示例）经期出血量偏多伴右踝酸胀，自行休息观察，仅自己记', private: true }
      ],
      labs: [
        { id: 'b-l01', metric: 'VWF抗原', date: '2024-05-11', value: 0.6, unit: 'IU/dL', method: '免疫比浊法', org: '示例市中心医院', private: false },
        { id: 'b-l02', metric: 'VWF活性(RCo)', date: '2024-05-11', value: 1.2, unit: 'IU/dL', method: '免疫比浊法', org: '示例市中心医院', private: false },
        { id: 'b-l03', metric: '因子VIII活性', date: '2024-05-11', value: 2.8, unit: 'IU/dL', method: '一期凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l04', metric: 'APTT', date: '2024-05-11', value: 71.2, unit: '秒', method: '凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l05', metric: 'PT', date: '2024-05-11', value: 11.6, unit: '秒', method: '凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l06', metric: '血红蛋白', date: '2024-05-11', value: 116, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l07', metric: '血小板计数', date: '2024-05-11', value: 195, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l08', metric: '血红蛋白', date: '2024-11-06', value: 84, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l09', metric: '血小板计数', date: '2024-11-06', value: 204, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l10', metric: '铁蛋白', date: '2024-11-06', value: 7.5, unit: 'ng/mL', method: '化学发光法', org: '示例市中心医院', private: false },
        { id: 'b-l11', metric: '血红蛋白', date: '2024-12-02', value: 102, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l12', metric: '铁蛋白', date: '2024-12-02', value: 13.0, unit: 'ng/mL', method: '化学发光法', org: '示例市中心医院', private: false },
        { id: 'b-l13', metric: '血红蛋白', date: '2025-03-03', value: 110, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l14', metric: '因子VIII活性', date: '2025-03-03', value: 3.5, unit: 'IU/dL', method: '一期凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l15', metric: 'APTT', date: '2025-03-03', value: 66.8, unit: '秒', method: '凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l16', metric: '铁蛋白', date: '2025-03-03', value: 18.2, unit: 'ng/mL', method: '化学发光法', org: '示例市中心医院', private: false },
        { id: 'b-l17', metric: '血红蛋白', date: '2025-08-15', value: 91, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l18', metric: '血小板计数', date: '2025-08-15', value: 188, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l19', metric: 'APTT', date: '2025-08-15', value: 69.5, unit: '秒', method: '凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l20', metric: 'PT', date: '2025-08-15', value: 12.0, unit: '秒', method: '凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l21', metric: 'VWF抗原', date: '2025-09-20', value: 0.9, unit: 'IU/dL', method: '化学发光法（外院试剂）', org: '示例大学附属医院', private: false },
        { id: 'b-l22', metric: 'VWF活性(RCo)', date: '2025-09-20', value: 1.8, unit: 'IU/dL', method: '化学发光法（外院试剂）', org: '示例大学附属医院', private: false },
        { id: 'b-l23', metric: '因子VIII活性', date: '2025-09-20', value: 4.1, unit: 'IU/dL', method: '一期凝固法', org: '示例大学附属医院', private: false },
        { id: 'b-l24', metric: '血红蛋白', date: '2025-09-20', value: 115, unit: 'g/L', method: '血常规 仪器法', org: '示例大学附属医院', private: false },
        { id: 'b-l25', metric: '铁蛋白', date: '2025-09-20', value: 23.5, unit: 'ng/mL', method: '化学发光法', org: '示例大学附属医院', private: false },
        { id: 'b-l26', metric: '血红蛋白', date: '2026-02-09', value: 96, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l27', metric: '因子VIII活性', date: '2026-02-09', value: 3.0, unit: 'IU/dL', method: '一期凝固法', org: '示例市中心医院', private: false },
        { id: 'b-l28', metric: '血红蛋白', date: '2026-10-27', value: 122, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l29', metric: '铁蛋白', date: '2026-10-27', value: 27.0, unit: 'ng/mL', method: '化学发光法', org: '示例市中心医院', private: false },
        { id: 'b-l30', metric: '血红蛋白', date: '2025-11-20', value: 103, unit: 'g/L', method: '血常规 仪器法', org: '自录（门诊口头告知）', private: true }
      ],
      treatments: [
        { id: 'b-t1', date: '2024-05-10', kind: '输注', name: '血源性 VWF/FVIII 浓缩物静脉输注＋鼻腔填塞（急诊医嘱照录，合成示例）', note: '仅登记经过；不做处置效果判定', private: false },
        { id: 'b-t2', date: '2024-11-06', kind: '输注', name: '血源性 VWF/FVIII 浓缩物按需输注（重度月经过多，合成示例）', note: '联合口服氨甲环酸；剂量见处方原件', private: false },
        { id: 'b-t3', date: '2025-03-02', kind: '输注', name: '血源性 VWF/FVIII 浓缩物急诊输注（右踝关节积血，合成示例）', note: '输注过程顺利，无过敏反应记录', private: false },
        { id: 'b-t4', date: '2025-08-14', kind: '输注', name: '拔智齿围手术期含 VWF/FVIII 浓缩物预防与维持输注（住院医嘱照录，合成示例）', note: '抗 VWF 同种抗体筛查阴性备注（据出院小结照录）', private: false },
        { id: 'b-t5', date: '2025-08-16', kind: '输注', name: '冷沉淀临时支持输注（基层转诊前历史记录照录，合成示例）', note: '仅照录既往病史；具体制剂选择由医生决定', private: false },
        { id: 'b-t6', date: '2026-02-08', kind: '输注', name: '血源性 VWF/FVIII 浓缩物规律预防性输注阶段启动（医生方案，合成示例）', note: '消化道出血出院后按医嘱规律预防记录', private: false },
        { id: 'b-t7', date: '2026-10-27', kind: '复诊', name: '复诊（原文照录：注意避免阿司匹林与布洛芬类药物；继续监测血常规、铁蛋白与踝关节状态）', note: '', private: false },
        { id: 'b-t8', date: '2026-10-28', kind: '用药', name: '氨甲环酸含漱液＋口服铁剂续方（血液科门诊，合成示例）', note: '', private: false }
      ],
      meds: [
        { id: 'b-m1', name: '氨甲环酸', schedule: '按需/经期或口腔渗血时遵处方', since: '2024-05-10', note: '合成示例；剂量与疗程见处方原件' },
        { id: 'b-m2', name: '琥珀酸亚铁（铁剂）', schedule: '每日口服（具体见处方）', since: '2024-11-08', note: '合成示例；慢性失血缺铁补充，复查铁蛋白后由医生调整' }
      ],
      questions: [
        { id: 'b-q1', q: '右踝关节积血后需要做关节超声评估滑膜和软骨情况吗？', addedOn: '2026-10-20', answered: false, private: false },
        { id: 'b-q2', q: '两家医院不同方法测的 VWF:RCo 与 VWF:Ag 能放在一起对比吗？', addedOn: '2026-10-20', answered: false, private: false },
        { id: 'b-q3', q: '反复输注浓缩物后，抗 VWF 同种抗体（抑制物）需要多久筛查一次？', addedOn: '2026-11-04', answered: false, private: false },
        { id: 'b-q4', q: '（私密示例）经期出血量大和未来备孕围产期因子准备，需要妇科和血液科联合门诊吗？', addedOn: '2026-10-21', answered: false, private: true }
      ],
      hospitals: [
        { id: 'b-h1', name: '示例市中心医院', dept: '血液科', contact: '0XX-00000000（合成）', ver: 2 },
        { id: 'b-h2', name: '示例大学附属医院', dept: '血液科（血友病与出凝血中心）', contact: '出处：2025-09 挂号单', ver: 1 },
        { id: 'b-h3', name: '示例市妇幼保健院', dept: '妇科（月经与备孕协作）', contact: '未录入', ver: 1 }
      ],
      reports: [
        { id: 'b-r1', title: '血液科门诊病历（2024-05-11）', date: '2024-05-11', kind: '病历', source: '原件已登记', finding: '鼻出血；VWF:Ag 及 FVIII:C 显著减低，血小板计数正常（报告原文）', private: false },
        { id: 'b-r2', title: '拔智齿围手术期出院小结（2025-08-22）', date: '2025-08-22', kind: '病历', source: '原件已登记', finding: '拔牙后出血，予含 VWF/FVIII 浓缩物与氨甲环酸止血；抗 VWF 抗体筛查阴性（原文照录）', private: false },
        { id: 'b-r3', title: '跨院 VWF:Ag / VWF:RCo / FVIII:C 复查报告（2025-09-20）', date: '2025-09-20', kind: '病理', source: '原件已登记', finding: 'VWF:Ag 0.9 IU/dL、VWF:RCo 1.8 IU/dL、FVIII:C 4.1 IU/dL（原文照录；判读归医生）', private: false },
        { id: 'b-r4', title: '（私密示例）2025 心理咨询小结', date: '2025-06-20', kind: '其他', source: '原件已登记', finding: '', private: true }
      ],
      docs: [
        { id: 'b-d1', name: '2024-05-11 门诊病历', date: '2024-05-11', type: '病历', state: '已登记' },
        { id: 'b-d2', name: '2024-05-11 凝血与因子化验单', date: '2024-05-11', type: '化验', state: '已核对' },
        { id: 'b-d3', name: '2025-08-22 出院小结', date: '2025-08-22', type: '病历', state: '已核对' },
        { id: 'b-d4', name: '2026-10-27 血常规与铁蛋白化验单', date: '2026-10-27', type: '化验', state: '待核对' },
        { id: 'b-d5', name: '2026-10-28 随诊小结', date: '2026-10-28', type: '病历', state: '已登记' }
      ],
      mind: {
        feel: [
          { d: '2025-06-20', text: '每次关节肿痛或者鼻血止不住时最怕耽误，备好急诊卡后安心很多。', author: '本人', private: false },
          { d: '2025-09-01', text: '住院拔智齿前提前和血液科排好了浓缩物输注计划，全程比预想顺利。', author: '本人', private: false },
          { d: '2026-06-21', text: '按需输注加氨甲环酸含漱，这次牙龈渗血两天就停了。', author: '本人', private: false },
          { d: '2026-10-25', text: '（私密记录示例）最近因为长期随访和备孕顾虑情绪有些低落，不想让人知道。', author: '本人', private: true }
        ],
        family: [
          { d: '2025-08-15', text: '家人陪着住院，详细记下了每次 VWF/FVIII 浓缩物输注的批号与时间。', author: '家属', private: false },
          { d: '2026-10-27', text: '这次复诊家人提醒了要问止痛药禁忌和踝关节保护的事。', author: '家属', private: false }
        ]
      }
    }
  ]
}
