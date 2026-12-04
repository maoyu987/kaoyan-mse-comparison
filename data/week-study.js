window.SITE_DATA = window.SITE_DATA || {};

(() => {
  window.SITE_DATA.nanjing.weekTest.studyGuide = {
    intro:
      "本章学习目标不是逐字背书，而是理解不同激励理论解释的是哪一类员工问题，并能在新的管理情境中选择理论、提出措施和说明边界。",
    sections: [
      {
        title: "一、激励的基本机制",
        bodyHtml: `
          <p>激励是促使个体产生、维持并指向组织目标的行为过程。管理学通常把激励理解为“需要—动机—行为—结果—反馈”的链条：未满足的需要产生驱动力，个体选择某种行为，行为带来绩效和奖励，奖励又影响下一轮投入。</p>
          <ul class="study-list">
            <li><strong>需要</strong>：个体希望获得的缺失状态，例如安全、认可、成长。</li>
            <li><strong>动机</strong>：推动行为的心理力量，受个体价值、期望和情境影响。</li>
            <li><strong>行为</strong>：员工实际投入的努力、策略和持续性。</li>
            <li><strong>绩效与奖励</strong>：绩效受能力、机会和激励共同影响，奖励不一定自动转化为满意。</li>
          </ul>
          <p class="study-callout">分析员工问题时，先判断问题出在“不会做”“不愿意做”“做了没有回报”还是“规则不公平”，不要一上来就写“加强激励”。</p>
        `,
      },
      {
        title: "二、四类内容型激励理论",
        bodyHtml: `
          <p>内容型理论研究“什么需要驱动行为”。考试中最重要的是比较理论，而不是只背层级名称。</p>
          <div class="study-table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>理论</th><th>核心需要</th><th>管理启示</th><th>考试区分点</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>马斯洛需要层次</td>
                  <td>生理、安全、社交、尊重、自我实现</td>
                  <td>识别员工当前最迫切的需要</td>
                  <td>五层次；需要通常由低到高，但现实并非绝对阶梯</td>
                </tr>
                <tr>
                  <td>ERG 理论</td>
                  <td>生存、关系、成长</td>
                  <td>多种需要可同时存在；成长受挫时可能回归关系或生存需要</td>
                  <td>比马斯洛更灵活；强调受挫—回归</td>
                </tr>
                <tr>
                  <td>双因素理论</td>
                  <td>保健因素、激励因素</td>
                  <td>薪酬、工作条件不足会不满，但不一定能产生持续激励</td>
                  <td>“没有不满”不等于“被激励”</td>
                </tr>
                <tr>
                  <td>成就需要理论</td>
                  <td>成就、权力、亲和需要</td>
                  <td>不同员工的主导需要不同，岗位设计应匹配</td>
                  <td>成就需要强的人偏好适度挑战和明确反馈</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>案例中如果员工说“工资低”，先分清是保健因素不足、分配不公平，还是期望中“努力能否带来更高绩效和奖励”出了问题。这三类判断对应的方案不同。</p>
        `,
      },
      {
        title: "三、四类过程型激励理论",
        bodyHtml: `
          <p>过程型理论研究“行为如何被激发、维持和评价”。</p>
          <ol class="study-list">
            <li><strong>目标设置理论</strong>：具体、有难度且可反馈的目标更能提升绩效。关键条件是员工接受目标、具备能力和获得反馈。</li>
            <li><strong>强化理论</strong>：行为后果影响未来行为。正强化、负强化、惩罚和消退要区分，奖励应及时、明确并指向期望行为。</li>
            <li><strong>公平理论</strong>：员工比较自己的投入产出与他人的投入产出。分配公平、程序公平和互动公平均会影响满意度与行为。</li>
            <li><strong>期望理论</strong>：动机取决于“努力是否能带来绩效”“绩效是否带来奖励”“奖励是否有价值”三条认知链。</li>
          </ol>
          <p class="study-callout">答题时可以用“期望—工具—效价”检查方案：员工是否相信做得到？做到后是否真的得到奖励？这个奖励对他是否重要？</p>
        `,
      },
      {
        title: "四、案例答题框架与边界",
        bodyHtml: `
          <p>推荐使用五步结构：</p>
          <ol class="study-list">
            <li><strong>识别症状</strong>：绩效下降、离职、缺勤、消极执行或冲突。</li>
            <li><strong>判断问题</strong>：能力不足、动机不足、机会不足、公平感受损或目标不清。</li>
            <li><strong>选择理论</strong>：内容型理论解释需要，过程型理论解释认知和分配。</li>
            <li><strong>提出方案</strong>：工作设计、目标与反馈、奖励公平、培训、授权、沟通。</li>
            <li><strong>说明边界</strong>：预算、岗位差异、员工偏好、组织公平和长期副作用。</li>
          </ol>
          <p>如果一个案例同时有薪酬不满和成长不足，不要只选一个理论。可以先用公平理论解释薪酬比较，再用 ERG 或双因素理论解释成长需要，最后用期望理论检查方案能否被员工相信。</p>
        `,
      },
    ],
    checks: [
      {
        question: "马斯洛与 ERG 最重要的区别是什么？",
        answerHtml:
          "ERG 不把需要看成刚性五层阶梯，强调生存、关系和成长可同时存在；成长需要受挫时，个体可能回归关注关系或生存需要。",
      },
      {
        question: "为什么提高工资不一定能持续提升积极性？",
        answerHtml:
          "工资可能主要是保健因素；它不足会造成不满，但满足后未必带来持续激励。还要检查公平、成长机会、目标反馈和期望链条。",
      },
      {
        question: "用期望理论分析“员工认为再努力也拿不到高绩效”。",
        answerHtml:
          "问题在努力—绩效期望偏低。方案应改善资源、培训、目标清晰度和可控性，让员工相信投入能转化为绩效。",
      },
      {
        question: "写一个案例答题总框架。",
        answerHtml:
          "症状识别—问题归因—选择理论—提出匹配措施—说明实施边界；措施要与原因一一对应。",
      },
    ],
  };

  window.SITE_DATA.tongji.weekTest.studyGuide = {
    intro:
      "本章学习目标不是记更多语法，而是掌握从题目构造循环的程序思维：先确定重复对象、状态变量和终止条件，再把步骤翻译成代码。",
    sections: [
      {
        title: "一、循环的本质：重复与终止",
        bodyHtml: `
          <p>循环不是“把代码重复写几遍”，而是让程序在满足条件时反复执行同一组操作，并确保状态不断变化，最终能够结束。</p>
          <div class="loop-anatomy">
            <span>初始化</span><i>→</i><span>判断条件</span><i>→</i><span>执行循环体</span><i>→</i><span>更新状态</span><i>↺</i>
          </div>
          <p>任何循环都必须回答四个问题：</p>
          <ul class="study-list">
            <li>哪些操作需要重复？</li>
            <li>循环由哪个变量控制？</li>
            <li>继续循环的条件是什么？</li>
            <li>每轮发生了什么变化，为什么最终会停止？</li>
          </ul>
        `,
      },
      {
        title: "二、三种循环结构",
        bodyHtml: `
          <div class="study-table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>结构</th><th>执行特点</th><th>适用场景</th><th>注意点</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>for(初始化; 条件; 更新)</code></td>
                  <td>先判断，再执行；初始化和更新集中在头部</td>
                  <td>次数明确或计数型循环</td>
                  <td>循环变量作用域与边界</td>
                </tr>
                <tr>
                  <td><code>while(条件)</code></td>
                  <td>先判断，条件为真才执行</td>
                  <td>次数未知、由状态控制</td>
                  <td>循环体内必须更新状态</td>
                </tr>
                <tr>
                  <td><code>do { ... } while(条件)</code></td>
                  <td>先执行一次，再判断</td>
                  <td>至少执行一次，例如菜单或输入校验</td>
                  <td>条件后的分号不能漏</td>
                </tr>
              </tbody>
            </table>
          </div>
          <pre class="code-block"><code>#include &lt;stdio.h&gt;

int main(void) {
    int sum = 0;
    for (int i = 1; i &lt;= 5; i++) {
        sum += i;
    }
    printf("%d\n", sum);
    return 0;
}</code></pre>
          <p>上面程序的状态是 <code>i</code> 和 <code>sum</code>。每轮 <code>i</code> 增加 1，<code>sum</code> 累加，因此最终 <code>i&gt;5</code> 时终止。</p>
        `,
      },
      {
        title: "三、从题目到代码的五步法",
        bodyHtml: `
          <ol class="study-list">
            <li><strong>输入</strong>：数据从哪里来，共有多少项，是否有终止标志。</li>
            <li><strong>状态变量</strong>：需要记录总和、数量、最大值、是否满足条件等。</li>
            <li><strong>循环条件</strong>：继续处理下一项的条件是什么。</li>
            <li><strong>循环体</strong>：每轮读取、判断、更新哪些变量。</li>
            <li><strong>结束处理</strong>：循环结束后输出什么，是否要处理零项或异常。</li>
          </ol>
          <p><strong>例：统计高于平均分的人数。</strong>第一遍循环求总分与人数；计算平均分；第二遍循环统计分数高于平均分的人数。两次循环不是重复，而是承担不同任务。</p>
          <pre class="code-block"><code>int n;
int scores[100];
int sum = 0;

for (int i = 0; i &lt; n; i++) {
    sum += scores[i];
}

double average = (double)sum / n;

int count = 0;
for (int i = 0; i &lt; n; i++) {
    if (scores[i] &gt; average) {
        count++;
    }
}</code></pre>
          <p><strong>例：判断素数。</strong>若 n≤1，则不是素数；从 2 试到 √n 或 n−1，只要能整除就立即停止，不需要继续检查。</p>
          <pre class="code-block"><code>int is_prime(int n) {
    if (n &lt;= 1) return 0;
    for (int i = 2; i * i &lt;= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}</code></pre>
        `,
      },
      {
        title: "四、break、continue 与常见错误",
        bodyHtml: `
          <ul class="study-list">
            <li><code>break</code>：立即结束当前循环，常用于“已经找到答案”。</li>
            <li><code>continue</code>：跳过本轮剩余语句，进入下一轮。</li>
            <li>循环变量不更新，容易形成死循环。</li>
            <li>边界写成 <code>&lt;</code> 或 <code>&lt;=</code> 时，要明确最后一个有效项是谁。</li>
            <li>整数除法会截断平均值，应先把总和转换为 <code>double</code>。</li>
            <li>嵌套循环要分别检查内层和外层的终止条件。</li>
          </ul>
          <p class="study-callout">调试时逐轮打印关键变量，比只盯着整段代码更容易发现循环条件、更新和边界错误。</p>
        `,
      },
    ],
    checks: [
      {
        question: "while 循环最常见的死循环原因是什么？",
        answerHtml:
          "循环条件依赖的状态没有在循环体中更新，或者更新方向与终止条件相反。",
      },
      {
        question: "do-while 与 while 的核心区别是什么？",
        answerHtml:
          "do-while 先执行一次循环体再判断条件，因此至少执行一次；while 先判断，条件不成立时一次也不执行。",
      },
      {
        question: "统计高于平均分人数为什么常需要两遍循环？",
        answerHtml:
          "第一遍需要求出总和进而计算平均分；平均分确定后，第二遍才能判断每个分数是否高于平均值。",
      },
      {
        question: "判断素数时为什么找到因子后可以立即结束？",
        answerHtml:
          "只要能找到一个除 1 和自身外的因子，就已经能证明它不是素数，继续检查不会改变结论。",
      },
    ],
  };
})();
