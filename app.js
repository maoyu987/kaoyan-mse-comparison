(function () {
  "use strict";

  const schools = window.SITE_DATA;
  const schoolIds = Object.keys(schools);
  const fallbackSchoolId = schoolIds[0];
  const initialHash = window.location.hash.replace("#", "");
  const WEEK_STORAGE_KEY = "kaoyan-mse-week-test-v1";

  function buildDefaultWeekTracker() {
    const tracker = {};
    schoolIds.forEach((schoolId) => {
      const weekTest = schools[schoolId].weekTest;
      tracker[schoolId] = {
        tasks: Object.fromEntries(weekTest.tasks.map((task) => [task.id, false])),
        ratings: Object.fromEntries(weekTest.ratings.map((rating) => [rating.id, 0])),
        note: "",
      };
    });
    return tracker;
  }

  function loadWeekTracker() {
    const defaults = buildDefaultWeekTracker();
    try {
      const saved = JSON.parse(window.localStorage.getItem(WEEK_STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return defaults;
      schoolIds.forEach((schoolId) => {
        if (!saved[schoolId]) return;
        const weekTest = schools[schoolId].weekTest;
        weekTest.tasks.forEach((task) => {
          if (typeof saved[schoolId]?.tasks?.[task.id] === "boolean") {
            defaults[schoolId].tasks[task.id] = saved[schoolId].tasks[task.id];
          }
        });
        weekTest.ratings.forEach((rating) => {
          const value = Number(saved[schoolId]?.ratings?.[rating.id]);
          if (value >= 1 && value <= 5) defaults[schoolId].ratings[rating.id] = value;
        });
        if (typeof saved[schoolId]?.note === "string") {
          defaults[schoolId].note = saved[schoolId].note;
        }
      });
      return defaults;
    } catch {
      return defaults;
    }
  }

  function saveWeekTracker() {
    try {
      window.localStorage.setItem(WEEK_STORAGE_KEY, JSON.stringify(state.weekTracker));
    } catch {
      showToast("浏览器未允许本地保存，本轮记录只在当前页面有效");
    }
  }

  const state = {
    activeSchoolId: schoolIds.includes(initialHash) ? initialHash : fallbackSchoolId,
    activeQuestionIndex: {},
    scores: {},
    drafts: {},
    revealed: {},
    timers: {},
    knowledgeQueries: {},
    weekTracker: loadWeekTracker(),
    toastTimer: null,
  };

  schoolIds.forEach((schoolId) => {
    state.activeQuestionIndex[schoolId] = 0;
    state.scores[schoolId] = {};
    state.drafts[schoolId] = {};
    state.revealed[schoolId] = new Set();
    state.knowledgeQueries[schoolId] = "";
    state.timers[schoolId] = {
      remainingMs: schools[schoolId].paper.durationMinutes * 60 * 1000,
      endAt: null,
      running: false,
    };
  });

  const dom = {
    body: document.body,
    schoolTabs: Array.from(document.querySelectorAll("[data-school-target]")),
    schoolHero: document.getElementById("school-hero"),
    paperTitle: document.getElementById("paper-title"),
    paperMeta: document.getElementById("paper-meta"),
    sectionNav: document.getElementById("section-nav"),
    scoredCount: document.getElementById("scored-count"),
    scoreProgress: document.getElementById("score-progress"),
    scoreTotal: document.getElementById("score-total"),
    questionPosition: document.getElementById("question-position"),
    questionStrip: document.getElementById("question-strip"),
    questionNumber: document.getElementById("question-number"),
    questionSection: document.getElementById("question-section"),
    questionType: document.getElementById("question-type"),
    questionScore: document.getElementById("question-score"),
    questionTitle: document.getElementById("question-title"),
    questionBody: document.getElementById("question-body"),
    prevQuestion: document.getElementById("prev-question"),
    nextQuestion: document.getElementById("next-question"),
    answerDraft: document.getElementById("answer-draft"),
    questionScoreInput: document.getElementById("question-score-input"),
    questionScoreMax: document.getElementById("question-score-max"),
    toggleAnalysis: document.getElementById("toggle-analysis"),
    toggleAllAnalysis: document.getElementById("toggle-all-analysis"),
    analysisPanel: document.getElementById("analysis-panel"),
    analysisContent: document.getElementById("analysis-content"),
    currentKnowledge: document.getElementById("current-knowledge"),
    paperTotalScore: document.getElementById("paper-total-score"),
    sectionScoreList: document.getElementById("section-score-list"),
    fullKnowledgeTree: document.getElementById("full-knowledge-tree"),
    knowledgeSummary: document.getElementById("knowledge-summary"),
    knowledgeSearch: document.getElementById("knowledge-search-input"),
    knowledgeSearchClear: document.getElementById("knowledge-search-clear"),
    knowledgeSearchStatus: document.getElementById("knowledge-search-status"),
    sourceList: document.getElementById("source-list"),
    currentSourceNote: document.getElementById("current-source-note"),
    timerDisplay: document.getElementById("timer-display"),
    timerToggle: document.getElementById("timer-toggle"),
    timerReset: document.getElementById("timer-reset"),
    decisionBoard: document.getElementById("decision-board"),
    weekGrid: document.getElementById("week-school-grid"),
    weekVerdict: document.getElementById("week-verdict"),
    weekReset: document.getElementById("week-reset"),
    toast: document.getElementById("toast"),
  };

  function currentSchool() {
    return schools[state.activeSchoolId];
  }

  function currentQuestion() {
    return currentSchool().paper.questions[state.activeQuestionIndex[state.activeSchoolId]];
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function icon(name) {
    return `<i data-lucide="${name}" aria-hidden="true"></i>`;
  }

  function decorateIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons({
        attrs: {
          "stroke-width": 1.8,
          "aria-hidden": "true",
        },
      });
    }
  }

  function showToast(message) {
    window.clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    state.toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2200);
  }

  function formatClock(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
  }

  function formatScore(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "0";
    return Number.isInteger(numeric) ? String(numeric) : String(Math.round(numeric * 10) / 10);
  }

  function getQuestionIndexById(school, questionId) {
    return school.paper.questions.findIndex((question) => question.id === questionId);
  }

  function applyTheme() {
    const school = currentSchool();
    const root = document.documentElement;
    root.style.setProperty("--accent", school.theme.accent);
    root.style.setProperty("--accent-strong", school.theme.accentStrong);
    root.style.setProperty("--accent-soft", school.theme.accentSoft);
    root.style.setProperty("--accent-wash", school.theme.accentWash);
    root.style.setProperty("--stamp", school.theme.stamp);
    dom.body.dataset.school = school.id;
  }

  function renderHero() {
    const school = currentSchool();
    const evidenceMarkup = school.evidence
      .slice(0, 3)
      .map(
        (item) => `
          <span class="evidence-pill ${escapeHtml(item.type)}">
            ${icon(
              item.type === "official"
                ? "badge-check"
                : item.type === "mock"
                  ? "pencil-ruler"
                  : "chart-no-axes-combined",
            )}
            ${escapeHtml(item.label)}
          </span>
        `,
      )
      .join("");

    const metricsMarkup = school.metrics
      .map(
        (metric) => `
          <div class="hero-metric">
            <strong>${escapeHtml(metric.value)}<span>${escapeHtml(metric.unit)}</span></strong>
            <small>${escapeHtml(metric.label)}</small>
          </div>
        `,
      )
      .join("");

    dom.schoolHero.innerHTML = `
      <div class="hero-media" style="background-image: url('${escapeHtml(school.heroImage)}')" role="img" aria-label="${escapeHtml(school.heroAlt)}"></div>
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="hero-kicker">
            <span class="eyebrow">${escapeHtml(school.shortMark)} · ${escapeHtml(school.department)}</span>
            <span class="hero-code">${escapeHtml(school.programCode)} ${escapeHtml(school.programName)} · ${escapeHtml(school.examCode)}</span>
          </div>
          <div class="hero-title-row">
            <h1 id="school-title">${escapeHtml(school.schoolName)}</h1>
            <span class="hero-english">${escapeHtml(school.englishName)}</span>
          </div>
          <p class="hero-headline">${escapeHtml(school.headline)}</p>
          <p class="hero-intro">${escapeHtml(school.intro)}</p>
          <div class="hero-evidence">${evidenceMarkup}</div>
        </div>
        <div class="hero-metrics">${metricsMarkup}</div>
      </div>
      <a class="hero-credit" href="${escapeHtml(school.heroSource.url)}" target="_blank" rel="noreferrer">
        ${escapeHtml(school.heroSource.label)}
      </a>
    `;
    decorateIcons();
  }

  function renderSchoolTabs() {
    dom.schoolTabs.forEach((tab) => {
      const isActive = tab.dataset.schoolTarget === state.activeSchoolId;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  }

  function renderPaperSummary() {
    const school = currentSchool();
    dom.paperTitle.textContent = `${school.examCode} ${school.examName}`;
    dom.paperMeta.textContent = `${school.paper.totalScore} 分 · ${school.paper.durationMinutes} 分钟`;
    dom.currentSourceNote.textContent = school.paper.notice;
    renderSectionScoreList();
    updateScoreSummary();
  }

  function renderSectionNav() {
    const school = currentSchool();
    const activeQuestionId = currentQuestion().id;

    dom.sectionNav.innerHTML = school.paper.sections
      .map((section) => {
        const questions = section.questionIds
          .map((questionId) => school.paper.questions.find((question) => question.id === questionId))
          .filter(Boolean);

        const questionButtons = questions
          .map((question) => {
            const isActive = question.id === activeQuestionId;
            const score = state.scores[school.id][question.id];
            const isScored = score !== undefined && score !== null;
            const isRevealed = state.revealed[school.id].has(question.id);
            return `
              <button
                type="button"
                class="nav-question ${isActive ? "is-active" : ""} ${isScored ? "is-scored" : ""} ${isRevealed ? "is-revealed" : ""}"
                data-question-id="${escapeHtml(question.id)}"
                aria-current="${isActive ? "true" : "false"}"
              >
                <span class="nav-question-no">${question.number}</span>
                <span class="nav-question-title">${escapeHtml(question.title)}</span>
                <span class="nav-question-score">${question.score}分</span>
              </button>
            `;
          })
          .join("");

        return `
          <div class="section-block">
            <div class="section-header">
              <strong>${escapeHtml(section.title)}</strong>
              <span>${section.score} 分</span>
            </div>
            <div class="section-question-list">${questionButtons}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderQuestionStrip() {
    const school = currentSchool();
    const activeQuestionId = currentQuestion().id;
    dom.questionStrip.innerHTML = school.paper.questions
      .map((question) => {
        const isActive = question.id === activeQuestionId;
        const isScored = Object.prototype.hasOwnProperty.call(state.scores[school.id], question.id);
        return `
          <button
            type="button"
            class="question-jump ${isActive ? "is-active" : ""} ${isScored ? "is-scored" : ""}"
            data-question-id="${escapeHtml(question.id)}"
            aria-label="第 ${question.number} 题，${escapeHtml(question.title)}，${question.score} 分"
            aria-current="${isActive ? "true" : "false"}"
          >${question.number}</button>
        `;
      })
      .join("");
  }

  function renderQuestion() {
    const school = currentSchool();
    const questions = school.paper.questions;
    const index = state.activeQuestionIndex[school.id];
    const question = questions[index];
    const section = school.paper.sections.find((item) => item.id === question.sectionId);

    dom.questionPosition.textContent = `第 ${question.number} 题 / 共 ${questions.length} 题`;
    dom.questionNumber.textContent = String(question.number).padStart(2, "0");
    dom.questionSection.textContent = section ? section.title : question.sectionId;
    dom.questionType.textContent = question.type;
    dom.questionScore.textContent = `${question.score} 分`;
    dom.questionTitle.textContent = question.title;
    dom.questionBody.innerHTML = question.stemHtml;

    dom.prevQuestion.disabled = index === 0;
    dom.nextQuestion.disabled = index === questions.length - 1;
    dom.prevQuestion.setAttribute("aria-disabled", String(index === 0));
    dom.nextQuestion.setAttribute("aria-disabled", String(index === questions.length - 1));

    dom.answerDraft.value = state.drafts[school.id][question.id] || "";
    dom.questionScoreInput.max = String(question.score);
    dom.questionScoreMax.textContent = `/ ${question.score}`;
    const score = state.scores[school.id][question.id];
    dom.questionScoreInput.value = score === undefined || score === null ? "" : String(score);

    renderQuestionStrip();
    renderSectionNav();
    renderCurrentKnowledge();
    renderAnalysis();
    updateScoreSummary();
    decorateIcons();
  }

  function renderCurrentKnowledge() {
    const question = currentQuestion();
    dom.currentKnowledge.innerHTML = question.analysis.knowledge
      .map(
        (item) => `
          <article class="knowledge-card">
            <div class="knowledge-path">
              ${item.path
                .map((part) => `<span>${escapeHtml(part)}</span>`)
                .join("<i>›</i>")}
            </div>
            <p>${escapeHtml(item.explanation)}</p>
          </article>
        `,
      )
      .join("");
  }

  function renderAnalysis() {
    const school = currentSchool();
    const question = currentQuestion();
    const isRevealed = state.revealed[school.id].has(question.id);
    dom.analysisPanel.hidden = !isRevealed;
    dom.toggleAnalysis.querySelector("span").textContent = isRevealed ? "收起解析" : "查看解析";
    dom.toggleAnalysis.querySelector("svg")?.remove();
    dom.toggleAnalysis.insertAdjacentHTML(
      "afterbegin",
      icon(isRevealed ? "eye-off" : "scan-text"),
    );
    dom.toggleAnalysis.setAttribute("aria-expanded", String(isRevealed));

    if (!isRevealed) {
      dom.analysisContent.innerHTML = "";
      decorateIcons();
      return;
    }

    const knowledgeMarkup = question.analysis.knowledge
      .map(
        (item) => `
          <div class="knowledge-path">
            ${item.path.map((part) => `<span>${escapeHtml(part)}</span>`).join("<i>›</i>")}
          </div>
          <p class="knowledge-explanation">${escapeHtml(item.explanation)}</p>
        `,
      )
      .join("");

    dom.analysisContent.innerHTML = `
      <section class="analysis-block">
        <h3>${icon("badge-check")} 标准答案与关键结论</h3>
        ${question.analysis.answerHtml}
      </section>
      <section class="analysis-block">
        <h3>${icon("route")} 解题思路与分层展开</h3>
        ${question.analysis.reasoningHtml}
      </section>
      <section class="analysis-block">
        <h3>${icon("target")} 评分点</h3>
        ${question.analysis.scoringHtml}
      </section>
      <section class="analysis-block">
        <h3>${icon("triangle-alert")} 常见失分点</h3>
        ${question.analysis.pitfallsHtml}
      </section>
      <section class="analysis-block">
        <h3>${icon("git-branch")} 教材知识点上下层级</h3>
        ${knowledgeMarkup}
        <div class="textbook-note">${escapeHtml(question.analysis.textbookHtml)}</div>
      </section>
    `;
    decorateIcons();
  }

  function updateQuestionStatuses() {
    const school = currentSchool();
    const currentQuestionId = currentQuestion().id;

    document.querySelectorAll(".nav-question").forEach((button) => {
      const questionId = button.dataset.questionId;
      button.classList.toggle("is-active", questionId === currentQuestionId);
      button.setAttribute("aria-current", questionId === currentQuestionId ? "true" : "false");
      button.classList.toggle(
        "is-scored",
        Object.prototype.hasOwnProperty.call(state.scores[school.id], questionId),
      );
      button.classList.toggle("is-revealed", state.revealed[school.id].has(questionId));
    });

    document.querySelectorAll(".question-jump").forEach((button) => {
      const questionId = button.dataset.questionId;
      button.classList.toggle("is-active", questionId === currentQuestionId);
      button.setAttribute("aria-current", questionId === currentQuestionId ? "true" : "false");
      button.classList.toggle(
        "is-scored",
        Object.prototype.hasOwnProperty.call(state.scores[school.id], questionId),
      );
    });
  }

  function getScoreTotal(school) {
    return school.paper.questions.reduce((total, question) => {
      const value = state.scores[school.id][question.id];
      return total + (typeof value === "number" && Number.isFinite(value) ? value : 0);
    }, 0);
  }

  function updateScoreSummary() {
    const school = currentSchool();
    const total = getScoreTotal(school);
    const scored = school.paper.questions.filter((question) =>
      Object.prototype.hasOwnProperty.call(state.scores[school.id], question.id),
    ).length;
    const progress = school.paper.questions.length
      ? (scored / school.paper.questions.length) * 100
      : 0;

    dom.scoreTotal.textContent = formatScore(total);
    dom.paperTotalScore.textContent = `${formatScore(total)} / ${school.paper.totalScore}`;
    dom.scoredCount.textContent = `${scored} / ${school.paper.questions.length}`;
    dom.scoreProgress.style.width = `${progress}%`;
    renderSectionScoreList();
    updateQuestionStatuses();
  }

  function renderSectionScoreList() {
    const school = currentSchool();
    dom.sectionScoreList.innerHTML = school.paper.sections
      .map((section) => {
        const actual = section.questionIds.reduce((total, questionId) => {
          const value = state.scores[school.id][questionId];
          return total + (typeof value === "number" && Number.isFinite(value) ? value : 0);
        }, 0);
        const width = section.score ? Math.min(100, (actual / section.score) * 100) : 0;
        return `
          <div class="section-score-row" title="${escapeHtml(section.title)} ${formatScore(actual)} / ${section.score}">
            <span>${escapeHtml(section.shortTitle || section.title)}</span>
            <span class="section-score-bar"><i style="width:${width}%"></i></span>
            <span>${formatScore(actual)}/${section.score}</span>
          </div>
        `;
      })
      .join("");
  }

  function getKnowledgeStats(school) {
    const modules = school.knowledgeAtlas || [];
    const chapters = modules.flatMap((module) => module.chapters || []);
    const topics = chapters.flatMap((chapter) => chapter.topics || []);
    return {
      modules: modules.length,
      chapters: chapters.length,
      topics: topics.length,
      linkedTopics: topics.filter((topic) => (topic.questionNumbers || []).length).length,
    };
  }

  function getQuestionLinksForTopic(school, topic) {
    if (Array.isArray(topic.questionNumbers) && topic.questionNumbers.length) {
      return topic.questionNumbers;
    }

    return school.paper.questions
      .filter((question) =>
        question.analysis.knowledge.some((item) => item.path.includes(topic.title)),
      )
      .map((question) => question.number);
  }

  function topicMatchesQuery(topic, query, moduleTitle = "", chapterTitle = "") {
    if (!query) return true;
    const haystack = [
      moduleTitle,
      chapterTitle,
      topic.title,
      topic.summary,
      topic.examFocus,
      topic.pitfalls,
      topic.formula,
      topic.textbookRef,
      ...(topic.keyPoints || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function renderKnowledgeSummary(visibleTopics, query) {
    const school = currentSchool();
    const stats = getKnowledgeStats(school);
    dom.knowledgeSummary.innerHTML = `
      <span><strong>${stats.modules}</strong> 个教材模块</span>
      <span><strong>${stats.chapters}</strong> 个章节</span>
      <span><strong>${stats.topics}</strong> 个核心考点</span>
      <span><strong>${stats.linkedTopics}</strong> 个考点关联模拟题</span>
    `;
    dom.knowledgeSearchStatus.textContent = query
      ? `“${query}”匹配 ${visibleTopics} 个核心考点。`
      : "全部章节默认按教材顺序排列；展开三级考点可查看完整解析。";
  }

  function renderKnowledgeTree() {
    const school = currentSchool();
    const rawQuery = state.knowledgeQueries[school.id].trim();
    const query = rawQuery.toLowerCase();
    const modules = school.knowledgeAtlas || [];
    let visibleTopicCount = 0;
    dom.knowledgeSearch.value = state.knowledgeQueries[school.id];

    const markup = modules
      .map((module, moduleIndex) => {
        const chapters = [];
        (module.chapters || []).forEach((chapter) => {
          const topics = (chapter.topics || []).filter((topic) =>
            topicMatchesQuery(topic, query, module.title, chapter.title),
          );
          if (!topics.length) return;
          visibleTopicCount += topics.length;
          chapters.push({ chapter, topics });
        });

        if (!chapters.length) return "";
        const moduleTopicCount = chapters.reduce(
          (total, item) => total + item.topics.length,
          0,
        );

        const chapterMarkup = chapters
          .map(
            ({ chapter, topics }, chapterIndex) => `
              <details class="knowledge-chapter" ${query || (moduleIndex === 0 && chapterIndex === 0) ? "open" : ""}>
                <summary>
                  <strong>${escapeHtml(chapter.title)}</strong>
                  <span class="chapter-topic-count">${topics.length} 考点</span>
                </summary>
                <div class="knowledge-leaves">
                  ${topics
                    .map(
                      (topic) => {
                        const questionNumbers = getQuestionLinksForTopic(school, topic)
                          .filter((value, index, array) => array.indexOf(value) === index)
                          .sort((a, b) => a - b);
                        return `
                          <details class="knowledge-topic" ${query ? "open" : ""}>
                            <summary>
                              <span class="knowledge-topic-title">
                                <strong>${escapeHtml(topic.title)}</strong>
                                <span class="topic-level">${escapeHtml(topic.level || "核心")}</span>
                              </span>
                              ${icon("chevron-down")}
                            </summary>
                            <div class="knowledge-topic-body">
                              <p>${escapeHtml(topic.summary)}</p>
                              ${
                                topic.keyPoints?.length
                                  ? `<ul>${topic.keyPoints
                                      .map((point) => `<li>${escapeHtml(point)}</li>`)
                                      .join("")}</ul>`
                                  : ""
                              }
                              ${
                                topic.formula
                                  ? `<div class="topic-formula">${escapeHtml(topic.formula)}</div>`
                                  : ""
                              }
                              <div class="topic-meta-grid">
                                <div class="topic-meta">
                                  <strong>考试角度</strong>
                                  <span>${escapeHtml(topic.examFocus || "以概念辨析与框架构建为主。")}</span>
                                </div>
                                <div class="topic-meta">
                                  <strong>常见失分点</strong>
                                  <span>${escapeHtml(topic.pitfalls || "注意概念边界，不要只背名称。")}</span>
                                </div>
                              </div>
                              ${
                                questionNumbers.length
                                  ? `<div class="tree-question-links">
                                      <span class="topic-source-note">本页模拟题：</span>
                                      ${questionNumbers
                                        .map(
                                          (number) =>
                                            `<button type="button" class="tree-question-link" data-question-number="${number}" aria-label="跳到第 ${number} 题">${number}</button>`,
                                        )
                                        .join("")}
                                    </div>`
                                  : ""
                              }
                              <p class="topic-source-note">教材定位：${escapeHtml(topic.textbookRef || module.source || "按本页教材目录整理")}</p>
                            </div>
                          </details>
                        `;
                      },
                    )
                    .join("")}
                </div>
              </details>
            `,
          )
          .join("");

        return `
          <details class="knowledge-domain" ${query || moduleIndex === 0 ? "open" : ""}>
            <summary>
              <strong>${escapeHtml(module.title)}</strong>
              <span>${moduleTopicCount} 考点 · ${chapters.length} 章节</span>
            </summary>
            <div class="knowledge-chapters">
              <p class="domain-description">${escapeHtml(module.description || "")}</p>
              ${chapterMarkup}
            </div>
          </details>
        `;
      })
      .join("");

    dom.fullKnowledgeTree.innerHTML =
      markup ||
      `<div class="knowledge-empty">
        <strong>没有匹配的知识点</strong>
        <p>尝试搜索更短的概念，例如“线性规划”“质量”“C 语言”。</p>
      </div>`;
    renderKnowledgeSummary(visibleTopicCount, rawQuery);
    decorateIcons();
  }

  function renderSources() {
    const school = currentSchool();
    dom.sourceList.innerHTML = school.sources
      .map((source) => {
        const typeLabel =
          source.type === "official"
            ? "官方依据"
            : source.type === "publisher"
              ? "出版方目录"
            : source.type === "mock"
              ? "题型模拟"
              : "第三方整理";
        const typeIcon =
          source.type === "official"
            ? "badge-check"
            : source.type === "publisher"
              ? "library-big"
            : source.type === "mock"
              ? "pencil-ruler"
              : "chart-no-axes-combined";
        const content = `
          <span class="source-icon">${icon(typeIcon)}</span>
          <span>
            <strong>${escapeHtml(source.label)}</strong>
            <span>${typeLabel}</span>
          </span>
          ${source.url ? icon("arrow-up-right") : ""}
        `;

        if (source.url) {
          return `
            <a class="source-link ${escapeHtml(source.type)}" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">
              ${content}
            </a>
          `;
        }
        return `<div class="source-link ${escapeHtml(source.type)}">${content}</div>`;
      })
      .join("");
    decorateIcons();
  }

  function getWeekAverage(schoolId) {
    const ratings = state.weekTracker[schoolId].ratings;
    const values = Object.values(ratings).filter((value) => value >= 1);
    if (values.length !== Object.keys(ratings).length || !values.length) return null;
    return values.reduce((total, value) => total + value, 0) / values.length;
  }

  function renderWeekLab() {
    dom.weekGrid.innerHTML = schoolIds
      .map((schoolId) => {
        const school = schools[schoolId];
        const weekTest = school.weekTest;
        const tracker = state.weekTracker[schoolId];
        const completeTasks = weekTest.tasks.filter((task) => tracker.tasks[task.id]).length;
        const study = weekTest.studyGuide;
        const studySectionsMarkup = (study?.sections || [])
          .map(
            (section, index) => `
              <details class="study-section" ${index === 0 ? "open" : ""}>
                <summary>
                  <strong>${escapeHtml(section.title)}</strong>
                  ${icon("chevron-down")}
                </summary>
                <div class="study-section-body">${section.bodyHtml}</div>
              </details>
            `,
          )
          .join("");
        const studyChecksMarkup = (study?.checks || [])
          .map(
            (check, index) => `
              <details class="study-check">
                <summary>
                  <span>${index + 1}</span>
                  ${escapeHtml(check.question)}
                </summary>
                <p>${check.answerHtml}</p>
              </details>
            `,
          )
          .join("");
        const studyMarkup = study
          ? `
            <section class="week-study" aria-labelledby="week-study-${schoolId}">
              <div class="week-study-heading">
                <h4 id="week-study-${schoolId}">${icon("book-open-check")} 本章在线学习</h4>
                <p>${escapeHtml(study.intro)}</p>
              </div>
              <div class="study-sections">${studySectionsMarkup}</div>
              <div class="study-checks">
                <h5>闭卷自测</h5>
                ${studyChecksMarkup}
              </div>
            </section>
          `
          : "";

        const tasksMarkup = weekTest.tasks
          .map(
            (task) => `
              <label class="week-task ${tracker.tasks[task.id] ? "is-complete" : ""}">
                <input
                  type="checkbox"
                  data-week-task="${escapeHtml(task.id)}"
                  ${tracker.tasks[task.id] ? "checked" : ""}
                />
                <span class="task-check">${icon("check")}</span>
                <span class="week-task-copy">
                  <small>${escapeHtml(task.day)} · ${escapeHtml(task.minutes)} 分钟</small>
                  <strong>${escapeHtml(task.title)}</strong>
                  <span>${escapeHtml(task.detail)}</span>
                </span>
              </label>
            `,
          )
          .join("");

        const ratingsMarkup = weekTest.ratings
          .map((rating) => {
            const value = tracker.ratings[rating.id] || 0;
            return `
              <div class="week-rating">
                <div class="week-rating-head">
                  <span id="week-rating-${schoolId}-${escapeHtml(rating.id)}">${escapeHtml(rating.label)}</span>
                  <output data-week-rating-output="${escapeHtml(rating.id)}">${value || "—"}</output>
                </div>
                <div
                  class="rating-dots"
                  role="group"
                  aria-labelledby="week-rating-${schoolId}-${escapeHtml(rating.id)}"
                  data-week-rating="${escapeHtml(rating.id)}"
                >
                  ${[1, 2, 3, 4, 5]
                    .map(
                      (score) => `
                        <button
                          type="button"
                          class="rating-dot ${value === score ? "is-selected" : ""}"
                          data-week-rating-value="${score}"
                          aria-label="${escapeHtml(rating.label)} ${score} 分"
                          aria-pressed="${value === score}"
                        >${score}</button>
                      `,
                    )
                    .join("")}
                </div>
                <small>${escapeHtml(rating.hint)}</small>
              </div>
            `;
          })
          .join("");

        const average = getWeekAverage(schoolId);
        const scoreWidth = average ? (average / 5) * 100 : 0;

        return `
          <article class="week-school ${schoolId}" data-week-school="${schoolId}">
            <header class="week-school-header">
              <div class="week-school-kicker">
                <strong>${escapeHtml(school.schoolName)} ${escapeHtml(school.examCode)}</strong>
                <span>${escapeHtml(weekTest.focus)}</span>
              </div>
              <h3>${escapeHtml(weekTest.chapterTitle)}</h3>
              <p class="week-school-focus">${escapeHtml(weekTest.objective)}</p>
            </header>
            <div class="week-school-body">
              ${studyMarkup}
              <div class="week-task-list">${tasksMarkup}</div>
              <div class="week-task-progress" data-week-task-progress>
                <span>本周任务完成度</span>
                <strong>${completeTasks} / ${weekTest.tasks.length}</strong>
              </div>
              <div class="week-rating-list">${ratingsMarkup}</div>
              <label class="week-note-label">
                ${escapeHtml(weekTest.notePrompt)}
                <textarea class="week-note" data-week-note placeholder="写下卡点、错误类型和下一次复习重点。">${escapeHtml(tracker.note)}</textarea>
              </label>
              <div class="week-school-score" data-week-score>
                <div class="week-school-score-copy">
                  <span>学习适配指数（4 项平均，非录取概率）</span>
                  <div class="week-score-track"><i style="width:${scoreWidth}%"></i></div>
                </div>
                <strong>${average ? average.toFixed(1) : "—"}</strong>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    updateWeekVerdict();
    decorateIcons();
  }

  function updateWeekSchoolDisplay(schoolId) {
    const school = schools[schoolId];
    const tracker = state.weekTracker[schoolId];
    const card = dom.weekGrid.querySelector(`[data-week-school="${schoolId}"]`);
    if (!card) return;

    const tasks = Array.from(card.querySelectorAll("[data-week-task]"));
    tasks.forEach((input) => {
      const taskId = input.dataset.weekTask;
      input.closest(".week-task")?.classList.toggle(
        "is-complete",
        Boolean(tracker.tasks[taskId]),
      );
    });

    const completed = school.weekTest.tasks.filter(
      (task) => tracker.tasks[task.id],
    ).length;
    const progress = card.querySelector("[data-week-task-progress] strong");
    if (progress) progress.textContent = `${completed} / ${school.weekTest.tasks.length}`;

    school.weekTest.ratings.forEach((rating) => {
      const value = tracker.ratings[rating.id] || 0;
      const group = card.querySelector(`[data-week-rating="${rating.id}"]`);
      if (group) {
        group.querySelectorAll("[data-week-rating-value]").forEach((button) => {
          const isSelected = Number(button.dataset.weekRatingValue) === value;
          button.classList.toggle("is-selected", isSelected);
          button.setAttribute("aria-pressed", String(isSelected));
        });
      }
      const output = card.querySelector(
        `[data-week-rating-output="${rating.id}"]`,
      );
      if (output) output.textContent = value || "—";
    });

    const average = getWeekAverage(schoolId);
    const score = card.querySelector("[data-week-score]");
    if (score) {
      score.querySelector("strong").textContent = average ? average.toFixed(1) : "—";
      const bar = score.querySelector(".week-score-track i");
      if (bar) bar.style.width = `${average ? (average / 5) * 100 : 0}%`;
    }
  }

  function updateWeekVerdict() {
    const nanjingAverage = getWeekAverage("nanjing");
    const tongjiAverage = getWeekAverage("tongji");
    let title = "完成两校各 4 项自评后生成本轮结论";
    let detail =
      "先完成章节任务，再评分。不要用“是否喜欢老师讲课”替代闭卷回忆和陌生题迁移。";

    if (nanjingAverage && tongjiAverage) {
      const difference = nanjingAverage - tongjiAverage;
      if (difference >= 0.4) {
        title = "本轮学习适配偏向南京大学";
        detail = `南京 ${nanjingAverage.toFixed(1)}，同济 ${tongjiAverage.toFixed(1)}。你更容易把管理学理解为可输出的框架，当前 C 语言算法迁移成本需要继续观察。`;
      } else if (difference <= -0.4) {
        title = "本轮学习适配偏向同济大学";
        detail = `同济 ${tongjiAverage.toFixed(1)}，南京 ${nanjingAverage.toFixed(1)}。循环与程序逻辑验证表现更好，但这仍不等于录取概率更高。`;
      } else {
        title = "两校学习适配接近，暂不改变择校结论";
        detail = `南京 ${nanjingAverage.toFixed(1)}，同济 ${tongjiAverage.toFixed(1)}。此时应优先比较招生规模、复试风险和后续整卷模考，而不是继续凭章节喜好摇摆。`;
      }
    } else if (nanjingAverage || tongjiAverage) {
      const completedSchool = nanjingAverage ? "南京大学" : "同济大学";
      title = `已完成${completedSchool}验证，另一所学校尚未完成`;
      detail = "至少完成两校的四项评分后再比较，避免把章节难度差异误判为学校适配差异。";
    }

    dom.weekVerdict.innerHTML = `<strong>${escapeHtml(title)}</strong><p>${escapeHtml(detail)}</p>`;
  }

  function resetWeekTracker() {
    const confirmed = window.confirm(
      "清空两校的一周验证完成记录、自评分和笔记？此操作无法撤销。",
    );
    if (!confirmed) return;
    state.weekTracker = buildDefaultWeekTracker();
    saveWeekTracker();
    renderWeekLab();
    showToast("一周验证记录已清空");
  }

  function renderDecision() {
    const nanjing = schools.nanjing;
    const tongji = schools.tongji;

    const rows = [
      [
        "教材核心节点",
        `${getKnowledgeStats(nanjing).chapters} 章 / ${getKnowledgeStats(nanjing).topics} 考点`,
        `${getKnowledgeStats(tongji).chapters} 章 / ${getKnowledgeStats(tongji).topics} 考点`,
      ],
      [
        "模块跨度",
        "管理学与运筹学两个大模块，单模块更深",
        "运营管理、数学、信息技术与 C 语言四个模块",
      ],
      ["试卷结构", nanjing.comparison.scoreStructure, tongji.comparison.scoreStructure],
      ["记忆负担", nanjing.comparison.memoryLoad, tongji.comparison.memoryLoad],
      ["计算负担", nanjing.comparison.calculationLoad, tongji.comparison.calculationLoad],
      ["编程负担", nanjing.comparison.programmingLoad, tongji.comparison.programmingLoad],
      ["知识广度", nanjing.comparison.breadthLoad, tongji.comparison.breadthLoad],
      ["得分方式", nanjing.comparison.scoringStyle, tongji.comparison.scoringStyle],
      ["最大风险", nanjing.comparison.mainRisk, tongji.comparison.mainRisk],
      ["适合人群", nanjing.comparison.fit, tongji.comparison.fit],
    ];

    function cellValue(value) {
      if (typeof value === "number") {
        return `
          <div class="load-meter" role="img" aria-label="${value} / 5">
            ${Array.from({ length: 5 }, (_, index) => `<i class="${index < value ? "is-on" : ""}"></i>`).join("")}
          </div>
          <strong>${value} / 5</strong>
        `;
      }
      return `<strong>${escapeHtml(value)}</strong>`;
    }

    const gridMarkup = [
      `<div class="comparison-cell header">比较维度</div>`,
      `<div class="comparison-cell header">南京大学 831</div>`,
      `<div class="comparison-cell header">同济大学 879</div>`,
      ...rows.flatMap(([label, nj, tj]) => [
        `<div class="comparison-cell"><h4>${escapeHtml(label)}</h4></div>`,
        `<div class="comparison-cell"><h4>${escapeHtml(label)} · 南京</h4>${cellValue(nj)}</div>`,
        `<div class="comparison-cell"><h4>${escapeHtml(label)} · 同济</h4>${cellValue(tj)}</div>`,
      ]),
    ].join("");

    dom.decisionBoard.innerHTML = `
      <div class="decision-inner">
        <header class="decision-heading">
          <div>
            <span class="eyebrow">FINAL SCHOOL DECISION</span>
            <h2 id="decision-title">完整卷做完之后，怎样做唯一选择</h2>
          </div>
          <div class="decision-stamp">建议<br>南京</div>
        </header>
        <p class="decision-lead">
          两校核心节点数量接近，但内容形态不同：南京大学集中在管理学与运筹学，同济大学横跨运营管理、数学、信息技术与 C 语言。你当前的目标是互联网产品经理，明确不想深入编程，并且把学校平台放在城市和专业之前。南京大学 831 的切换成本更低，不考 C 语言，大数据与智能系统方向也更贴近目标。
        </p>
        <div class="decision-verdict">
          <div class="verdict-main">
            <span class="verdict-label">DEFAULT RECOMMENDATION</span>
            <h3>主攻南京大学 120100 管理科学与工程</h3>
            <p>
              按 405-410 分训练，而不是把 390 分当作安全线。管理学主观表达和五道运筹大题是决定上限的两条主线。
            </p>
          </div>
          <div class="verdict-conditions">
            <span class="verdict-label">SWITCH CONDITIONS</span>
            <p>出现以下情况时，再考虑把同济大学升为主目标：</p>
            <ul>
              <li><span>01</span> 2027 年 3-6 月的 831 模考持续低于目标线，且管理与运筹至少一科无法建立框架。</li>
              <li><span>02</span> 2028 年南京大学统考名额明显收缩，而同济大学扩招或考试范围更稳定。</li>
              <li><span>03</span> 你实际做 879 题后，发现客观题、数学与 C 语言明显比管理学写作更顺手。</li>
              <li><span>04</span> 你把“上海实习机会”和“更大招生规模”的权重提高到高于学校平台。</li>
            </ul>
          </div>
        </div>
        <div class="comparison-grid">${gridMarkup}</div>
        <div class="decision-note">
          <span>录取分数数据来自第三方汇总，不等同于官方录取统计。</span>
          <span>正式报名只能选择一所学校、一个专业。</span>
        </div>
      </div>
    `;
    decorateIcons();
  }

  function setSchool(schoolId) {
    if (!schools[schoolId] || schoolId === state.activeSchoolId) return;

    const previousTimer = state.timers[state.activeSchoolId];
    if (previousTimer.running) {
      previousTimer.remainingMs = Math.max(0, previousTimer.endAt - Date.now());
      previousTimer.running = false;
      previousTimer.endAt = null;
      showToast("已暂停上一所学校的计时");
    }

    state.activeSchoolId = schoolId;
    state.activeQuestionIndex[schoolId] = state.activeQuestionIndex[schoolId] || 0;
    window.history.replaceState(null, "", `#${schoolId}`);

    applyTheme();
    renderSchoolTabs();
    renderHero();
    renderPaperSummary();
    renderQuestion();
    renderKnowledgeTree();
    renderSources();
    updateTimerUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setQuestionByIndex(index, options = {}) {
    const school = currentSchool();
    const count = school.paper.questions.length;
    if (index < 0 || index >= count) return;
    state.activeQuestionIndex[school.id] = index;
    renderQuestion();
    if (options.scroll !== false) {
      document.getElementById("question-stage").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  function setQuestionById(questionId) {
    const school = currentSchool();
    const index = getQuestionIndexById(school, questionId);
    if (index >= 0) {
      setQuestionByIndex(index);
    }
  }

  function setQuestionByNumber(number) {
    const school = currentSchool();
    const index = school.paper.questions.findIndex((question) => question.number === number);
    if (index >= 0) setQuestionByIndex(index);
  }

  function toggleCurrentAnalysis() {
    const school = currentSchool();
    const question = currentQuestion();
    const revealed = state.revealed[school.id];
    const willReveal = !revealed.has(question.id);
    if (willReveal) {
      revealed.add(question.id);
    } else {
      revealed.delete(question.id);
    }
    renderAnalysis();
    updateQuestionStatuses();
    if (willReveal) {
      dom.analysisPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function toggleAllAnalysis() {
    const school = currentSchool();
    const allIds = school.paper.questions.map((question) => question.id);
    const allRevealed = allIds.every((id) => state.revealed[school.id].has(id));

    if (allRevealed) {
      state.revealed[school.id].clear();
      showToast("已收起本卷解析");
    } else {
      allIds.forEach((id) => state.revealed[school.id].add(id));
      showToast("已展开本卷全部解析");
    }
    renderAnalysis();
    updateQuestionStatuses();
  }

  function saveCurrentDraft() {
    const school = currentSchool();
    const question = currentQuestion();
    state.drafts[school.id][question.id] = dom.answerDraft.value;
  }

  function saveCurrentScore(rawValue, finalize) {
    const school = currentSchool();
    const question = currentQuestion();
    if (rawValue === "") {
      delete state.scores[school.id][question.id];
      updateScoreSummary();
      return;
    }

    const numeric = Number(rawValue);
    if (!Number.isFinite(numeric)) {
      if (finalize) dom.questionScoreInput.value = "";
      delete state.scores[school.id][question.id];
      updateScoreSummary();
      return;
    }

    if (numeric < 0 || numeric > question.score) {
      if (!finalize) return;
      const clamped = Math.min(question.score, Math.max(0, numeric));
      state.scores[school.id][question.id] = clamped;
      dom.questionScoreInput.value = String(clamped);
      if (numeric > question.score) showToast(`本题满分 ${question.score} 分`);
      updateScoreSummary();
      return;
    }

    state.scores[school.id][question.id] = numeric;
    if (finalize) dom.questionScoreInput.value = String(numeric);
    updateScoreSummary();
  }

  function updateTimerButtons() {
    const timer = state.timers[state.activeSchoolId];
    const label = timer.running ? "暂停计时" : "开始计时";
    dom.timerToggle.innerHTML = icon(timer.running ? "pause" : "play");
    dom.timerToggle.setAttribute("aria-label", label);
    dom.timerToggle.dataset.tooltip = label;
    decorateIcons();
  }

  function updateTimerUI() {
    const timer = state.timers[state.activeSchoolId];
    const remaining = timer.running
      ? Math.max(0, timer.endAt - Date.now())
      : timer.remainingMs;
    dom.timerDisplay.textContent = formatClock(remaining);
    updateTimerButtons();
  }

  function toggleTimer() {
    const timer = state.timers[state.activeSchoolId];
    if (timer.running) {
      timer.remainingMs = Math.max(0, timer.endAt - Date.now());
      timer.endAt = null;
      timer.running = false;
      showToast("计时已暂停");
    } else {
      if (timer.remainingMs <= 0) {
        timer.remainingMs = currentSchool().paper.durationMinutes * 60 * 1000;
      }
      timer.endAt = Date.now() + timer.remainingMs;
      timer.running = true;
      showToast("计时开始");
    }
    updateTimerUI();
  }

  function resetTimer() {
    const timer = state.timers[state.activeSchoolId];
    timer.running = false;
    timer.endAt = null;
    timer.remainingMs = currentSchool().paper.durationMinutes * 60 * 1000;
    updateTimerUI();
    showToast("计时已重置为 3 小时");
  }

  function tickTimers() {
    let activeNeedsUpdate = false;
    schoolIds.forEach((schoolId) => {
      const timer = state.timers[schoolId];
      if (!timer.running) return;
      const remaining = Math.max(0, timer.endAt - Date.now());
      timer.remainingMs = remaining;
      if (schoolId === state.activeSchoolId) activeNeedsUpdate = true;
      if (remaining <= 0) {
        timer.running = false;
        timer.endAt = null;
        timer.remainingMs = 0;
        if (schoolId === state.activeSchoolId) {
          showToast(`${schools[schoolId].schoolName}计时结束`);
        }
      }
    });
    if (activeNeedsUpdate) {
      const timer = state.timers[state.activeSchoolId];
      dom.timerDisplay.textContent = formatClock(
        timer.running ? Math.max(0, timer.endAt - Date.now()) : timer.remainingMs,
      );
      if (!timer.running) updateTimerButtons();
    }
  }

  function bindEvents() {
    dom.schoolTabs.forEach((tab) => {
      tab.addEventListener("click", () => setSchool(tab.dataset.schoolTarget));
    });

    dom.sectionNav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-question-id]");
      if (button) setQuestionById(button.dataset.questionId);
    });

    dom.questionStrip.addEventListener("click", (event) => {
      const button = event.target.closest("[data-question-id]");
      if (button) setQuestionById(button.dataset.questionId);
    });

    dom.fullKnowledgeTree.addEventListener("click", (event) => {
      const button = event.target.closest("[data-question-number]");
      if (button) setQuestionByNumber(Number(button.dataset.questionNumber));
    });

    dom.knowledgeSearch.addEventListener("input", (event) => {
      const school = currentSchool();
      state.knowledgeQueries[school.id] = event.target.value;
      renderKnowledgeTree();
    });

    dom.knowledgeSearchClear.addEventListener("click", () => {
      const school = currentSchool();
      state.knowledgeQueries[school.id] = "";
      dom.knowledgeSearch.value = "";
      renderKnowledgeTree();
      dom.knowledgeSearch.focus();
    });

    dom.prevQuestion.addEventListener("click", () => {
      setQuestionByIndex(state.activeQuestionIndex[state.activeSchoolId] - 1);
    });

    dom.nextQuestion.addEventListener("click", () => {
      setQuestionByIndex(state.activeQuestionIndex[state.activeSchoolId] + 1);
    });

    dom.toggleAnalysis.addEventListener("click", toggleCurrentAnalysis);
    dom.toggleAllAnalysis.addEventListener("click", toggleAllAnalysis);
    dom.answerDraft.addEventListener("input", saveCurrentDraft);
    dom.questionScoreInput.addEventListener("input", (event) =>
      saveCurrentScore(event.target.value, false),
    );
    dom.questionScoreInput.addEventListener("change", (event) =>
      saveCurrentScore(event.target.value, true),
    );
    dom.timerToggle.addEventListener("click", toggleTimer);
    dom.timerReset.addEventListener("click", resetTimer);
    dom.weekReset.addEventListener("click", resetWeekTracker);

    dom.weekGrid.addEventListener("change", (event) => {
      const input = event.target.closest("[data-week-task]");
      if (!input) return;
      const card = input.closest("[data-week-school]");
      const schoolId = card?.dataset.weekSchool;
      if (!schoolId) return;
      state.weekTracker[schoolId].tasks[input.dataset.weekTask] = input.checked;
      saveWeekTracker();
      updateWeekSchoolDisplay(schoolId);
      updateWeekVerdict();
    });

    dom.weekGrid.addEventListener("click", (event) => {
      const ratingButton = event.target.closest("[data-week-rating-value]");
      if (!ratingButton) return;
      const card = ratingButton.closest("[data-week-school]");
      const group = ratingButton.closest("[data-week-rating]");
      const schoolId = card?.dataset.weekSchool;
      if (!schoolId || !group) return;
      state.weekTracker[schoolId].ratings[group.dataset.weekRating] = Number(
        ratingButton.dataset.weekRatingValue,
      );
      saveWeekTracker();
      updateWeekSchoolDisplay(schoolId);
      updateWeekVerdict();
    });

    dom.weekGrid.addEventListener("input", (event) => {
      const note = event.target.closest("[data-week-note]");
      if (!note) return;
      const card = note.closest("[data-week-school]");
      const schoolId = card?.dataset.weekSchool;
      if (!schoolId) return;
      state.weekTracker[schoolId].note = note.value;
      saveWeekTracker();
    });

    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;
      if (isTyping) return;

      if (event.key === "ArrowLeft") {
        const index = state.activeQuestionIndex[state.activeSchoolId];
        if (index > 0) setQuestionByIndex(index - 1);
      }
      if (event.key === "ArrowRight") {
        const index = state.activeQuestionIndex[state.activeSchoolId];
        if (index < currentSchool().paper.questions.length - 1) {
          setQuestionByIndex(index + 1);
        }
      }
    });
  }

  function init() {
    applyTheme();
    renderSchoolTabs();
    renderHero();
    renderPaperSummary();
    renderQuestion();
    renderKnowledgeTree();
    renderSources();
    renderWeekLab();
    renderDecision();
    updateTimerUI();
    bindEvents();
    decorateIcons();
    window.setInterval(tickTimers, 250);
  }

  init();
})();
