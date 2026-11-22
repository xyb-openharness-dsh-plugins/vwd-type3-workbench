/* 36 号 · 疾病概要数据（血管性血友病 3 型 VWD3）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（据官方文件与权威指南转述；阈值与判读一律不进本页）。
 * 来源一律取 docs/SOURCES-LEDGER.md 的真实条目（S 编号写进 note）；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: '小凝宝',
  name: '血管性血友病 3 型',
  en: 'Von Willebrand Disease Type 3（VWD3）',
  updated: '2026-11-22（0 临床审核 · M1 调研口径 · 待晨审追认）',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '血管性血友病 3 型（Von Willebrand Disease Type 3，VWD3）是血管性血友病中最罕见、最重的亚型：患者体内血管性血友病因子（VWF）几乎完全缺乏，同时因缺乏 VWF 载体保护，凝血因子 VIII（FVIII）活性也显著降低，因而同时表现皮肤黏膜出血与关节、肌肉等深部组织出血。本段只做事实整理，不做诊断。',
      points: [
        '「血管性血友病Ⅲ型（Von Willebrand disease type 3）」已列入国家卫生健康委等六部门 2023-09-20 公布的《第二批罕见病目录》（序号 84）——这是中国官方定位（S05）。',
        '遗传方式通常为常染色体隐性遗传（VWF 基因双等位基因致病突变）：父母多为无症状或轻度携带者，近亲婚配家庭风险升高（据 S01/S06 转述，待医学核对）。',
        '国际文献报道 VWD3 患病率约 0.5～4 / 百万人口（不同人群有差异；中国全国性精确普查原件本次调研未取得，标【待核】，据 S06/S07）。',
        '典型化验图景：VWF 抗原（VWF:Ag）与 VWF 活性（VWF:RCo 或 VWF:GPIbM）极低或测不出，FVIII:C 显著降低（常 <10 IU/dL），APTT 常明显延长，而血小板计数通常正常——「VWF 与 FVIII 双缺、血小板数量正常」是本病的核心事实（据 S01/S02 转述）。',
        'VWD 分 1 型（部分定量减少）、2 型（定性功能异常，含 2A/2B/2M/2N）与 3 型（几乎完全缺失）；本台不帮你判断分型，分型记录以病历原件为准。'
      ],
      sources: [
        { org: '国家卫生健康委等六部门', doc: '《第二批罕见病目录》（国卫医政发〔2023〕26 号）序号 84「血管性血友病Ⅲ型」', version: '2023-09-20 公布', original: true, kind: 'pdf', url: 'https://www.nhc.gov.cn/bgt/c100264/202311/1b4c8ebd22a54b2180d63e8edb3f73fb/files/1733795787562_85421.pdf', note: '官方公报 PDF 原件链接已核实序号 84 条目（S05）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 84 篇「血管性血友病 3 型」', version: '2025-07-10 印发', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件（当日附件下载 SSL 连接重置），据官方通知页与目录索引二次来源整理，页码 500 待核（S04）' },
        { org: '中华医学会血液学分会血栓与止血学组', doc: '《血管性血友病诊断与治疗中国指南（2022年版）》', version: '中华血液学杂志 2022;43(1):1-6', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8980664/', note: 'PMC 收录条目与指南分型定义核实（S01）' },
        { org: 'MedlinePlus Genetics（NIH）', doc: 'Von Willebrand disease 条目', version: '2026-11-22 访问', original: false, secondaryUrl: 'https://medlineplus.gov/genetics/condition/von-willebrand-disease/', note: '患者向权威百科，据网页全文转述（S06）' }
      ]
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '下表是可查到的规范、指南与权威综述入口。是否适用、适用哪一条，由医生判断；本台不把指南变成自测题。出血评分工具（ISTH-BAT 等）是临床辅助评估工具，本台只登记出血事实，不做自动评分。',
      table: {
        head: ['资料', '发布方', '版本', '语言', '入口'],
        rows: [
          ['《86 个罕见病病种诊疗指南（2025 年版）》第 84 篇', '国家卫生健康委办公厅', '2025-07-10', '中文', { text: '官方通知页（未取得 PDF 原件，据二次来源）', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml' }],
          ['《第二批罕见病目录》（序号 84）', '国家卫生健康委等六部门', '2023-09-20', '中文', { text: '官方公报 PDF', kind: 'link', url: 'https://www.nhc.gov.cn/bgt/c100264/202311/1b4c8ebd22a54b2180d63e8edb3f73fb/files/1733795787562_85421.pdf' }],
          ['《血管性血友病诊断与治疗中国指南（2022年版）》', '中华医学会血液学分会血栓与止血学组', '2022', '中文', { text: 'PMC 全文条目', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8980664/' }],
          ['ASH ISTH NHF WFH VWD 诊断指南', 'James PD 等（Blood Adv）', '2021', '英文', { text: 'PMC 全文', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7805340/' }],
          ['ASH ISTH NHF WFH VWD 管理指南', 'Connell NT 等（Blood Adv）', '2021', '英文', { text: 'PMC 全文', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7805326/' }],
          ['Von Willebrand Disease 综述条目', 'NORD（美国罕见病组织）', '2026-11-22 访问', '英文', { text: 'NORD 官网', kind: 'link', url: 'https://rarediseases.org/rare-diseases/von-willebrand-disease/' }],
          ['Von Willebrand disease 遗传学百科', 'MedlinePlus Genetics（NIH）', '2026-11-22 访问', '英文', { text: 'MedlinePlus 官网', kind: 'link', url: 'https://medlineplus.gov/genetics/condition/von-willebrand-disease/' }]
        ]
      },
      points: [
        '中国规范以官方发布为准：《第二批罕见病目录》（2023）序号 84 与《86 个罕见病病种诊疗指南（2025 年版）》第 84 篇收录「血管性血友病 3 型」，《血管性血友病诊断与治疗中国指南（2022年版）》涵盖 VWD 分型诊断与治疗原则。',
        '诊断路径事实（据 S01/S02 转述）：联合检测 VWF:Ag（抗原）、依赖血小板的 VWF 活性（VWF:RCo 或 VWF:GPIbM）与 FVIII:C；VWD3 表现为 VWF 几乎完全缺失伴 FVIII:C 显著降低；多聚体分析与 VWF 基因检测用于鉴别与确认。',
        '国际指南更新快，是否适用请以发布方页面与主诊医生判断为准；本台不替你判断版本新旧。'
      ],
      sources: [
        { org: '中华医学会血液学分会血栓与止血学组', doc: '《血管性血友病诊断与治疗中国指南（2022年版）》', version: '2022;43(1):1-6', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8980664/', note: 'PMC 条目已核实（S01）' },
        { org: 'James PD 等', doc: 'ASH ISTH NHF WFH 2021 guidelines on the diagnosis of von Willebrand disease', version: 'Blood Adv 2021;5(1):280-300', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7805340/', note: 'PMC 全文条目已核实（S02）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 84 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源（S04）' }
      ]
    },
    {
      id: 'landscape',
      title: '治疗全景',
      intro: '下面只列「医生在 VWD3 中通常会谈到哪些方向」这一事实，不代表任何一项适合你；具体用药、剂量与疗程需要问你的医生。',
      groups: [
        { label: '黏膜局部与抗纤溶辅助方向', points: ['局部压迫、鼻腔填塞、口腔创面缝合等局部止血处置，以及氨甲环酸等抗纤溶药物（口服/静脉/含漱）是鼻出血、口腔出血、拔牙与月经过多常被谈到的辅助或联合方向', '是否使用、如何联合，由医生决定'] },
        { label: '含 VWF 的因子替代输注方向（核心支持）', points: ['血源性 VWF/FVIII 浓缩物（含功能性 VWF 与 FVIII）是 VWD3 按需止血、围手术期覆盖与长期规律预防常被谈到的替代方向；无浓缩物条件下冷沉淀在部分基层语境被提及，但指南指出需注意病毒灭活与容量管理（据 S01/S03 转述）', '重组 VWF（rVWF / vonicog alfa）在欧美获批成人 VWD，中国 NMPA 适应证批准状态本次调研未取得官方说明书原件，标【待核】，不从境外审批外推', '重要禁忌/无效边界事实：去氨加压素（DDAVP）通过释放内源性库存 VWF 起效，而 VWD3 患者几乎无内源性 VWF 库存，指南明确 DDAVP 对 VWD3 常规无效（据 S01/S03/S07 转述）'] },
        { label: '长期规律预防与关节保护方向', points: ['对于有严重且频繁出血（如反复关节积血、重度鼻出血或消化道出血）的患者，2021 国际管理指南与 2022 中国指南均谈到长期规律预防性输注含 VWF 浓缩物的方向（据 S01/S03 转述）', '是否启动预防、频次与剂量完全由血液科医生评估'] },
        { label: '抗 VWF 同种抗体（抑制物）特殊情境', points: ['约 5%～10% 反复输注 VWF 的 VWD3 患者可能产生抗 VWF 同种抗体（抑制物），表现为输注含 VWF 制剂后止血无效，甚至出现严重过敏/速发型超敏反应（据 S01/S07 转述，中国本土发生率【待核】）', '一旦怀疑抑制物或过敏反应，替代方案（如重组 FVIII、rFVIIa 等旁路途径）属高风险专科决策，必须由血液科医生处理'] },
        { label: '女性专线与慢性失血缺铁随访方向', points: ['育龄期女性重度月经过多（HMB）常涉及血液科与妇科协作（抗纤溶、激素方案或因子替代）；妊娠、分娩及产后晚期出血需多学科围产计划（据 S03 转述）', '长期黏膜或经期失血常伴缺铁与贫血，血红蛋白（Hb）与血清铁蛋白（SF）及补铁随访是常被谈到的项目；频率与项目以医生安排为准'] }
      ],
      points: [
        '本段各方向按受累器官与病情轻重排列（黏膜局部与抗纤溶 → 含 VWF 因子按需替代 → 长期预防与围手术期管理 → 抑制物特殊处置 → 女性与缺铁长期随访），是整理顺序，不代表任何一项适合你；具体选择需要问你的医生。',
        '严重出血（颅内、消化道、气道/颈部血肿、急性关节腔积血或输注后过敏反应）需要立即就医或急诊处理是来源一致的警示方向；本台不自行判断严重度。'
      ],
      sources: [
        { org: 'Connell NT 等', doc: 'ASH ISTH NHF WFH 2021 guidelines on the management of von Willebrand disease', version: 'Blood Adv 2021;5(1):301-325', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7805326/', note: 'PMC 全文条目已核实（S03）' },
        { org: '中华医学会血液学分会血栓与止血学组', doc: '《血管性血友病诊断与治疗中国指南（2022年版）》', version: '2022;43(1):1-6', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8980664/', note: 'PMC 条目已核实（S01）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 84 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源（S04）' }
      ]
    },
    {
      id: 'trend',
      title: '发展趋势',
      intro: '只写已经发生的事实，不预测。',
      points: [
        '2021-01，ASH、ISTH、NHF、WFH 四学会联合发布 VWD 诊断指南与管理指南（Blood Advances 2021），将依赖血小板的 VWF 活性检测路径与严重频繁出血的规律预防纳入分级证据条目（S02/S03）。',
        '2022-01，中华医学会血液学分会血栓与止血学组发布《血管性血友病诊断与治疗中国指南（2022年版）》（中华血液学杂志 2022;43(1):1-6，PMCID PMC8980664）（S01）。',
        '2023-09-20，《第二批罕见病目录》公布，「血管性血友病Ⅲ型（Von Willebrand disease type 3）」列为序号 84（官方公报 PDF 链接已核实，S05）。',
        '2025-07-10，国家卫生健康委办公厅印发《86 个罕见病病种诊疗指南（2025 年版）》，第 84 篇收录「血管性血友病 3 型」（目录页码 500；当日 PDF 下载连接重置，按二次来源登记，S04）。',
        '截至 2026-11-22，本台临床研究页收录 ClinicalTrials.gov 等通道关于 VWD / VWD3 的检索快照（条目数见页面卡头；检索词命中才进池、不是全库扫描，通道终态逐条展示，S08）。',
        '本台不预测任何治疗或重组制剂何时可及；可及性变化以官方发布为准。'
      ],
      sources: [
        { org: '国家卫生健康委等六部门', doc: '《第二批罕见病目录》（序号 84）', version: '2023-09-20', original: true, kind: 'pdf', url: 'https://www.nhc.gov.cn/bgt/c100264/202311/1b4c8ebd22a54b2180d63e8edb3f73fb/files/1733795787562_85421.pdf', note: '官方公报 PDF 链接已核实（S05）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》通知页', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源（S04）' },
        { org: 'ClinicalTrials.gov', doc: '登记条目检索：Von Willebrand Disease', version: '2026-11-22 检索', original: true, kind: 'registry', url: 'https://clinicaltrials.gov/search?cond=Von%20Willebrand%20Disease', note: '登记平台入口，条目状态以官网为准；本台快照口径见临床研究页卡头（S08）' }
      ]
    }
  ]
}
