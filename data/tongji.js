window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.tongji = {
  id: "tongji",
  tabLabel: "同济大学 879",
  schoolName: "同济大学",
  englishName: "TONGJI UNIVERSITY",
  shortMark: "TJU",
  department: "经济与管理学院",
  programCode: "120100",
  programName: "管理科学与工程",
  examCode: "879",
  examName: "管理科学与工程理论",
  theme: {
    accent: "#b64b2f",
    accentStrong: "#85331f",
    accentSoft: "#f3ded7",
    accentWash: "#fbf0ec",
    ink: "#211b18",
    stamp: "#0f766e",
  },
  heroImage: "assets/images/tongji-campus.jpg",
  heroAlt: "同济大学校园主题图",
  heroSource: {
    label: "图片：同济大学官网",
    url: "https://www.tongji.edu.cn/",
  },
  headline: "运营管理、数学与编程的多点试卷",
  intro:
    "同济大学 879 的官方范围横跨运营管理、数学、信息技术与小程序编程。题型更分散，客观题能提供部分得分点，但复习广度明显更大。",
  metrics: [
    { value: "150", unit: "分", label: "专业课满分" },
    { value: "6", unit: "类", label: "官方题型" },
    { value: "180", unit: "分钟", label: "建议模考时长" },
    { value: "385", unit: "分", label: "第三方参考目标" },
  ],
  evidence: [
    {
      type: "official",
      label: "2027 招生目录",
      note: "120100 初试为 101、201、301、879。",
      url: "https://yz.tongji.edu.cn/info/1012/4240.htm",
    },
    {
      type: "official",
      label: "879 官方考试大纲",
      note: "范围、题型和参考书可在官网直接核验。",
      url: "https://yzbm.tongji.edu.cn/zsml/ksdg/519C95695387E4D8E06306221CAC3B8C",
    },
    {
      type: "third-party",
      label: "2026 录取汇总",
      note: "中位分 384，建议目标 385；仅作难度参考。",
      url: "",
    },
    {
      type: "mock",
      label: "完整题型模拟卷",
      note: "按官方大纲重组，不是官方原卷。",
      url: "",
    },
  ],
  sources: [
    {
      type: "official",
      label: "同济大学 2027 年硕士研究生招生专业目录",
      url: "https://yz.tongji.edu.cn/info/1012/4240.htm",
    },
    {
      type: "official",
      label: "同济大学 2027 年招生目录查询",
      url: "https://yzbm.tongji.edu.cn/zsml/sszsml/index/2027",
    },
    {
      type: "official",
      label: "同济大学 2027 年部分科目考试大纲",
      url: "https://yz.tongji.edu.cn/info/1012/4241.htm",
    },
    {
      type: "official",
      label: "879 管理科学与工程理论官方大纲",
      url: "https://yzbm.tongji.edu.cn/zsml/ksdg/519C95695387E4D8E06306221CAC3B8C",
    },
    {
      type: "official",
      label: "同济大学 2026 年复试录取办法",
      url: "https://yz.tongji.edu.cn/info/1012/4132.htm",
    },
    {
      type: "publisher",
      label: "马风才《运营管理》第6版出版方目录",
      url: "http://www.cmpedu.com/books/book/5604593.htm",
    },
    {
      type: "third-party",
      label: "用户提供的 2024-2026 录取数据汇总",
      url: "",
    },
  ],
  paper: {
    title: "879 管理科学与工程理论",
    subtitle: "150 分完整题型模拟卷",
    durationMinutes: 180,
    totalScore: 150,
    notice:
      "本卷严格依照同济大学 2027 年官方 879 大纲的考试范围和题型重组。所有题目均为题型模拟，不是官方原卷。",
    sections: [
      {
        id: "objective",
        title: "客观题",
        shortTitle: "客观",
        score: 40,
        description: "判断题与单项选择题",
        questionIds: ["tj-q1", "tj-q2"],
      },
      {
        id: "short",
        title: "简答与名词解释",
        shortTitle: "简答",
        score: 30,
        description: "运营管理基础表达",
        questionIds: ["tj-q3", "tj-q4", "tj-q5"],
      },
      {
        id: "calculation",
        title: "计算题",
        shortTitle: "计算",
        score: 40,
        description: "库存、MRP、PERT、数学",
        questionIds: ["tj-q6", "tj-q7", "tj-q8", "tj-q9"],
      },
      {
        id: "essay",
        title: "问答题",
        shortTitle: "问答",
        score: 20,
        description: "供应链与智能运营",
        questionIds: ["tj-q10", "tj-q11"],
      },
      {
        id: "programming",
        title: "计算机语言编程",
        shortTitle: "编程",
        score: 20,
        description: "C 语言阅读与编程",
        questionIds: ["tj-q12", "tj-q13"],
      },
    ],
    questions: [
      {
        id: "tj-q1",
        number: 1,
        sectionId: "objective",
        title: "判断题",
        type: "客观题",
        score: 20,
        estimatedMinutes: 12,
        stemHtml: `
          <p>判断下列说法是否正确，每小题 2 分。</p>
          <ol class="question-list">
            <li>经济订货批量模型通常假设需求已知且相对稳定。</li>
            <li>准时制生产的核心目标是在任何时点都把库存降为零。</li>
            <li>流程选择与产品产量、品种多样性密切相关。</li>
            <li>MRP 中的相关需求可以根据最终产品需求、物料清单和库存记录推导。</li>
            <li>关键路径是项目网络中最长的路径。</li>
            <li>质量成本只包括制造过程中发现的不良品损失。</li>
            <li>若 E(X)=5，则 E(2X+3)=13。</li>
            <li>在 C 语言中，continue 语句会立即结束整个循环。</li>
            <li>指针变量保存的是某个对象的内存地址。</li>
            <li>供应链所有成员完全整合后，总成本一定下降。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <div class="answer-grid compact">
              <span><b>1</b> 正确</span><span><b>2</b> 错误</span><span><b>3</b> 正确</span><span><b>4</b> 正确</span><span><b>5</b> 正确</span>
              <span><b>6</b> 错误</span><span><b>7</b> 正确</span><span><b>8</b> 错误</span><span><b>9</b> 正确</span><span><b>10</b> 错误</span>
            </div>
          `,
          reasoningHtml: `
            <ol class="answer-list">
              <li>EOQ 模型通常假设需求率、订货成本和持有成本已知且相对稳定，因此正确。</li>
              <li>JIT 强调按需生产、消除浪费和缩小库存，但不是在任何条件下都机械地等于零库存，因此错误。</li>
              <li>高产量低品种更适合连续或流水流程，高品种低产量更适合工艺或项目流程，因此正确。</li>
              <li>MRP 的经典输入正是主生产计划、物料清单和库存记录，因此正确。</li>
              <li>关键路径决定项目最短可能完工时间，在单代号或双代号网络中是路径总工期最长者，因此正确。</li>
              <li>质量成本包括预防成本、鉴定成本和内部/外部失败成本，不只包括不良品，因此错误。</li>
              <li>期望的线性性质给出 E(2X+3)=2E(X)+3=13，因此正确。</li>
              <li>continue 只跳过本次循环的剩余语句，break 才结束整个循环，因此错误。</li>
              <li>指针变量保存地址，通过解引用访问地址指向的对象，因此正确。</li>
              <li>整合可能改善信息流，也可能增加协调、治理和专属投资风险，不能保证总成本必然下降，因此错误。</li>
            </ol>
          `,
          scoringHtml:
            "每题 2 分，答案唯一。判断题不要因为某个表述“大体合理”就判正确，要注意绝对化词语。",
          pitfallsHtml:
            "JIT 与零库存、质量成本与制造不良、整合与必然降本都是高频概念混淆。数学题则要直接使用期望的线性性质。",
          textbookHtml:
            "对应《运营管理》的库存、流程、MRP、质量、供应链与项目管理，以及官方大纲中的概率、信息技术和 C 语言基础。",
          knowledge: [
            {
              path: ["运营管理", "库存管理", "经济订货批量假设"],
              explanation:
                "EOQ 在需求稳定、订货成本与持有成本可估计的假设下求总相关成本最低的批量。",
            },
            {
              path: ["运营管理", "流程管理", "产品—流程匹配"],
              explanation:
                "流程类型必须与产量、品种、标准化程度和柔性要求匹配。",
            },
            {
              path: ["管理数学", "概率论", "随机变量期望"],
              explanation:
                "期望具有线性性质，对任意常数 a、b 有 E(aX+b)=aE(X)+b。",
            },
            {
              path: ["信息技术", "程序控制结构", "循环控制"],
              explanation:
                "break 终止循环，continue 跳过本次迭代并进入下一轮。",
            },
          ],
        },
      },
      {
        id: "tj-q2",
        number: 2,
        sectionId: "objective",
        title: "单项选择题",
        type: "客观题",
        score: 20,
        estimatedMinutes: 15,
        stemHtml: `
          <p>每小题只有一个最符合题意的选项，每小题 2 分。</p>
          <ol class="question-list">
            <li>下列哪一项最不是服务设计区别于产品设计的重点？<br>A. 无形性　B. 顾客接触　C. 需求波动　D. 产品耐久性</li>
            <li>其他条件不变，提高每次订货批量通常会：<br>A. 年订货成本下降、年持有成本上升　B. 两者都下降　C. 两者都上升　D. 不影响库存成本</li>
            <li>下列哪一项不是 MRP 的标准输入？<br>A. 主生产计划　B. 物料清单　C. 库存记录　D. 顾客满意度调查</li>
            <li>高品种、低产量、设备通用性强的生产通常适合：<br>A. 产品布置　B. 工艺布置　C. 固定位置布置　D. 连续流水线</li>
            <li>PERT 网络中决定项目最短期望工期的路径是：<br>A. 工序数最少的路径　B. 成本最低的路径　C. 期望工期最长的路径　D. 方差最小的路径</li>
            <li>C 语言中一维数组第一个元素的下标通常是：<br>A. -1　B. 0　C. 1　D. 数组长度</li>
            <li>若 E(X)=5，则 E(2X+3) 等于：<br>A. 10　B. 13　C. 16　D. 25</li>
            <li>矩阵 diag(2,3) 的行列式等于：<br>A. 1　B. 5　C. 6　D. 9</li>
            <li>用于识别“少数关键原因造成多数问题”的质量工具是：<br>A. 控制图　B. 帕累托图　C. 甘特图　D. 亲和图</li>
            <li>信息技术在运营管理中的核心作用不包括：<br>A. 集成需求和供应信息　B. 支持计划和决策　C. 自动消除所有不确定性　D. 改善流程协同</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <div class="answer-grid compact">
              <span><b>1</b> D</span><span><b>2</b> A</span><span><b>3</b> D</span><span><b>4</b> B</span><span><b>5</b> C</span>
              <span><b>6</b> B</span><span><b>7</b> B</span><span><b>8</b> C</span><span><b>9</b> B</span><span><b>10</b> C</span>
            </div>
          `,
          reasoningHtml: `
            <ol class="answer-list">
              <li>服务更受无形性、顾客接触、同步性和需求波动影响；产品耐久性属于产品设计关注点。</li>
              <li>订货批量增加会减少订货次数，从而降低年订货成本，但平均库存增加，持有成本上升。</li>
              <li>MRP 主要使用主生产计划、BOM 和库存记录；顾客满意度调查不是标准输入。</li>
              <li>工艺布置适合多品种、小批量、设备通用和产品路线差异大的场景。</li>
              <li>关键路径是网络中的最长路径，虽然工序数不一定最多。</li>
              <li>C 数组下标从 0 开始。</li>
              <li>使用期望的线性性质：2×5+3=13。</li>
              <li>对角矩阵行列式等于对角线元素乘积 2×3=6。</li>
              <li>帕累托图把问题按频率或影响排序，用于识别关键少数。</li>
              <li>信息系统可以降低信息不对称，但不能自动消除需求、供应和技术等全部不确定性。</li>
            </ol>
          `,
          scoringHtml:
            "每题 2 分。选择题应先排除概念边界错误，再比较剩余选项。第 10 题要警惕“自动消除所有不确定性”这类绝对化表述。",
          pitfallsHtml:
            "EOQ 中两类成本的相反变化、工艺布置适用条件、关键路径定义和矩阵行列式是本卷最常见的客观题陷阱。",
          textbookHtml:
            "对应《运营管理》的服务设计、流程布置、MRP、质量管理、供应链，以及官方大纲中的线性代数、概率和 C 语言。",
          knowledge: [
            {
              path: ["运营管理", "产品与服务设计", "服务设计特征"],
              explanation:
                "服务的无形性、顾客接触和需求波动决定了服务设计更强调过程、容量和人员。",
            },
            {
              path: ["运营管理", "库存管理", "订货成本与持有成本权衡"],
              explanation:
                "批量决策在订货次数与平均库存之间进行权衡。",
            },
            {
              path: ["运营管理", "设施布置", "工艺布置"],
              explanation:
                "工艺布置按功能组织设备，适合多品种、小批量和高设备通用性。",
            },
            {
              path: ["管理数学", "线性代数", "矩阵与行列式"],
              explanation:
                "对角矩阵的行列式是对角线元素乘积，是线性代数基础计算。",
            },
          ],
        },
      },
      {
        id: "tj-q3",
        number: 3,
        sectionId: "short",
        title: "简答题：产品与服务设计和流程选择",
        type: "主观题",
        score: 10,
        estimatedMinutes: 9,
        stemHtml: `
          <p>说明产品与服务设计、流程选择之间的关系，并解释为什么“高设计质量、低流程能力”会造成运营问题。</p>
        `,
        analysis: {
          answerHtml: `
            <p>产品与服务设计定义提供给顾客的功能、质量、成本和交付要求，流程选择决定通过什么技术、组织方式、产能和人员完成这些要求。二者必须匹配：设计决定流程的任务结构，流程能力又约束设计能否稳定实现。</p>
            <p>如果设计质量很高，但流程能力不足，企业可能持续出现质量波动、返工、交付延迟和成本上升。设计承诺超出流程能力，也会造成销售与运营脱节。企业应在设计阶段同步考虑制造或服务交付能力，采用跨职能设计、可制造性分析和试产反馈。</p>
          `,
          reasoningHtml: `
            <p>答题时可以把“设计”理解为价值主张和规格，“流程”理解为价值创造方式。产品设计通常更重视功能、材料、可靠性和成本；服务设计还重视顾客旅程、接触点和容量。流程类型包括项目、工艺、批量和连续流程，选择取决于产量、品种、标准化和柔性。</p>
            <p>“设计—流程不匹配”会导致质量、成本、交付和柔性四类绩效损失。若题目要求结合例子，可用定制家具、软件服务或连锁餐饮等说明。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>说明设计与流程各自的决策对象：4 分。</li>
              <li>解释匹配关系与约束：3 分。</li>
              <li>分析质量、成本、交付或柔性后果：3 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "只分别定义设计和流程，不说明互动；把流程选择只写成设备选择；忽略服务设计中的顾客接触和容量问题。",
          textbookHtml:
            "对应《运营管理》产品与服务设计、流程战略、产品—流程矩阵和质量设计内容。",
          knowledge: [
            {
              path: ["运营管理", "产品与服务设计", "设计规格与顾客需求"],
              explanation:
                "设计把顾客需求转化为功能、质量、成本和交付要求。",
            },
            {
              path: ["运营管理", "流程管理", "产品—流程匹配"],
              explanation:
                "流程选择必须与产量、品种、标准化和柔性要求一致。",
            },
            {
              path: ["运营管理", "质量管理", "流程能力与设计质量"],
              explanation:
                "流程能力决定设计规格能否稳定、经济地实现。",
            },
          ],
        },
      },
      {
        id: "tj-q4",
        number: 4,
        sectionId: "short",
        title: "简答题：JIT 与 EOQ",
        type: "主观题",
        score: 10,
        estimatedMinutes: 9,
        stemHtml: `
          <p>比较准时制（Just-in-Time, JIT）与经典经济订货批量（Economic Order Quantity, EOQ）在库存理念、计划和改进重点上的差异。</p>
        `,
        analysis: {
          answerHtml: `
            <p>EOQ 在给定需求、订货成本和持有成本下，通过公式寻找总相关成本最低的订货批量，承认一定库存是必要的，重点是把库存成本优化到最低。</p>
            <p>JIT 把库存视为暴露流程问题的手段，强调按需生产、小批量、频繁补货、缩短提前期、稳定质量和持续消除浪费。它的目标不是机械追求零库存，而是通过流程改善降低对库存缓冲的依赖。</p>
            <p>计划上，EOQ 更偏静态批量优化，JIT 更依赖滚动需求、节拍和供应商协同。改进重点上，EOQ 重订货参数与成本平衡，JIT 重缩短准备时间、提高可靠性和减少波动。</p>
          `,
          reasoningHtml: `
            <p>两者不是简单的“先进与落后”。在需求稳定、提前期可靠、批量经济明显的环境中，EOQ 仍是有用的基准模型；JIT 对供应商、质量、计划和现场管理要求更高，实施不当可能增加缺货风险。</p>
            <p>答题时可以分别从库存角色、批量、提前期、供应商关系、质量假设和绩效指标比较。最后说明适用条件，避免绝对化。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>EOQ 的库存成本权衡：3 分。</li>
              <li>JIT 的浪费消除、小批量与流程改善：4 分。</li>
              <li>计划、供应商、质量和适用条件比较：3 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "把 JIT 简单等同零库存；把 EOQ 说成只追求订货成本最低；忽略 JIT 的质量和供应商可靠性前提。",
          textbookHtml:
            "对应《运营管理》库存管理、EOQ、JIT/精益生产和供应链协同章节。",
          knowledge: [
            {
              path: ["运营管理", "库存管理", "EOQ 成本权衡"],
              explanation:
                "EOQ 在订货成本与持有成本之间求平衡点。",
            },
            {
              path: ["运营管理", "精益生产", "准时制与小批量"],
              explanation:
                "JIT 通过缩短准备时间、稳定质量和频繁补货减少库存缓冲。",
            },
            {
              path: ["运营管理", "供应链协同", "供应商关系与提前期"],
              explanation:
                "JIT 的可行性依赖可靠的供应商、短提前期和高质量水平。",
            },
          ],
        },
      },
      {
        id: "tj-q5",
        number: 5,
        sectionId: "short",
        title: "简答题：MRP/ERP 的数据质量",
        type: "主观题",
        score: 10,
        estimatedMinutes: 9,
        stemHtml: `
          <p>说明主生产计划、物料清单和库存记录不准确时，MRP/ERP 可能产生哪些后果，并给出两项治理措施。</p>
        `,
        analysis: {
          answerHtml: `
            <p>MRP 的依据是主生产计划、物料清单和库存记录。主生产计划错误会放大需求偏差，导致过早或过晚采购；BOM 错误会导致漏采、多采或结构错误；库存记录不准会使净需求计算失真。系统可能产生虚假缺料、库存积压、生产排程冲突和供应商紧急订单，最终形成“系统有数据、现场不信任”的恶性循环。</p>
            <p>治理措施包括：建立物料主数据和 BOM 变更审批；执行循环盘点与账实核对；明确库存事务的录入时点和责任；使用数据质量看板与异常闭环；在 ERP 上线前进行跨部门数据清理和试运行。</p>
          `,
          reasoningHtml: `
            <p>MRP 的计算链非常依赖输入。净需求 = 毛需求 − 可用库存 − 已下达/计划入库 + 安全库存等，任一输入错误都会沿 BOM 层级放大。ERP 集成后，错误还可能跨采购、生产、销售和财务传播。</p>
            <p>答题时应把数据质量当作管理问题，而不是“换系统”问题。主数据治理、职责、审批、盘点和反馈缺一不可。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>说明三个输入的 MRP 作用：3 分。</li>
              <li>分析采购、库存、生产或交付后果：4 分。</li>
              <li>给出两项可执行治理措施：3 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "只回答“数据不准确会影响决策”，没有指出 MRP 的计算链；治理措施只写“加强管理”，缺少主数据、盘点和流程责任。",
          textbookHtml:
            "对应《运营管理》MRP、ERP、主数据与库存记录，以及《管理信息系统》中的数据质量和系统实施。",
          knowledge: [
            {
              path: ["运营管理", "MRP/ERP", "MRP 输入与计算链"],
              explanation:
                "主生产计划、BOM 和库存记录共同决定毛需求、净需求和计划订单。",
            },
            {
              path: ["信息系统", "数据治理", "主数据与数据质量"],
              explanation:
                "主数据准确性、完整性和及时性决定集成系统输出是否可信。",
            },
            {
              path: ["运营管理", "库存管理", "循环盘点与账实一致"],
              explanation:
                "循环盘点和异常核验能降低库存记录误差，避免 MRP 产生虚假需求。",
            },
          ],
        },
      },
      {
        id: "tj-q6",
        number: 6,
        sectionId: "calculation",
        title: "EOQ 与库存成本",
        type: "计算题",
        score: 10,
        estimatedMinutes: 10,
        stemHtml: `
          <p>某产品年需求量 10000 件，每次订货成本 200 元，单位年持有成本 4 元。假设需求稳定、订货提前期固定、无数量折扣。</p>
          <ol class="question-list">
            <li>求经济订货批量，5 分。</li>
            <li>求年订货次数和年总相关库存成本，5 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>EOQ = √(2DS/H) = √(2×10000×200/4) = 1000 件。</p>
            <p>年订货次数 = D/Q = 10000/1000 = 10 次。</p>
            <p>年订货成本 = 10×200 = 2000 元；平均库存为 Q/2=500 件，年持有成本 = 500×4 = 2000 元。总相关成本为 4000 元。</p>
          `,
          reasoningHtml: `
            <p>EOQ 的核心是令年订货成本与年持有成本相等。D 为年需求，S 为每次订货成本，H 为单位年持有成本。若题目给出单位采购价格和资金成本率，应先把 H 换算为单价×持有成本率。</p>
            <p>EOQ 不考虑缺货和数量折扣，因此结论要说明模型假设。若实际需求波动较大，应结合安全库存和再订货点。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>EOQ 公式与结果：5 分。</li>
              <li>订货次数、订货成本、持有成本和总成本：5 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "把年需求误写成月需求；持有成本用 Q 而不是 Q/2；只计算订货成本不计算持有成本；忽略单位。",
          textbookHtml:
            "对应《运营管理》库存管理中的 EOQ、订货成本、持有成本和再订货点。",
          knowledge: [
            {
              path: ["运营管理", "库存管理", "经济订货批量"],
              explanation:
                "EOQ 通过平衡订货成本与持有成本确定批量。",
            },
            {
              path: ["运营管理", "库存管理", "年总相关成本"],
              explanation:
                "总相关成本包括订货成本与平均库存持有成本。",
            },
          ],
        },
      },
      {
        id: "tj-q7",
        number: 7,
        sectionId: "calculation",
        title: "MRP 计算",
        type: "计算题",
        score: 10,
        estimatedMinutes: 13,
        stemHtml: `
          <p>产品 A 在第 6 周毛需求 100 件、第 7 周毛需求 50 件。A 现有库存 20 件，第 4 周计划入库 30 件，提前期为 2 周，采用逐批订货。</p>
          <p>每件 A 需要 2 件 B。B 现有库存 50 件，第 3 周计划入库 40 件，提前期为 1 周，采用 100 件固定批量。请计算 A 和 B 的计划订单下达。</p>
        `,
        analysis: {
          answerHtml: `
            <p><strong>A 的计划订单下达：</strong>第 4 周 50 件，第 5 周 50 件。</p>
            <p><strong>B 的毛需求：</strong>第 4 周 100 件，第 5 周 100 件。<strong>B 的计划订单下达：</strong>第 3 周 100 件，第 4 周 100 件。</p>
          `,
          reasoningHtml: `
            <p>A 的库存变化：第 4 周计划入库后可用库存变为 50；第 6 周需求 100，净需求 50，计划订单入库 50，库存归零；第 7 周再产生净需求 50，再入库 50。A 提前期为 2 周，所以对应计划订单下达为第 4 周和第 5 周各 50 件。</p>
            <p>B 的需求来源于 A 的计划订单下达，乘数为 2，因此第 4、5 周各需要 100 件。B 第 3 周有 40 件计划入库，加上现有 50 件，可用 90 件。第 4 周净需求 10，固定批量 100，入库后余 90；第 5 周再净需求 10，再入库 100，余 90。B 提前期 1 周，因此计划订单下达为第 3、4 周各 100 件。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>A 的净需求与订单下达：5 分。</li>
              <li>B 的毛需求、库存滚动和订单下达：5 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "A 的计划订单下达与计划订单入库混淆；忘记 B 的需求来自 A 的订单下达而非 A 的毛需求；固定批量 100 误按净需求 10 下达；提前期时不向前移动。",
          textbookHtml:
            "对应《运营管理》MRP 的毛需求、净需求、计划订单入库、计划订单下达、提前期和批量规则。",
          knowledge: [
            {
              path: ["运营管理", "MRP/ERP", "毛需求与净需求"],
              explanation:
                "净需求考虑现有库存、计划入库和安全库存，是计划订单入库的基础。",
            },
            {
              path: ["运营管理", "MRP/ERP", "BOM 相关需求展开"],
              explanation:
                "下层物料需求由上层物料的计划订单下达按 BOM 用量展开。",
            },
            {
              path: ["运营管理", "MRP/ERP", "提前期与批量规则"],
              explanation:
                "计划订单按规定批量确定入库，再按提前期倒推下达时点。",
            },
          ],
        },
      },
      {
        id: "tj-q8",
        number: 8,
        sectionId: "calculation",
        title: "PERT 与完工概率",
        type: "计算题",
        score: 10,
        estimatedMinutes: 12,
        stemHtml: `
          <p>某项目的工序与三种工期如下。</p>
          <div class="table-wrap">
            <table class="question-table">
              <thead><tr><th>工序</th><th>紧前工序</th><th>a</th><th>m</th><th>b</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>-</td><td>1</td><td>3</td><td>5</td></tr>
                <tr><td>B</td><td>A</td><td>2</td><td>4</td><td>6</td></tr>
                <tr><td>C</td><td>A</td><td>1</td><td>2</td><td>3</td></tr>
                <tr><td>D</td><td>B</td><td>2</td><td>5</td><td>8</td></tr>
                <tr><td>E</td><td>C</td><td>3</td><td>4</td><td>5</td></tr>
                <tr><td>F</td><td>D、E</td><td>1</td><td>3</td><td>5</td></tr>
              </tbody>
            </table>
          </div>
          <p>求关键路径、项目期望工期，并估算 17 天内完工的概率。正态分布表中 P(Z≤1.31)≈0.905。</p>
        `,
        analysis: {
          answerHtml: `
            <p>期望工期：A=3，B=4，C=2，D=5，E=4，F=3。</p>
            <p>A-B-D-F 的期望工期为 15；A-C-E-F 为 12。关键路径为 A-B-D-F，项目期望工期为 15 天。</p>
            <p>关键路径方差约为 0.444+0.444+1+0.444=2.332，标准差约为 1.527。P(T≤17)≈P(Z≤1.31)≈0.905，即约 90.5%。</p>
          `,
          reasoningHtml: `
            <p>先用 t<sub>e</sub>=(a+4m+b)/6 求期望工期，再比较两条路径。D 的方差最大，因为悲观和乐观估计差距为 6。概率估算只汇总关键路径上的方差，这是 PERT 正态近似的常见处理。</p>
            <p>如果考试要求绘制网络图，应标出各工序的最早开始、最早完成、最迟开始、最迟完成和总时差。对于非关键路径，总时差为正。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>六项期望工期和两条路径：4 分。</li>
              <li>关键路径与总工期：3 分。</li>
              <li>方差、标准差、标准化与概率结论：3 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "把 D 的 5 直接当路径总时间；概率计算遗漏方差；把非关键路径的方差也算进关键路径；z 值方向和查表阈值混淆。",
          textbookHtml:
            "对应《运营管理》项目管理中的 PERT、关键路径、项目工期概率，以及官方大纲中的概率论。",
          knowledge: [
            {
              path: ["运营管理", "项目管理", "PERT 三点估计"],
              explanation:
                "用乐观、最可能和悲观时间估计工序期望工期与不确定性。",
            },
            {
              path: ["运营管理", "项目管理", "关键路径"],
              explanation:
                "关键路径是决定项目最短期望完工时间的最长路径。",
            },
            {
              path: ["管理数学", "概率论", "正态分布与标准化"],
              explanation:
                "将项目工期近似为正态分布，用 z 值估算按时完工概率。",
            },
          ],
        },
      },
      {
        id: "tj-q9",
        number: 9,
        sectionId: "calculation",
        title: "线性代数与最优化",
        type: "计算题",
        score: 10,
        estimatedMinutes: 10,
        stemHtml: `
          <ol class="question-list">
            <li>解线性方程组，5 分：<br>x + y + z = 6；2x − y + z = 3；x + 2y − z = 2。</li>
            <li>在 x+2y=12、x,y≥0 的条件下求 f(x,y)=xy 的最大值，5 分。</li>
          </ol>
        `,
        analysis: {
          answerHtml: `
            <p>方程组解为 x=1，y=2，z=3。</p>
            <p>最优化问题中 x=12−2y，因此 f(y)=(12−2y)y=12y−2y²。令 f′(y)=12−4y=0，得 y=3，x=6，最大值 f=18。</p>
          `,
          reasoningHtml: `
            <p>线性方程组可用高斯消元：第二式减第一式得 x−2y=−3；第三式减第一式得 y−2z=−4，再代回求解。也可以把候选解代入三个方程验证，避免计算错误。</p>
            <p>最优化题是带约束的单变量化。由于 f″(y)=−4<0，y=3 是最大值点。边界 y=0 或 x=0 时 f=0，因此内部驻点即为全局最大值。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>方程组消元过程和三个未知数：5 分。</li>
              <li>代换、驻点和边界检查：5 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "只给方程组答案不写消元过程；求导后不检查二阶条件；忘记检查边界；把 x+2y=12 代成 x=12+2y。",
          textbookHtml:
            "对应官方大纲中的高等数学、线性代数和概率论基础，以及管理科学中的优化思想。",
          knowledge: [
            {
              path: ["管理数学", "线性代数", "高斯消元与线性方程组"],
              explanation:
                "通过初等行变换把方程组化为阶梯形并回代。",
            },
            {
              path: ["管理数学", "高等数学", "约束优化与驻点"],
              explanation:
                "利用约束消元将多变量问题化为单变量，并通过导数和边界判断最值。",
            },
          ],
        },
      },
      {
        id: "tj-q10",
        number: 10,
        sectionId: "essay",
        title: "问答题：牛鞭效应",
        type: "主观题",
        score: 10,
        estimatedMinutes: 9,
        stemHtml: `
          <p>解释供应链中的牛鞭效应（bullwhip effect），分析其形成原因，并给出至少三项缓解措施。</p>
        `,
        analysis: {
          answerHtml: `
            <p>牛鞭效应指需求信息从下游向上游传递时波动逐渐放大，导致上游库存、订单和生产波动大于终端需求。主要原因包括需求预测逐级更新、批量订货、价格促销导致提前购买、短缺时的配给与博弈、较长提前期和信息不共享。</p>
            <p>缓解措施包括：共享销售点数据和库存信息；采用连续补货、VMI 或 CPFR；缩短提前期并提高补货频率；稳定价格、减少促销引起的需求前移；在短缺时按历史销售或公平规则分配，而不是按订购量分配；统一预测和跨企业协同。</p>
          `,
          reasoningHtml: `
            <p>牛鞭效应不是单纯“上游预测不准”，而是信息延迟、激励和博弈共同作用。答题应将原因映射到措施：预测更新对应信息共享，批量订货对应小批量补货，价格波动对应稳定价格，短缺博弈对应公平配给。</p>
            <p>可以举快消品促销、汽车零部件或电商大促案例。结论要指出牛鞭效应会增加库存、产能闲置、运输成本和缺货风险。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>定义与波动放大机制：3 分。</li>
              <li>至少三个原因：4 分。</li>
              <li>措施与原因对应：3 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "把牛鞭效应只归因于预测误差；措施写成“加强沟通”但没有机制；只列原因不与措施对应；忽略短缺博弈和价格促销。",
          textbookHtml:
            "对应《运营管理》供应链管理、需求预测、库存与信息共享章节。",
          knowledge: [
            {
              path: ["运营管理", "供应链管理", "牛鞭效应"],
              explanation:
                "需求波动沿供应链向上游放大，源于预测、批量、价格和短缺博弈。",
            },
            {
              path: ["运营管理", "供应链协同", "信息共享与补货机制"],
              explanation:
                "共享销售点数据、连续补货和协同预测能降低信息延迟与重复预测。",
            },
            {
              path: ["运营管理", "库存管理", "安全库存与提前期"],
              explanation:
                "提前期和需求波动共同抬高安全库存，牛鞭效应会放大这种成本。",
            },
          ],
        },
      },
      {
        id: "tj-q11",
        number: 11,
        sectionId: "essay",
        title: "问答题：人工智能与运营管理",
        type: "主观题",
        score: 10,
        estimatedMinutes: 9,
        stemHtml: `
          <p>人工智能可以改善哪些运营管理环节？企业应用时需要注意哪些数据和管理的限制？</p>
        `,
        analysis: {
          answerHtml: `
            <p>人工智能可应用于需求预测、库存补货、生产排程、质量控制、设备预测性维护、物流路径优化、客服分流和供应链风险识别。其价值在于处理高维数据、发现模式、提高预测速度和实现动态决策支持。</p>
            <p>限制包括：训练数据不完整或有偏差；需求变化导致模型漂移；预测不等于因果；模型难以解释；与现有流程和信息系统集成成本高；自动化决策可能带来责任和伦理风险。企业需要建立数据治理、模型监控、人工复核和业务闭环，不能把算法输出直接当成最终决策。</p>
          `,
          reasoningHtml: `
            <p>答题要避免“AI 提高效率”的空泛结论。可以按运营流程展开：计划预测、采购库存、生产质量、物流交付和售后服务，然后分析数据、模型、组织和治理风险。</p>
            <p>与择校相关的判断是：AI 方向并不是只看“会不会编程”，还要理解业务问题、数据质量和组织流程。对于产品经理目标，更应关注需求识别、方案权衡和跨团队落地。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>至少三个运营场景及价值：5 分。</li>
              <li>数据、模型、组织或伦理限制：3 分。</li>
              <li>治理与人工复核建议：2 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "只写技术名词；把预测准确等同于业务成功；忽略数据质量和模型漂移；不提人工复核与流程责任。",
          textbookHtml:
            "对应《运营管理》的需求预测、库存、质量、项目与供应链内容，以及《管理信息系统》中的数据治理和决策支持。",
          knowledge: [
            {
              path: ["运营管理", "智能运营", "人工智能应用场景"],
              explanation:
                "AI 可嵌入预测、排程、质量控制、维护和供应链风险管理等运营流程。",
            },
            {
              path: ["信息系统", "数据治理", "数据质量与模型风险"],
              explanation:
                "数据偏差、缺失和分布变化会影响模型输出，必须持续监控和复核。",
            },
            {
              path: ["管理科学与工程", "决策支持", "人机协同"],
              explanation:
                "算法提供预测和推荐，管理者仍需承担价值判断、例外处理和最终责任。",
            },
          ],
        },
      },
      {
        id: "tj-q12",
        number: 12,
        sectionId: "programming",
        title: "C 语言程序阅读",
        type: "计算题",
        score: 10,
        estimatedMinutes: 7,
        stemHtml: `
          <p>写出下列程序的输出，并解释指针 p 的变化。</p>
          <pre class="code-block"><code>#include &lt;stdio.h&gt;

int main(void) {
    int a[5] = {2, 4, 6, 8, 10};
    int *p = a + 1;
    int s = 0;

    for (int i = 0; i &lt; 3; i++) {
        s += *(p + i);
    }

    printf("%d %d", s, *++p);
    return 0;
}</code></pre>
        `,
        analysis: {
          answerHtml: `<p>输出为：<strong>18 6</strong>。</p>`,
          reasoningHtml: `
            <p>初始 p 指向 a[1]，其值为 4。循环中 *(p+i) 依次访问 a[1]、a[2]、a[3]，即 4、6、8，累加得到 s=18。循环结束后 p 仍指向 a[1]；表达式 *++p 先令 p 指向 a[2]，再解引用得到 6。</p>
            <p>注意优先级：++p 先自增，*++p 等价于 *(++p)。若写成 (*p)++ 则是先取 a[1] 的值再自增该元素，含义不同。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>s 的计算过程与结果：5 分。</li>
              <li>指针自增顺序和最终输出：5 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "把 p 当作数组第一个元素；循环后误以为 p 自动前移；混淆 *++p 与 (*p)++；数组下标从 1 开始。",
          textbookHtml:
            "对应谭浩强《C 程序设计》或同济版 C 语言教材中的数组、指针、循环和运算符优先级。",
          knowledge: [
            {
              path: ["C 语言", "数组与指针", "指针算术与解引用"],
              explanation:
                "指针加法按元素类型移动地址，解引用访问当前指向元素。",
            },
            {
              path: ["C 语言", "控制结构", "for 循环与数组遍历"],
              explanation:
                "for 循环通过索引或指针偏移遍历数组元素。",
            },
            {
              path: ["C 语言", "运算符", "前置自增与优先级"],
              explanation:
                "前置自增先改变指针，再参与解引用；括号和前缀位置决定表达式含义。",
            },
          ],
        },
      },
      {
        id: "tj-q13",
        number: 13,
        sectionId: "programming",
        title: "C 语言程序设计",
        type: "编程题",
        score: 10,
        estimatedMinutes: 15,
        stemHtml: `
          <p>编写一个 C 函数及主程序：输入 n 个学生成绩，计算平均分，并统计高于平均分的人数。要求处理 n≤0 的输入。</p>
        `,
        analysis: {
          answerHtml: `
            <pre class="code-block"><code>#include &lt;stdio.h&gt;

int count_above(const int scores[], int n, double *average) {
    if (n &lt;= 0 || average == NULL) {
        if (average != NULL) *average = 0.0;
        return 0;
    }

    int sum = 0;
    for (int i = 0; i &lt; n; i++) {
        sum += scores[i];
    }

    *average = (double)sum / n;

    int count = 0;
    for (int i = 0; i &lt; n; i++) {
        if (scores[i] &gt; *average) {
            count++;
        }
    }
    return count;
}

int main(void) {
    int n;
    int scores[100];
    double average;

    if (scanf("%d", &amp;n) != 1) return 1;
    for (int i = 0; i &lt; n; i++) {
        if (scanf("%d", &amp;scores[i]) != 1) return 1;
    }

    int count = count_above(scores, n, &amp;average);
    if (n &lt;= 0) {
        printf("invalid input");
    } else {
        printf("%.2f %d", average, count);
    }
    return 0;
}</code></pre>
          `,
          reasoningHtml: `
            <p>程序分两步：第一次遍历求总和并计算平均分，第二次遍历统计严格高于平均分的元素。总和必须转换为 double 后再除以 n，否则会发生整数除法。对于 n≤0，函数返回 0 并把平均分置为 0，主程序输出错误提示。</p>
            <p>边界条件应检查：空数组、非法输入、最大值边界、平均分不是整数、所有成绩相同或全部低于/高于平均分。代码假定数组最多 100 个元素；若要求动态规模，可使用 malloc 或变长数组，但要检查内存分配。</p>
          `,
          scoringHtml: `
            <ul class="answer-list">
              <li>函数签名与平均分计算正确：3 分。</li>
              <li>统计高于平均分的人数：3 分。</li>
              <li>主程序输入输出与边界处理：2 分。</li>
              <li>变量类型、循环和格式规范：2 分。</li>
            </ul>
          `,
          pitfallsHtml:
            "整数除法导致平均值截断；统计时用 ≥ 而不是 >；忘记传平均分指针；没有处理 n≤0；数组越界；scanf 参数漏取地址运算符。",
          textbookHtml:
            "对应 C 语言函数、数组、指针参数、循环、输入输出和边界检查。",
          knowledge: [
            {
              path: ["C 语言", "函数", "数组参数与指针返回"],
              explanation:
                "数组作为函数参数传递首元素地址，多个输出可通过指针参数返回。",
            },
            {
              path: ["C 语言", "算法基础", "遍历、累加与计数"],
              explanation:
                "两次线性遍历分别完成平均分和高于平均分人数统计。",
            },
            {
              path: ["C 语言", "输入输出", "scanf/printf 与边界处理"],
              explanation:
                "格式化输入需要地址，输出格式和非法输入处理影响程序可靠性。",
            },
          ],
        },
      },
    ],
  },
  weekTest: {
    chapterTitle: "谭浩强《C程序设计》第5版 第5章“循环结构程序设计”",
    focus: "测试算法拆解、循环构造与独立编程能力",
    objective:
      "重点不是记语法，而是判断能否从题目构造变量、循环条件、更新方式和输出，形成完整程序逻辑。",
    tasks: [
      {
        id: "tj-week-read",
        day: "Day 1",
        title: "学习循环三要素",
        detail:
          "掌握 for、while、do-while 的执行顺序。每道例题都先写输入、变量、循环条件、更新方式和输出，再看代码。",
        minutes: 100,
      },
      {
        id: "tj-week-code",
        day: "Day 2",
        title: "独立完成三类循环题",
        detail:
          "完成累加求和、统计高于平均值的数量、判断素数。先写步骤，再写代码，不允许直接照抄例题。",
        minutes: 90,
      },
      {
        id: "tj-week-retrieval",
        day: "Day 4",
        title: "不看例题重写程序",
        detail:
          "从空白文件重写其中两道题，并解释循环为什么结束、变量在每轮如何变化。",
        minutes: 50,
      },
      {
        id: "tj-week-transfer",
        day: "Day 7",
        title: "陌生循环题迁移",
        detail:
          "完成一道此前没见过的循环题，例如输出指定数列、统计满足条件的整数或计算简单迭代。",
        minutes: 60,
      },
    ],
    ratings: [
      { id: "understanding", label: "首次理解速度", hint: "1 很吃力，5 很顺畅" },
      { id: "recall", label: "48 小时闭卷回忆", hint: "1 几乎忘记，5 能重建代码" },
      { id: "transfer", label: "陌生题迁移", hint: "1 依赖例题，5 能独立构造" },
      { id: "sustainability", label: "持续投入意愿", hint: "1 明显抗拒，5 愿意继续" },
    ],
    notePrompt: "记录：卡在题意、循环条件、变量更新还是代码语法？离开例题后还能写出什么？",
  },
  comparison: {
    scoreStructure: "判断、选择、简答、计算、问答、编程",
    memoryLoad: 2,
    calculationLoad: 4,
    programmingLoad: 5,
    breadthLoad: 5,
    scoringStyle: "题型分散，客观题、步骤分和编程题共同构成总分",
    mainRisk: "范围广，C 语言和数学统计叠加，低频知识点容易遗漏",
    fit: "适合客观题反应快、数学基础稳、愿意投入 C 语言的人",
  },
};
