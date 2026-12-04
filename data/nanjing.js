window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.nanjing = {
  id: "nanjing",
  tabLabel: "南京大学 831",
  schoolName: "南京大学",
  englishName: "NANJING UNIVERSITY",
  shortMark: "NJU",
  department: "工程管理学院",
  programCode: "120100",
  programName: "管理科学与工程",
  examCode: "831",
  examName: "管理与运筹学",
  theme: {
    accent: "#0f766e",
    accentStrong: "#085b54",
    accentSoft: "#dceee9",
    accentWash: "#eef7f4",
    ink: "#17231f",
    stamp: "#b6422d",
  },
  heroImage: "assets/images/nanjing-campus.jpg",
  heroAlt: "南京大学校园主题图",
  heroSource: {
    label: "图片：南京大学官网",
    url: "https://www.nju.edu.cn/",
  },
  headline: "管理学写作与运筹计算的双线试卷",
  intro:
    "南京大学 831 的结构集中：管理学 75 分、运筹学 75 分。表面上知识面更窄，但主观表达和五道运筹大题都会直接放大失分。",
  metrics: [
    { value: "150", unit: "分", label: "专业课满分" },
    { value: "75+75", unit: "", label: "管理学 + 运筹学" },
    { value: "180", unit: "分钟", label: "建议模考时长" },
    { value: "400+", unit: "分", label: "第三方参考目标" },
  ],
  evidence: [
    {
      type: "official",
      label: "2027 招生目录",
      note: "120100 初试为 101、201、301、831。",
      url: "https://yzb.nju.edu.cn/e7/17/c47862a845591/page.htm",
    },
    {
      type: "third-party",
      label: "2026 录取汇总",
      note: "中位分 398，建议目标 408；仅作难度参考。",
      url: "",
    },
    {
      type: "mock",
      label: "完整题型模拟卷",
      note: "按公开题型重组，不是官方原卷。",
      url: "",
    },
  ],
  sources: [
    {
      type: "official",
      label: "南京大学 2027 硕士研究生招生目录",
      url: "https://yzb.nju.edu.cn/e7/17/c47862a845591/page.htm",
    },
    {
      type: "official",
      label: "南京大学 2027 招生目录 PDF",
      url: "https://yzb.nju.edu.cn/_upload/article/files/ca/9c/e07f9a8d44fdbde04eee166daf24/3459d4b1-0014-49b8-8ef6-f0ceef74b9d1.pdf",
    },
    {
      type: "official",
      label: "南京大学 2026 复试细则汇总",
      url: "https://yzb.nju.edu.cn/9e/88/c47863a827016/page.htm",
    },
    {
      type: "official",
      label: "工程管理学院 2026 复试细则",
      url: "https://sme.nju.edu.cn/9e/0b/c2040a826891/pagem.htm",
    },
    {
      type: "publisher",
      label: "周晶《运筹学》第2版出版方目录",
      url: "https://www.cmpedu.com/books/book/5609342.htm",
    },
    {
      type: "third-party",
      label: "用户提供的 2024-2026 录取数据汇总",
      url: "",
    },
  ],
  paper: {
    title: "831 管理与运筹学",
    subtitle: "150 分完整题型模拟卷",
    durationMinutes: 180,
    totalScore: 150,
    notice:
      "本卷依据官方招生目录、公开题型和你提供的资料重组。题目文字、案例与计算数值均为模拟，不代表南京大学官方命题。",
    sections: [
      {
        id: "management",
        title: "管理学",
        shortTitle: "管理",
        score: 75,
        description: "名词解释、简答、论述与案例",
        questionIds: ["nj-q1", "nj-q2", "nj-q3", "nj-q4"],
      },
      {
        id: "or",
        title: "运筹学",
        shortTitle: "运筹",
        score: 75,
        description: "五道计算大题",
        questionIds: ["nj-q5", "nj-q6", "nj-q7", "nj-q8", "nj-q9"],
      },
    ],
    questions: [
      {
        id: "nj-q1",
        number: 1,
        sectionId: "management",
        title: "名词解释",
        type: "主观题",
        score: 20,
        estimatedMinutes: 18,
        stemHtml: `
          <p>请解释下列概念，并说明其在管理中的作用或边界。每小题 5 分。</p>
          <ol class="question-list">
            <li>管理跨度（span of control）</li>
            <li>目标管理（Management by Objectives, MBO）</li>
            <li>组织文化（organizational culture）</li>
            <li>有限理性（bounded rationality）</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <ol class="answer-list">
              <li><strong>管理跨度</strong>：一名管理者能够直接有效领导的下属数量。跨度越大，层级通常越少、信息传递更快，但管理者的指导和监督负荷也越大；跨度大小应结合任务复杂性、下属能力和组织环境决定。</li>
              <li><strong>目标管理</strong>：组织通过上下级共同设定目标、明确责任、定期检查和依据结果评价绩效，把组织目标转化为个人行动的管理过程。</li>
              <li><strong>组织文化</strong>：组织成员共享的价值观念、信念、规范和基本假设，通过制度、仪式、语言、符号和行为模式表现出来，并影响成员的选择与协作方式。</li>
              <li><strong>有限理性</strong>：决策者受信息、时间、认知能力和环境不确定性限制，无法穷尽所有方案及其后果，因此往往接受“足够好”的满意方案，而非追求理论上的最优方案。</li>
            </ol>
          `,
          reasoningHtml: `
            <p>这四个概念分属组织结构、计划、组织行为和决策理论。答题时不能只写一句定义：管理跨度要说明“跨度与层级、沟通、控制成本”的权衡；目标管理要覆盖“目标设定、执行、考核、反馈”的闭环；组织文化要区分外显符号与深层假设；有限理性要落到赫伯特·西蒙的“满意化”决策。</p>
            <p>如果题目要求“作用或边界”，每个概念都应补一层评价。例如管理跨度不是越大越好，目标管理也不是简单压指标；组织文化可能提升协调，也可能形成变革阻力；有限理性解释了规则、程序和组织惯例为什么存在。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>概念定义准确：2 分。</li>
              <li>说明作用、条件或局限：2 分。</li>
              <li>术语准确、表达清楚：1 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>常见失分是把管理跨度写成管理层次；把目标管理等同于 KPI 考核；把组织文化只写成“企业氛围”；把有限理性写成“信息不完全”。后者只是条件之一，核心是决策者的认知限制和满意化选择。</p>
          `,
          textbookHtml:
            "对应罗宾斯《管理学》的组织设计、目标管理、组织文化和决策理论相关内容，以及周三多《管理学：原理与方法》的组织、计划与决策章节。",
          knowledge: [
            {
              path: ["管理学", "组织设计与组织理论", "管理跨度与管理层次"],
              explanation:
                "管理跨度决定管理者直接控制幅度，并进一步影响组织层级数量、沟通链条和控制成本。",
            },
            {
              path: ["管理学", "计划与控制", "目标管理与绩效反馈"],
              explanation:
                "目标管理把组织目标分解为可执行目标，再通过反馈和考核形成闭环。",
            },
            {
              path: ["管理学", "组织行为", "组织文化与共享假设"],
              explanation:
                "组织文化通过共同价值和规范影响协调、激励、控制及组织变革。",
            },
            {
              path: ["管理学", "决策理论", "有限理性与满意决策"],
              explanation:
                "有限理性强调信息处理能力和环境约束，解释组织为何采用规则、经验和满意化标准。",
            },
          ],
        },
      },
      {
        id: "nj-q2",
        number: 2,
        sectionId: "management",
        title: "简答题",
        type: "主观题",
        score: 24,
        estimatedMinutes: 24,
        stemHtml: `
          <p>回答下列问题。每小题 8 分。</p>
          <ol class="question-list">
            <li>比较机械式组织与有机式组织的主要差异，并说明各自适用的环境条件。</li>
            <li>说明计划、组织、领导和控制四项管理职能之间的逻辑关系。</li>
            <li>比较马斯洛需要层次理论与 ERG 理论的联系和差异。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <ol class="answer-list">
              <li><strong>机械式组织</strong>具有较高的专业化、明确的部门边界、集中决策和较多正式规则，适合环境相对稳定、任务标准化程度高的情境。<strong>有机式组织</strong>强调跨职能协作、较少层级、分散决策和灵活调整，适合环境不确定、创新要求高的情境。</li>
              <li><strong>计划</strong>确定目标与行动路径，<strong>组织</strong>配置部门、权责和资源，<strong>领导</strong>通过沟通、激励和影响力推动成员行动，<strong>控制</strong>比较实际结果与标准并纠偏。四者构成循环：计划提供标准，组织提供执行结构，领导促成行动，控制反馈结果并推动下一轮计划。</li>
              <li><strong>联系</strong>：两种理论都从人的需要出发解释动机，都认为未满足需要会驱动行为。<strong>差异</strong>：马斯洛提出生理、安全、社交、尊重和自我实现五层次，通常假定需要按层级上升；ERG 理论把需要压缩为生存、关系和成长三类，并强调需要可以同时存在、受挫后可能回归，理论更灵活。</li>
            </ol>
          `,
          reasoningHtml: `
            <p>第一小题最好用“结构、决策、规则、协调、适用环境”五个维度对照，不要只写“一个死板、一个灵活”。第二小题的关键是不要把四项职能写成并列清单，要指出它们是相互反馈的管理循环。</p>
            <p>第三小题要抓住 ERG 对马斯洛的修正：层次不是刚性阶梯；成长需要受挫时，个体可能把注意力转向关系或生存需要。这个“受挫—回归”是区别于马斯洛的重要得分点。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>第 1 小题：差异 6 分，适用情境 2 分。</li>
              <li>第 2 小题：四项职能各 1 分，逻辑关系与反馈 4 分。</li>
              <li>第 3 小题：联系 2 分，理论内容 4 分，差异与 ERG 修正 2 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>常见问题包括：把有机式组织等同于“没有规则”；把领导只写成“发号施令”；把马斯洛和 ERG 只做名称替换，忽略需要并存与受挫回归。</p>
          `,
          textbookHtml:
            "对应罗宾斯《管理学》的组织结构、管理职能和激励理论章节，以及周三多《管理学：原理与方法》的组织设计与激励章节。",
          knowledge: [
            {
              path: ["管理学", "组织设计", "机械式组织与有机式组织"],
              explanation:
                "组织结构需要与环境不确定性、技术复杂性和战略变化相匹配。",
            },
            {
              path: ["管理学", "管理职能", "计划—组织—领导—控制的闭环"],
              explanation:
                "四项职能不是线性清单，而是通过目标、资源、行为和反馈相互连接。",
            },
            {
              path: ["管理学", "激励理论", "内容型激励理论"],
              explanation:
                "马斯洛和 ERG 都解释需要如何影响动机，但 ERG 更强调多种需要并存和受挫回归。",
            },
          ],
        },
      },
      {
        id: "nj-q3",
        number: 3,
        sectionId: "management",
        title: "论述题",
        type: "主观题",
        score: 15,
        estimatedMinutes: 25,
        stemHtml: `
          <p>算法正在成为组织中的管理工具。请结合管理学理论，分析“算法管理”（algorithmic management）对计划、组织、领导、控制以及员工行为的影响，并讨论其适用边界。</p>
        `,
        analysis: {
          answerHtml: `
            <p><strong>核心判断：</strong>算法管理提升了信息处理、实时控制和资源调度能力，但它改变的是管理手段，不替代管理目标和人的判断。算法可以提高效率，也可能因目标单一、过程不透明和过度监控而损害员工自主性、信任和创新。</p>
            <p><strong>计划：</strong>算法可以改进需求预测、排班、库存和资源配置，使计划更及时；但模型选择、训练数据偏差和目标函数设置会决定“什么被优化”。如果只优化短期效率，可能挤压服务质量、员工福利和长期能力。</p>
            <p><strong>组织：</strong>算法使跨部门协调更依赖数据和平台，组织边界可能更灵活；同时权力向掌握数据、模型和规则解释权的人集中。组织设计需要明确数据治理责任、算法审批和跨部门协作机制。</p>
            <p><strong>领导：</strong>算法可提供反馈和推荐，但不能替代愿景沟通、价值判断、情感支持和冲突处理。管理者需要解释规则、回应异议，并保护员工必要的自主空间。</p>
            <p><strong>控制：</strong>算法实现实时监测、绩效评分和自动纠偏，属于前馈、同期和反馈控制的组合。若指标不完整，员工可能围绕指标“做数据”，产生目标替代和博弈行为。</p>
            <p><strong>边界：</strong>算法应设置人工复核、可解释性、申诉渠道和隐私保护；在高不确定性、高创造性和高伦理风险的任务中，应减少自动决策比例，把算法作为决策支持而非替代管理判断。</p>
          `,
          reasoningHtml: `
            <p>论述题的高分结构不是“列举优缺点”，而是用一个统一判断贯穿四项管理职能。建议采用“总论点—四项职能分析—权变边界—结论”的结构。</p>
            <p>理论落点可以包括有限理性、控制过程、目标替代、信息不对称、内在动机和组织文化。案例可以用平台派单、客服排班、绩效评分或远程办公监测，但不要写成纯技术介绍。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>总论点明确，指出算法管理的双重影响：3 分。</li>
              <li>结合四项管理职能展开，每项 2 分，共 8 分。</li>
              <li>讨论目标替代、信任、自主性、伦理或人工复核：2 分。</li>
              <li>结构完整、概念准确、案例贴切：2 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>只写人工智能技术，不写管理学；只列举算法优势，没有讨论权力、激励和控制反作用；把算法控制等同于完全客观，忽略数据偏差和目标函数的人为选择，都会降低得分。</p>
          `,
          textbookHtml:
            "对应罗宾斯《管理学》的计划、组织设计、领导、控制与组织行为内容，可结合数字组织、平台治理和管理决策理论展开。",
          knowledge: [
            {
              path: ["管理学", "数字技术与组织管理", "算法管理"],
              explanation:
                "算法管理以数据、规则和平台系统分配任务、评价行为并协调资源，重塑管理职能与权力结构。",
            },
            {
              path: ["管理学", "控制", "管理控制与目标替代"],
              explanation:
                "控制指标若无法完整反映目标，成员可能优化指标而非优化真实绩效。",
            },
            {
              path: ["管理学", "领导与激励", "自主性、信任与内在动机"],
              explanation:
                "过度监测可能削弱自主性和信任，从而影响创造性与长期投入。",
            },
          ],
        },
      },
      {
        id: "nj-q4",
        number: 4,
        sectionId: "management",
        title: "案例分析",
        type: "主观题",
        score: 16,
        estimatedMinutes: 28,
        stemHtml: `
          <p>青禾零售是一家拥有 120 家门店的区域连锁企业。总部上线统一数据平台后，要求门店实时录入库存、会员和促销数据，并以“数据完整率、线上订单履约率、门店毛利”三项指标考核店长。</p>
          <p>实施三个月后，平台数据仍然延迟；部分店长为降低缺货记录，私下把库存转移到其他门店；线上促销与线下价格冲突，门店员工对线上订单优先处理产生不满；总部认为门店执行不力，店长认为指标没有考虑门店差异。</p>
          <p>请回答：</p>
          <ol class="question-list">
            <li>从组织结构、激励和控制角度诊断问题，8 分。</li>
            <li>提出改进方案，并说明如何降低变革阻力，8 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p><strong>问题诊断：</strong>第一，总部与门店的权责边界不清。总部掌握系统和指标，门店承担执行和顾客服务，却缺少数据口径、补录权限和例外处理权。第二，绩效指标存在目标冲突：数据完整率、履约率和毛利可能互相挤压，店长为局部指标采取转移库存等机会主义行为。第三，控制系统重结果轻过程，缺少数据质量前馈控制和异常反馈机制。第四，线上线下渠道规则不统一，员工面临角色冲突，组织变革沟通不足。</p>
            <p><strong>改进方案：</strong>建立总部数据治理与门店运营的联合责任机制，明确主数据、补录、盘点与异常处理流程；减少单一惩罚性指标，改为“数据质量 + 履约 + 毛利 + 客户满意”组合评价，并设置门店类型和客流差异的调整系数；先选不同业态门店试点，培训店长理解指标逻辑，设置问题反馈和申诉渠道；同步调整线上线下价格、库存分配和员工激励，避免让一线员工承担规则冲突。</p>
            <p><strong>降低阻力：</strong>用数据和案例说明变革收益，邀请店长参与指标设计；提供过渡期和容错机制；将培训、系统支持与激励同步到位；通过阶段性成果和可见的顾客收益建立信任。</p>
          `,
          reasoningHtml: `
            <p>案例题应先识别“结构—激励—控制—变革”的因果链，而不是直接给建议。核心矛盾是：总部用统一指标控制差异化门店，导致指标冲突和目标替代；门店在权责不对称下采取防御行为。</p>
            <p>建议部分要与诊断一一对应。结构问题对应数据治理和权责；激励问题对应组合指标与差异系数；控制问题对应前馈、同期、反馈控制；变革阻力对应参与、沟通、培训和容错。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>诊断：组织结构与权责 3 分，激励冲突 3 分，控制缺陷 2 分。</li>
              <li>方案：治理机制 3 分，组合指标与差异调整 3 分，试点、培训、反馈与过渡 2 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>只归因于“员工不配合”；建议只有“加强培训、提高执行力”；没有识别指标之间的冲突；没有说明总部和门店的权责如何重新配置，都是常见失分点。</p>
          `,
          textbookHtml:
            "对应组织设计、目标与绩效管理、管理控制、组织变革和激励理论。",
          knowledge: [
            {
              path: ["管理学", "组织设计", "总部与一线的权责配置"],
              explanation:
                "权责配置需要与信息位置、决策速度和责任承担相匹配。",
            },
            {
              path: ["管理学", "控制", "前馈、同期与反馈控制"],
              explanation:
                "有效控制不仅考核结果，还要在输入、过程和输出阶段设置标准与纠偏机制。",
            },
            {
              path: ["管理学", "组织变革", "变革阻力与参与式实施"],
              explanation:
                "参与、沟通、培训和容错能降低不确定性，提升成员对变革的接受度。",
            },
            {
              path: ["管理学", "激励", "多任务代理与目标替代"],
              explanation:
                "当考核指标只覆盖部分工作时，成员可能把努力转向可测指标而忽略整体目标。",
            },
          ],
        },
      },
      {
        id: "nj-q5",
        number: 5,
        sectionId: "or",
        title: "线性规划建模与单纯形法",
        type: "计算题",
        score: 15,
        estimatedMinutes: 20,
        stemHtml: `
          <p>某工厂生产甲、乙两种产品。每件甲需要人工 4 小时、机器 2 小时、原料 1 千克；每件乙需要人工 2 小时、机器 3 小时、原料 2 千克。可用人工 240 小时、机器 180 小时、原料 100 千克。甲、乙每件利润分别为 40 元、30 元。乙的产量不超过 40 件，甲至少生产 10 件。</p>
          <ol class="question-list">
            <li>建立利润最大化的线性规划模型，5 分。</li>
            <li>用单纯形法求最优解，7 分。</li>
            <li>解释人工和原料影子价格的含义，3 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>设甲、乙产量分别为 x<sub>1</sub>、x<sub>2</sub>。</p>
            <div class="formula-block">
              max Z = 40x<sub>1</sub> + 30x<sub>2</sub><br>
              4x<sub>1</sub> + 2x<sub>2</sub> ≤ 240<br>
              2x<sub>1</sub> + 3x<sub>2</sub> ≤ 180<br>
              x<sub>1</sub> + 2x<sub>2</sub> ≤ 100<br>
              x<sub>2</sub> ≤ 40, x<sub>1</sub> ≥ 10, x<sub>1</sub>, x<sub>2</sub> ≥ 0
            </div>
            <p><strong>最优解：</strong>x<sub>1</sub> = 140/3 ≈ 46.67，x<sub>2</sub> = 80/3 ≈ 26.67，Z = 8000/3 ≈ 2666.67 元。此时人工和原料约束紧，机器和乙产量上限有剩余。</p>
            <p><strong>影子价格：</strong>人工约束的影子价格约为 8.33 元/小时，原料约束约为 6.67 元/千克。它们表示在其他条件不变时，对应资源每增加一个单位，最优利润的边际增加量。</p>
          `,
          reasoningHtml: `
            <p>将模型化为标准形并加入松弛变量：4x<sub>1</sub>+2x<sub>2</sub>+s<sub>1</sub>=240，2x<sub>1</sub>+3x<sub>2</sub>+s<sub>2</sub>=180，x<sub>1</sub>+2x<sub>2</sub>+s<sub>3</sub>=100，x<sub>2</sub>+s<sub>4</sub>=40。经过单纯形迭代，最终基变量可取 x<sub>1</sub>、x<sub>2</sub>、s<sub>2</sub>、s<sub>4</sub>，非基变量 s<sub>1</sub>=s<sub>3</sub>=0。</p>
            <p>由两个紧约束联立：4x<sub>1</sub>+2x<sub>2</sub>=240，x<sub>1</sub>+2x<sub>2</sub>=100，解得 x<sub>1</sub>=140/3，x<sub>2</sub>=80/3。代入目标函数得 2666.67。影子价格也可由最终单纯形表中松弛变量对应检验数得到。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>变量、目标函数和全部约束正确：5 分。</li>
              <li>标准形与单纯形过程合理：4 分；最优解和目标值正确：3 分。</li>
              <li>解释影子价格的边际含义：3 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>漏写甲至少生产 10 件或乙上限；把影子价格解释成“资源总价值”；最优解出现小数后误以为必须整数化。线性规划本身不要求整数，除非题目明确要求整数规划。</p>
          `,
          textbookHtml:
            "对应周晶《运筹学》线性规划建模、单纯形法、对偶理论与影子价格章节。",
          knowledge: [
            {
              path: ["运筹学", "线性规划", "线性规划建模"],
              explanation:
                "把产量、资源和利润关系转化为决策变量、目标函数与约束条件。",
            },
            {
              path: ["运筹学", "线性规划", "单纯形法"],
              explanation:
                "从基本可行解出发，通过检验数和换基迭代寻找最优解。",
            },
            {
              path: ["运筹学", "对偶理论", "影子价格"],
              explanation:
                "影子价格反映约束右端项边际变化对最优目标值的影响。",
            },
          ],
        },
      },
      {
        id: "nj-q6",
        number: 6,
        sectionId: "or",
        title: "线性规划对偶与灵敏度分析",
        type: "计算题",
        score: 15,
        estimatedMinutes: 20,
        stemHtml: `
          <p>考虑线性规划：</p>
          <div class="formula-block">
            max Z = 2x<sub>1</sub> + 3x<sub>2</sub><br>
            x<sub>1</sub> + x<sub>2</sub> ≤ b<sub>1</sub> = 4<br>
            x<sub>1</sub> + 2x<sub>2</sub> ≤ b<sub>2</sub> = 6<br>
            x<sub>1</sub> ≤ 3, x<sub>1</sub>, x<sub>2</sub> ≥ 0
          </div>
          <ol class="question-list">
            <li>写出对偶模型，5 分。</li>
            <li>求原问题和对偶问题的最优解，5 分。</li>
            <li>分析 b<sub>1</sub> 和 b<sub>2</sub> 在保持当前最优基不变时的变化范围，5 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>设三个约束的对偶变量为 y<sub>1</sub>、y<sub>2</sub>、y<sub>3</sub>。</p>
            <div class="formula-block">
              min W = 4y<sub>1</sub> + 6y<sub>2</sub> + 3y<sub>3</sub><br>
              y<sub>1</sub> + y<sub>2</sub> + y<sub>3</sub> ≥ 2<br>
              y<sub>1</sub> + 2y<sub>2</sub> ≥ 3<br>
              y<sub>1</sub>, y<sub>2</sub>, y<sub>3</sub> ≥ 0
            </div>
            <p>原问题最优解 x<sub>1</sub>=2，x<sub>2</sub>=2，Z*=10。对偶最优解 y<sub>1</sub>=1，y<sub>2</sub>=1，y<sub>3</sub>=0，W*=10，满足强对偶定理。</p>
            <p>保持当前最优基时，b<sub>1</sub> 的范围为 [3, 4.5]，b<sub>2</sub> 的范围为 [5, 8]。</p>
          `,
          reasoningHtml: `
            <p>原问题前两个约束紧：x<sub>1</sub>+x<sub>2</sub>=b<sub>1</sub>，x<sub>1</sub>+2x<sub>2</sub>=b<sub>2</sub>。当 b<sub>1</sub>=4、b<sub>2</sub>=6 时，x<sub>1</sub>=2，x<sub>2</sub>=2，第三约束 2≤3，非紧。</p>
            <p>令 b<sub>2</sub>=6，解得 x<sub>1</sub>=2b<sub>1</sub>-6，x<sub>2</sub>=6-b<sub>1</sub>。要求 x<sub>1</sub>≥0、x<sub>2</sub>≥0、x<sub>1</sub>≤3，因此 3≤b<sub>1</sub>≤4.5。</p>
            <p>令 b<sub>1</sub>=4，解得 x<sub>1</sub>=8-b<sub>2</sub>，x<sub>2</sub>=b<sub>2</sub>-4。要求 x<sub>1</sub>≥0、x<sub>2</sub>≥0、x<sub>1</sub>≤3，因此 5≤b<sub>2</sub>≤8。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>对偶目标、约束和非负条件正确：5 分。</li>
              <li>原、对偶最优解与目标值匹配：5 分。</li>
              <li>两个右端项范围及推导：每个 2.5 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>对偶不等式方向写反；漏掉第三个约束的对偶变量；求灵敏度范围时只检查非负，忽略 x<sub>1</sub>≤3；把影子价格直接当成资源市场价格。</p>
          `,
          textbookHtml:
            "对应周晶《运筹学》线性规划对偶理论、互补松弛条件和灵敏度分析章节。",
          knowledge: [
            {
              path: ["运筹学", "对偶理论", "原问题与对偶问题"],
              explanation:
                "原问题求最大化时，对偶问题从资源价值角度求最小化，并用对偶约束反映产品收益要求。",
            },
            {
              path: ["运筹学", "灵敏度分析", "右端项变化范围"],
              explanation:
                "保持最优基不变时，右端项变化必须使所有基变量仍非负并满足原约束。",
            },
            {
              path: ["运筹学", "对偶理论", "强对偶与互补松弛"],
              explanation:
                "原问题和对偶问题在最优处目标值相等，紧约束与正对偶变量之间存在互补关系。",
            },
          ],
        },
      },
      {
        id: "nj-q7",
        number: 7,
        sectionId: "or",
        title: "运输问题",
        type: "计算题",
        score: 15,
        estimatedMinutes: 20,
        stemHtml: `
          <p>三个产地 A、B、C 的供应量分别为 30、25、25；三个销地 X、Y、Z 的需求量分别为 20、35、25。单位运费如下表。</p>
          <div class="table-wrap">
            <table class="question-table">
              <thead><tr><th>产地/销地</th><th>X</th><th>Y</th><th>Z</th><th>供应</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>4</td><td>6</td><td>8</td><td>30</td></tr>
                <tr><td>B</td><td>6</td><td>4</td><td>3</td><td>25</td></tr>
                <tr><td>C</td><td>8</td><td>5</td><td>7</td><td>25</td></tr>
                <tr><td>需求</td><td>20</td><td>35</td><td>25</td><td>80</td></tr>
              </tbody>
            </table>
          </div>
          <p>用表上作业法求最小运输成本，并给出一个最优调运方案。</p>
        `,
        analysis: {
          answerHtml: `
            <p>一个最优调运方案为：A→X 20，A→Y 10，B→Z 25，C→Y 25，其余为 0。</p>
            <p>总运输成本 = 20×4 + 10×6 + 25×3 + 25×5 = 340。</p>
          `,
          reasoningHtml: `
            <p>供求总量均为 80，属于平衡运输问题。用最小元素法或伏格尔法可得初始方案：A→X 20、A→Y 10、B→Z 25、C→Y 25。该方案有 4 个正调运量；由于存在退化，需要补一个 0 基变量，例如 B→Y，使基变量数达到 m+n-1=5。</p>
            <p>取 u<sub>A</sub>=0，由基变量 A-X、A-Y、C-Y、B-Y、B-Z 依次得到 v<sub>X</sub>=4，v<sub>Y</sub>=6，u<sub>C</sub>=-1，u<sub>B</sub>=-2，v<sub>Z</sub>=5。检查非基变量：B-X、C-X、C-Z 的检验数分别为 4、5、3，均非负，因此最优。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>判断平衡并给出初始方案：5 分。</li>
              <li>位势或闭回路检验正确：6 分。</li>
              <li>最优方案和总成本正确：4 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>忽略退化时基变量数量不足；初始方案没有经过最优性检验；成本矩阵行列方向和供需条件抄错。运输问题若不要求整数，解仍应满足供需平衡，本题最优解自然为整数。</p>
          `,
          textbookHtml:
            "对应周晶《运筹学》运输问题、表上作业法、位势法和退化处理章节。",
          knowledge: [
            {
              path: ["运筹学", "运输问题", "表上作业法与初始可行解"],
              explanation:
                "运输问题利用供需平衡和成本矩阵构造初始调运方案，并满足基变量数量要求。",
            },
            {
              path: ["运筹学", "运输问题", "位势法与最优性检验"],
              explanation:
                "通过行位势和列位势计算非基变量检验数，判断当前方案是否可改进。",
            },
            {
              path: ["运筹学", "运输问题", "退化与零基变量"],
              explanation:
                "当正调运量少于 m+n-1 时，需要补零基变量以保持位势计算和迭代结构完整。",
            },
          ],
        },
      },
      {
        id: "nj-q8",
        number: 8,
        sectionId: "or",
        title: "0-1 整数规划",
        type: "计算题",
        score: 15,
        estimatedMinutes: 18,
        stemHtml: `
          <p>某公司要在五个候选位置 A、B、C、D、E 中选择服务点。各位置的建设成本分别为 8、7、6、9、10（万元），覆盖的社区如下：A 覆盖 1、2；B 覆盖 2、3；C 覆盖 3、4；D 覆盖 4、5；E 覆盖 1、5。要求所有社区 1-5 至少被一个服务点覆盖。</p>
          <ol class="question-list">
            <li>建立 0-1 整数规划模型，7 分。</li>
            <li>求最小成本方案，并说明是否存在多个最优解，8 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>设 x<sub>A</sub>,x<sub>B</sub>,x<sub>C</sub>,x<sub>D</sub>,x<sub>E</sub> 为 0-1 变量，取 1 表示建设。</p>
            <div class="formula-block">
              min Z = 8x<sub>A</sub>+7x<sub>B</sub>+6x<sub>C</sub>+9x<sub>D</sub>+10x<sub>E</sub><br>
              x<sub>A</sub>+x<sub>E</sub> ≥ 1<br>
              x<sub>A</sub>+x<sub>B</sub> ≥ 1<br>
              x<sub>B</sub>+x<sub>C</sub> ≥ 1<br>
              x<sub>C</sub>+x<sub>D</sub> ≥ 1<br>
              x<sub>D</sub>+x<sub>E</sub> ≥ 1<br>
              x<sub>A</sub>,...,x<sub>E</sub> ∈ {0,1}
            </div>
            <p>最小成本为 23 万元，存在两个最优方案：A、C、D；或 B、C、E。</p>
          `,
          reasoningHtml: `
            <p>这是集合覆盖模型：每个社区对应一个覆盖约束，每个候选点对应一个成本系数。由于只有五个 0-1 变量，可以按选择数量枚举。选择 2 个点无法覆盖全部社区；选择 3 个点时，A、C、D 和 B、C、E 都覆盖全部社区，成本分别为 8+6+9=23 和 7+6+10=23。</p>
            <p>选择更多点的成本不会低于 23，因此两个方案均为最优。若实际问题还考虑距离、容量或服务可靠性，应加入覆盖质量或分配变量。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>定义 0-1 变量并写出目标函数：3 分。</li>
              <li>五条覆盖约束完整：4 分。</li>
              <li>枚举或逻辑推导合理：5 分；最优成本和两个方案正确：3 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>把“至少覆盖一次”写成等式；漏写 0-1 约束；只找到一个最优解就忽略多解；用连续变量替代 0-1 变量。</p>
          `,
          textbookHtml:
            "对应周晶《运筹学》整数规划、0-1 规划建模和分支定界/枚举思想。",
          knowledge: [
            {
              path: ["运筹学", "整数规划", "0-1 决策变量"],
              explanation:
                "0-1 变量用于表示选址、选择、指派等二元决策。",
            },
            {
              path: ["运筹学", "整数规划", "集合覆盖模型"],
              explanation:
                "用覆盖约束保证每个需求点至少被一个设施覆盖，目标通常是最小化成本。",
            },
            {
              path: ["运筹学", "整数规划", "多最优解"],
              explanation:
                "不同决策方案可能具有相同目标值，答题时需要显式说明。",
            },
          ],
        },
      },
      {
        id: "nj-q9",
        number: 9,
        sectionId: "or",
        title: "网络计划与 PERT",
        type: "计算题",
        score: 15,
        estimatedMinutes: 22,
        stemHtml: `
          <p>某项目的工序、紧前工序和三种工期估计如下。</p>
          <div class="table-wrap">
            <table class="question-table">
              <thead><tr><th>工序</th><th>紧前工序</th><th>乐观 a</th><th>最可能 m</th><th>悲观 b</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>-</td><td>2</td><td>4</td><td>6</td></tr>
                <tr><td>B</td><td>A</td><td>3</td><td>5</td><td>7</td></tr>
                <tr><td>C</td><td>A</td><td>2</td><td>3</td><td>4</td></tr>
                <tr><td>D</td><td>B</td><td>4</td><td>6</td><td>8</td></tr>
                <tr><td>E</td><td>C</td><td>1</td><td>3</td><td>5</td></tr>
                <tr><td>F</td><td>D、E</td><td>2</td><td>4</td><td>6</td></tr>
              </tbody>
            </table>
          </div>
          <ol class="question-list">
            <li>计算各工序期望工期，7 分。</li>
            <li>确定关键路径和项目期望总工期，5 分。</li>
            <li>若总工期近似服从正态分布，估算项目在 20 天内完成的概率，3 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>期望工期按 t<sub>e</sub>=(a+4m+b)/6 计算：A=4，B=5，C=3，D=6，E=3，F=4。</p>
            <p>两条路径为 A-B-D-F 和 A-C-E-F。前者工期 19，后者工期 14，因此关键路径为 A-B-D-F，项目期望总工期为 19 天。</p>
            <p>关键路径方差为四条关键工序方差之和：4×[(b-a)/6]²=4×(4/6)²=16/9≈1.778，标准差约为 1.333。P(T≤20)≈P(Z≤0.75)≈0.773，即约 77.3%。</p>
          `,
          reasoningHtml: `
            <p>PERT 先算期望工期，再用网络路径求和。关键路径是期望工期最长的那条路径。概率题只把关键路径上的方差相加，非关键路径不计入简化模型；这是 PERT 正态近似题的常见评分点。</p>
            <p>若考试要求画网络图，应标出最早开始、最早完成、最迟开始、最迟完成和总时差。关键路径上总时差为 0。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>六个期望工期计算准确：7 分。</li>
              <li>识别两条路径、关键路径和总工期：5 分。</li>
              <li>方差、标准差、标准化和概率结论：3 分。</li>
            </ul>
          `,
          pitfallsHtml: `
            <p>只算一条路径；把最长工序当作关键路径；概率题把全部工序方差相加；计算 z 值时方向写反。概率是近似估算，不是精确值。</p>
          `,
          textbookHtml:
            "对应周晶《运筹学》网络计划、关键路径法（CPM）和 PERT 的时间参数与概率分析。",
          knowledge: [
            {
              path: ["运筹学", "网络计划", "PERT 期望工期"],
              explanation:
                "三点估计用乐观、最可能和悲观工期计算期望工期与方差。",
            },
            {
              path: ["运筹学", "网络计划", "关键路径与总时差"],
              explanation:
                "关键路径是项目网络中最长路径，决定项目期望完工时间。",
            },
            {
              path: ["运筹学", "网络计划", "完工概率"],
              explanation:
                "将关键路径工期近似为正态分布，标准化后查表估算按期完成概率。",
            },
          ],
        },
      },
    ],
  },
  weekTest: {
    chapterTitle: "罗宾斯《管理学》第16版 第16章“激励员工”",
    focus: "测试记忆负担、理论比较与主观案例输出",
    objective:
      "不要求逐字背诵。目标是理解各激励理论后，能用自己的话建立“问题—理论—方案”的答题框架。",
    tasks: [
      {
        id: "nj-week-read",
        day: "Day 1",
        title: "通读并建立一页框架",
        detail:
          "整理马斯洛、ERG、双因素、成就需要、目标设置、公平理论和期望理论，每项只写核心主张、适用条件和管理启示。",
        minutes: 100,
      },
      {
        id: "nj-week-output",
        day: "Day 2",
        title: "完成理论对照与第一道案例",
        detail:
          "不看书写出六类理论的对照表；完成案例：一名员工因薪酬不公平不满，另一名因缺乏成长而消极，分别解释并提出方案。",
        minutes: 80,
      },
      {
        id: "nj-week-retrieval",
        day: "Day 4",
        title: "48 小时闭卷回忆",
        detail:
          "闭卷复述各理论差异，找出记不住的部分；再写一遍案例提纲，检查是否能形成完整逻辑链。",
        minutes: 45,
      },
      {
        id: "nj-week-transfer",
        day: "Day 7",
        title: "新案例迁移",
        detail:
          "换一个新的团队激励情境，重新判断理论、提出措施并说明实施边界。不能翻书找原答案。",
        minutes: 60,
      },
    ],
    ratings: [
      { id: "understanding", label: "首次理解速度", hint: "1 很吃力，5 很顺畅" },
      { id: "recall", label: "48 小时闭卷回忆", hint: "1 几乎忘记，5 能重建框架" },
      { id: "transfer", label: "新案例迁移", hint: "1 无法下手，5 能独立输出" },
      { id: "sustainability", label: "持续投入意愿", hint: "1 明显抗拒，5 愿意继续" },
    ],
    notePrompt: "记录：哪些理论必须逐字背？哪些能用自己的话讲清楚？案例卡在哪一步？",
  },
  comparison: {
    scoreStructure: "管理学 75 + 运筹学 75",
    memoryLoad: 4,
    calculationLoad: 4,
    programmingLoad: 0,
    breadthLoad: 2,
    scoringStyle: "主观写作与五道运筹大题集中计分",
    mainRisk: "管理学主观题难拉开差距，运筹单题 15 分，失误成本高",
    fit: "适合管理表达较好、愿意系统训练运筹计算的人",
  },
};
