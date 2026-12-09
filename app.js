(() => {
  window.applyEditorialFixes?.();
  window.applyMultipleResponseQuestions?.();
  window.applyAz104DidacticRevision?.();
  window.applyAz104CourseNarrative?.();
  window.applyAwsDidacticLayer?.();
  const courseCatalog=window.COURSE_CATALOG||{};
  const resolveCourseId=id=>id==='aws-dva-c03'?'aws-dva-c02':id;
  let activeCourseId=resolveCourseId(location.hash.replace('#',''));
  if(!courseCatalog[activeCourseId])activeCourseId=null;
  let activeConfig=courseCatalog[activeCourseId||'aws-saa-c03'];
  let STORE_KEY=activeConfig.storeKey;
  const STATE_VERSION = 2;
  const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
  let EXAM_DURATION_SECONDS = activeConfig.durationSeconds;
  let EXAM_BLUEPRINT = activeConfig.blueprint;
  const DOMAIN_MODULES = {
    secure: new Set(['04','05','06','07','08','09','10','12','13','15','31','48']),
    resilient: new Set(['02','19','21','23','25','26','32','33','34','35','37','44','49','52','53']),
    cost: new Set(['03','18','22','28','30','40','41','45','50'])
  };

  const el = (id) => document.getElementById(id);
  const appView = el('appView');
  const courseNav = el('courseNav');
  const breadcrumb = el('breadcrumb');
  const reviewBadge = el('reviewBadge');
  const overallProgressText = el('overallProgressText');
  const overallProgressBar = el('overallProgressBar');
  const languageSelect = el('languageSelect');
  const appShell=el('appShell');
  const courseCatalogView=el('courseCatalog');

  let state = loadState();
  let COURSE = courseForLanguage(state.language);
  let currentView = 'dashboard';
  let currentModuleId = null;
  let currentTab = 'study';
  let flashIndex = 0;
  let flashKind = 'all';
  let quizPage = 0;
  let quizFilter = 'all';
  let currentReviewId = null;
  let activeNotebookReader = null;

  function defaultState() {
    return { version: STATE_VERSION, modules: {}, notes: {}, quiz: {}, exams: { active: null, history: [] }, notebooks: { pages: {}, annotations: {}, compact: true, color: 'yellow', lastNotebookId: '01' }, theme: 'light', language: 'pt', lastModule: null, sidebarCollapsed: false };
  }

  function t(key, values={}) {
    const dictionary = window.APP_I18N?.[state.language] || window.APP_I18N?.pt || {};
    const fallback = window.APP_I18N?.pt?.[key] || key;
    const azureOverrides=activeConfig?.code==='AZ-104'?{
      pt:{pageDescription:'Plataforma local de estudos para Microsoft Azure Administrator AZ-104',mockEyebrow:'Simulado AZ-104',mockTitle:'50 tarefas administrativas. 100 minutos.',mockText:'Simulado pedagógico com 50 questões e distribuição proporcional às cinco faixas oficiais. A Microsoft informa 100 minutos, mas a quantidade real de itens pode variar.',dashboardTitle:'Administre o Azure. Entenda o efeito de cada configuração.',dashboardText:'Sua trilha prática para identidade, governança, storage, compute, rede, monitoramento e recuperação no AZ-104.',courseMapText:'23 módulos alinhados ao blueprint AZ-104 vigente em 17 de abril de 2026.',foundationToMock:'do fundamento à operação e recuperação',examStyleQuestions:'Questões estilo AZ-104',allocatedReferences:'{count} referências do banco Azure revisadas neste módulo',additionalBank:'{count} questões revisadas do banco Azure neste módulo'},
      en:{mockEyebrow:'AZ-104 mock exam',mockTitle:'50 administration tasks. 100 minutes.',mockText:'A 50-question educational mock distributed across the five official skill areas. Microsoft publishes a 100-minute duration, while the number of live items may vary.',dashboardTitle:'Administer Azure. Understand every configuration effect.',dashboardText:'Your practical path through identity, governance, storage, compute, networking, monitoring, and recovery for AZ-104.',courseMapText:'23 modules aligned with the April 17, 2026 AZ-104 blueprint.',examStyleQuestions:'AZ-104-style questions',allocatedReferences:'{count} reviewed Azure-bank references in this module',additionalBank:'{count} reviewed Azure-bank questions in this module'},
      es:{mockEyebrow:'Simulacro AZ-104',mockTitle:'50 tareas administrativas. 100 minutos.',mockText:'Simulacro educativo de 50 preguntas distribuido entre las cinco áreas oficiales. Microsoft publica una duración de 100 minutos; la cantidad real de elementos puede variar.',dashboardTitle:'Administra Azure. Comprende el efecto de cada configuración.',dashboardText:'Tu ruta práctica de identidad, gobernanza, almacenamiento, proceso, red, supervisión y recuperación para AZ-104.',courseMapText:'23 módulos alineados con el blueprint AZ-104 del 17 de abril de 2026.',examStyleQuestions:'Preguntas estilo AZ-104',allocatedReferences:'{count} referencias revisadas del banco Azure en este módulo',additionalBank:'{count} preguntas revisadas del banco Azure en este módulo'}
    }[state.language]||{}:{};
    const developerOverrides=activeConfig?.id==='aws-dva-c02'?(window.DVA_UI?.[state.language]||{}):{};
    return String(developerOverrides[key] || azureOverrides[key] || dictionary[key] || fallback).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? `{${name}}`);
  }

  function courseForLanguage(language) {
    const translations=window[activeConfig.translationsGlobal]||{};
    const course=translations[language]||translations.pt;
    window.applyReviewedBrainscape?.(course,language,activeConfig.id);
    window.applyExamprepperQuestions?.(course,language,activeConfig.id);
    window.applyQuestionEditorialHolds?.(course);
    window.applyReviewedQuestionRationales?.(course,language,activeConfig.id);
    window.preserveTechnicalTerms?.(course,language);
    window.applyLearningExplanations?.(course,language,activeConfig.id);
    return course;
  }

  function domainName(domain) { return t(domain.nameKey); }
  function levelLabel(level) { return t(level === 'CORE' ? 'levelCore' : level === 'IMPORTANT' ? 'levelImportant' : 'levelRecognition'); }
  function browserLocale() { return state.language === 'en' ? 'en-US' : state.language === 'es' ? 'es-ES' : 'pt-BR'; }

  function applyStaticTranslations() {
    document.documentElement.lang = state.language === 'pt' ? 'pt-BR' : state.language;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t('pageDescription');
    document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-title]').forEach(node => { node.title = t(node.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-label]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.i18nLabel)); });
    languageSelect.value = state.language;
    applySidebarState();
  }

  function renderCurrentView() {
    if (currentView === 'module') renderModule();
    else if (currentView === 'review') renderReview();
    else if (currentView === 'exams') renderExamDashboard();
    else if (currentView === 'flashStudy') renderFlashcardStudy();
    else if (currentView === 'questionBank') renderQuestionBank();
    else if (currentView === 'mock') renderMockExam();
    else if (currentView === 'examReview') renderExamReview(currentReviewId);
    else if (currentView === 'errors') renderErrorNotebook();
    else if (currentView === 'notebooks') renderNotebooks();
    else renderDashboard();
  }

  function loadLanguagePack(language) {
    if (window[activeConfig.translationsGlobal]?.[language]) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script=document.createElement('script');
      script.src=`${activeConfig.packPrefix}${language}.js?v=${activeConfig.id==='aws-dva-c02'?'20261208-dva-c03-theory':'20261105-selection-4'}`;
      script.onload=()=>{window.applyEditorialFixes?.();window.applyMultipleResponseQuestions?.();window.applyAz104DidacticRevision?.();window.applyAz104CourseNarrative?.();window.applyAwsDidacticLayer?.();resolve();};
      script.onerror=()=>reject(new Error(`Unable to load language ${language}`));
      document.head.append(script);
    });
  }

  function syncCourseIdentity(){document.title=`${activeConfig.code} · Cloud Certification Study Platform`;el('brandCode').textContent=activeConfig.code;el('brandProvider').textContent=activeConfig.provider;el('brandLogo').src=activeConfig.logo;el('brandLogo').alt=activeConfig.provider;const azure=activeConfig.code==='AZ-104';document.documentElement.style.setProperty('--accent',activeConfig.color);document.documentElement.style.setProperty('--accent-soft',azure?'#e6f3ff':'#fff2d8');document.documentElement.style.setProperty('--accent-strong',azure?'#005a9e':'#9a5a00');[...languageSelect.options].forEach(option=>option.disabled=!activeConfig.availableLanguages.includes(option.value));languageSelect.title=activeConfig.availableLanguages.length===1?t('coursePortugueseOnly'):'';el('notebookNav').hidden=azure;}

  function renderCourseCatalog(){activeCourseId=null;history.replaceState(null,'',location.pathname);appShell.hidden=true;courseCatalogView.hidden=false;document.title='Cloud Certification Study Platform';courseCatalogView.innerHTML=`<div class="catalog-inner"><div class="catalog-eyebrow">Cloud Certification Study Platform</div><h1>${t('chooseCertification')}</h1><p>${t('chooseCertificationText')}</p><div class="course-card-grid">${Object.values(courseCatalog).map(config=>{const localized=config.localized?.[state.language]||config.localized?.pt||config;return `<button class="course-choice" data-course-choice="${config.id}" style="--provider:${config.color}"><img class="course-logo" src="${escapeHtml(config.logo)}" alt="${escapeHtml(config.provider)}"/><span class="course-provider">${escapeHtml(config.provider)}</span><strong>${escapeHtml(config.code)}</strong><h2>${escapeHtml(localized.title||config.title)}</h2><p>${escapeHtml(localized.subtitle||config.subtitle)}</p><i>${t('openCourse')} →</i></button>`;}).join('')}</div></div>`;courseCatalogView.querySelectorAll('[data-course-choice]').forEach(button=>button.onclick=()=>selectCourse(button.dataset.courseChoice));}

  async function selectCourse(id){id=resolveCourseId(id);if(!courseCatalog[id])return;activeCourseId=id;activeConfig=courseCatalog[id];STORE_KEY=activeConfig.storeKey;EXAM_DURATION_SECONDS=activeConfig.durationSeconds;EXAM_BLUEPRINT=activeConfig.blueprint;history.replaceState(null,'',`#${activeConfig.route||id}`);state=loadState();if(!activeConfig.availableLanguages.includes(state.language))state.language='pt';await loadLanguagePack(state.language);COURSE=courseForLanguage(state.language);courseCatalogView.hidden=true;appShell.hidden=false;currentView='dashboard';currentModuleId=null;syncCourseIdentity();applyStaticTranslations();applyTheme();renderNav();updateTopProgress();updateReviewBadge();renderDashboard();}

  async function changeLanguage(language) {
    if (!['pt','en','es'].includes(language)||!activeConfig.availableLanguages.includes(language)) return;
    languageSelect.disabled=true;
    try { await loadLanguagePack(language); } catch { languageSelect.disabled=false; languageSelect.value=state.language; return; }
    state.language = language;
    COURSE = courseForLanguage(language);
    el('moduleSearch').value = '';
    applyStaticTranslations();
    saveState();
    renderCurrentView();
    languageSelect.disabled=false;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return defaultState();
      return { ...defaultState(), ...parsed, exams: { ...defaultState().exams, ...(parsed.exams || {}) }, notebooks: { ...defaultState().notebooks, ...(parsed.notebooks || {}), pages: { ...(parsed.notebooks?.pages || {}) }, annotations: { ...(parsed.notebooks?.annotations || {}) } } };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    updateTopProgress();
    renderNav(el('moduleSearch').value || '');
    updateReviewBadge();
  }

  function moduleState(id) {
    if (!state.modules[id]) state.modules[id] = { checks: {}, completed: false, reviewStage: -1, nextReview: null, completedAt: null };
    return state.modules[id];
  }

  function moduleById(id) { return COURSE.modules.find(m => m.id === id); }
  function phaseById(id) { return COURSE.phases.find(p => p.id === id); }

  function checkedCount(module) {
    const ms = moduleState(module.id);
    return module.study.filter((_, i) => ms.checks && ms.checks[i]).length;
  }

  function moduleProgress(module) {
    if (moduleState(module.id).completed) return 100;
    if (!module.study.length) return 0;
    return Math.round((checkedCount(module) / module.study.length) * 100);
  }

  function completedCount() { return COURSE.modules.filter(m => moduleState(m.id).completed).length; }
  function overallProgress() { return Math.round((completedCount() / COURSE.modules.length) * 100); }

  function dueReviews(includeFuture = false) {
    const now = new Date();
    now.setHours(23,59,59,999);
    return COURSE.modules
      .map(m => ({ module: m, progress: moduleState(m.id) }))
      .filter(x => x.progress.completed && x.progress.nextReview)
      .filter(x => includeFuture || new Date(x.progress.nextReview) <= now)
      .sort((a,b) => new Date(a.progress.nextReview) - new Date(b.progress.nextReview));
  }

  function dateLabel(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return new Intl.DateTimeFormat(browserLocale(), { day:'2-digit', month:'short', year:'numeric' }).format(d);
  }

  function escapeHtml(value='') {
    return String(value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[ch]));
  }

  function questionContextBlock(question) {
    const caseBlock=question.caseStudy?`<aside class="case-study-context"><span>${t('caseStudy')}</span><h3>${escapeHtml(question.caseStudy.title)}</h3><p>${escapeHtml(question.caseStudy.context)}</p></aside>`:'';
    const exhibitBlock=question.exhibit?`<figure class="question-exhibit"><figcaption>${escapeHtml(question.exhibit.title)}</figcaption><pre><code>${escapeHtml(question.exhibit.content)}</code></pre></figure>`:'';
    const visualBlock=question.visual?`<figure class="question-visual"><img src="${escapeHtml(question.visual.src)}" alt="${escapeHtml(question.visual.alt||'')}" loading="lazy"><figcaption>${escapeHtml(question.visual.caption||'')}</figcaption></figure>`:'';
    return caseBlock+exhibitBlock+visualBlock;
  }

  function renderQuestionStem(question,prefix='',tag='h2') {
    const code=question.codeExcerpt;
    const parts=code&&question.q.includes(code)?question.q.split(code):[question.q];
    const heading=text=>`<${tag} class="question-stem">${escapeHtml(text)}</${tag}>`;
    return heading(prefix+parts[0])+(parts.length>1?`<pre class="question-source-code"><code>${escapeHtml(code)}</code></pre>`+heading(parts.slice(1).join(code)):'');
  }

  function renderOptionText(text) {
    return /^\s*(?:\[[\s\S]*\]|(?:\{|"(?:[^"\\]|\\.)+"\s*:\s*\{)[\s\S]*\})\s*$/.test(text)?`<pre class="question-source-code"><code>${escapeHtml(text)}</code></pre>`:escapeHtml(text);
  }

  function isInteractiveQuestion(question){return Boolean(question.interaction?.rows?.length&&question.interaction?.choices?.length&&question.interaction?.answers?.length);}
  function expectedQuestionSelection(question){return isInteractiveQuestion(question)?question.interaction.answers.map(Number):correctAnswers(question);}
  function normalizedQuestionSelection(question,value){if(!isInteractiveQuestion(question))return normalizedSelection(value).filter(index=>index>=0&&index<question.options.length);return question.interaction.rows.map((_,index)=>{const item=value?.[index];return item!==null&&item!==undefined&&item!==''&&Number.isInteger(Number(item))&&Number(item)>=0&&Number(item)<question.interaction.choices.length?Number(item):null;});}
  function renderQuestionControls(question,key,selected,optionOrder=null){
    const acronyms=window.StudyAcronyms?.render([question.q,...(question.options||[]),...(question.interaction?.rows||[]),...(question.interaction?.choices||[]),question.caseStudy?.context],state.language)||'';
    if(isInteractiveQuestion(question))return `<div class="interactive-answer ${escapeHtml(question.interaction.type||'matrix')}" data-interactive-key="${escapeHtml(key)}"><div class="interactive-head"><strong>${escapeHtml(question.interaction.heading||'Área de resposta')}</strong><span>${escapeHtml(question.interaction.instruction||'Selecione uma resposta para cada linha.')}</span></div>${question.interaction.rows.map((row,index)=>`<label class="interactive-row"><span>${escapeHtml(row)}</span><select data-interactive-row="${index}" aria-label="${escapeHtml(row)}"><option value="">Selecione...</option>${question.interaction.choices.map((choice,choiceIndex)=>`<option value="${choiceIndex}" ${selected[index]===choiceIndex?'selected':''}>${escapeHtml(choice)}</option>`).join('')}</select></label>`).join('')}</div>`+acronyms;
    const multiple=correctAnswers(question).length>1;const order=optionOrder||question.options.map((_,index)=>index);
    return order.map((originalIndex,displayIndex)=>`<label class="option"><input type="${multiple?'checkbox':'radio'}" name="${escapeHtml(key)}" value="${originalIndex}" ${selected.includes(originalIndex)?'checked':''}><span>${String.fromCharCode(65+displayIndex)}. ${renderOptionText(question.options[originalIndex])}</span></label>`).join('')+acronyms;
  }
  function collectInteractiveSelection(container){return [...container.querySelectorAll('[data-interactive-row]')].map(select=>select.value===''?null:Number(select.value));}

  function renderLessonDetails(lesson, checkKey) {
    const narrative = lesson.didacticIntroduction?.length ? `<section class="lesson-narrative"><h3>${t('lessonNarrative')}</h3>${lesson.didacticIntroduction.map(text=>`<p>${escapeHtml(text)}</p>`).join('')}</section>` : '';
    const glossary = lesson.glossary?.length ? `<aside class="lesson-glossary"><strong>${t('lessonGlossary')}</strong><dl>${lesson.glossary.map(item=>`<div><dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.definition)}</dd></div>`).join('')}</dl></aside>` : '';
    const didacticMap = lesson.didacticMap?.length ? `<section class="lesson-key-points"><h3>${t('lessonKeyPoints')}</h3><div class="didactic-map">${lesson.didacticMap.map((item,index)=>`<div class="didactic-step"><span>${index+1}</span><div><strong>${escapeHtml(item.label)}</strong><p>${escapeHtml(item.text)}</p></div></div>`).join('')}</div></section>` : '';
    const paragraphs = (lesson.didacticMap ? (lesson.paragraphs || []).slice(1) : (lesson.paragraphs || [])).map(text => `<p>${escapeHtml(text)}</p>`).join('');
    const visibleSections = lesson.didacticMap ? (lesson.sections || []).filter(section => !/limit|limite|boundary/i.test(section.title || '')) : (lesson.sections || []);
    const sections = visibleSections.map(section => `
      <section class="lesson-section">
        <h3>${escapeHtml(section.title)}</h3>
        ${(section.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
        ${section.bullets?.length ? `<ul>${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
        ${section.commands?.length ? `<div class="lesson-commands">${section.commands.map(item => `<div class="lesson-command"><strong>${escapeHtml(item.label)}</strong><pre><code>${escapeHtml(item.code)}</code></pre></div>`).join('')}</div>` : ''}
      </section>`).join('');
    const example = lesson.example ? `
      <div class="lesson-example">
        <span class="lesson-label">${t('solvedScenario')}</span>
        <h3>${escapeHtml(lesson.example.title)}</h3>
        ${lesson.didacticMap?'':`<p><strong>${t('context')}:</strong> ${escapeHtml(lesson.example.context)}</p>`}
        <p><strong>${t('analysis')}:</strong> ${escapeHtml(lesson.example.analysis)}</p>
        ${lesson.didacticMap?'':`<p><strong>${t('decision')}:</strong> ${escapeHtml(lesson.example.decision)}</p>`}
      </div>` : '';
    const comparisons = lesson.comparisons?.length ? `
      <div class="lesson-comparisons">
        <span class="lesson-label">${t('decidingComparisons')}</span>
        ${lesson.comparisons.map(item => `<div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.text)}</p></div>`).join('')}
      </div>` : '';
    const tips = lesson.examTips?.length ? `
      <div class="lesson-exam-focus">
        <strong>${t('examTraps')}</strong>
        <ul>${lesson.examTips.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>` : activeConfig.id==='aws-dva-c02'?'':`
      <div class="lesson-exam-focus">
        <strong>${t('takeToExam')}</strong>
        <p>${t('takeToExamText', { title: `<em>${escapeHtml(lesson.title)}</em>` })}</p>
      </div>`;
    const check = lesson.check && checkKey !== undefined ? `
      <div class="lesson-check" data-lesson-check="${escapeHtml(String(checkKey))}">
        <span class="lesson-label">${t('practiceCheck')}</span>
        <h3>${escapeHtml(lesson.check.q)}</h3>
        <div class="exam-options">${renderQuestionControls(lesson.check, `lesson-check-${checkKey}`, [])}</div>
        <button class="btn btn-light" data-check-lesson="${escapeHtml(String(checkKey))}">${t('checkAnswer')}</button>
        <div class="explanation" id="lesson-exp-${escapeHtml(String(checkKey))}"></div>
      </div>` : '';
    const source=lesson.source?.startsWith('https://docs.aws.amazon.com/')?`<p class="official-references"><a href="${escapeHtml(lesson.source)}" target="_blank" rel="noopener noreferrer">${t('officialReferences')}</a></p>`:'';
    return `${narrative}${glossary}${didacticMap}<div class="lesson-deep-detail">${lesson.didacticMap?'':`<p>${escapeHtml(lesson.text)}</p>`}${paragraphs}${sections}${example}${comparisons}${check}${tips}${source}</div>`;
  }

  function checkLessonAnswer(m, key) {
    const lesson = (m.study || []).find((_, index) => String(index) === String(key));
    const q = lesson && lesson.check;
    const exp = el(`lesson-exp-${key}`);
    if (!q || !exp) return;
    const value = [...document.querySelectorAll(`input[name="lesson-check-${key}"]:checked`)].map(input => Number(input.value));
    if (!value.length) { exp.className = 'explanation show wrong'; exp.innerHTML = `<strong>${t('chooseOption')}</strong>`; return; }
    const ok = answerIsCorrect(q, value); const answers = expectedQuestionSelection(q);
    exp.className = `explanation show ${ok ? 'correct' : 'wrong'}`;
    const rationaleBlock = Array.isArray(q.rationales) ? `<div class="option-rationales">${q.rationales.map((rationale, index) => `<div class="option-rationale ${answers.includes(index) ? 'is-answer' : ''}"><b>${String.fromCharCode(65 + index)}.</b><span>${escapeHtml(rationale)}</span></div>`).join('')}</div>` : '';
    const answerLabel = answers.map(index => String.fromCharCode(65 + index)).join(', ');
    exp.innerHTML = `<strong>${ok ? `✓ ${t('correct')}` : `✗ ${t('incorrect')}`} — ${t('answer')} ${escapeHtml(answerLabel)}</strong>`+(window.QuestionExplanation&&!isInteractiveQuestion(q)?window.QuestionExplanation.render(q,questionOrder(q),state.language):`<p>${escapeHtml(q.explanation)}</p>${rationaleBlock}`);
  }

  function updateTopProgress() {
    const p = overallProgress();
    overallProgressText.textContent = `${p}%`;
    overallProgressBar.style.width = `${p}%`;
    el('overallProgressTrack')?.setAttribute('aria-valuenow', String(p));
  }

  function updateReviewBadge() { reviewBadge.textContent = dueReviews().length; }

  function renderNav(filter='') {
    const term = filter.trim().toLowerCase();
    const groups=activeConfig.sequentialStudy?[{id:null,title:t('studySequence')}]:COURSE.phases;
    courseNav.innerHTML = groups.map(phase => {
      const mods = COURSE.modules.filter(m => (phase.id===null||m.phase === phase.id) && (!term || `${m.id} ${m.title} ${m.tags.join(' ')}`.toLowerCase().includes(term)));
      if (!mods.length) return '';
      return `<div class="phase">
        <div class="phase-title">${phase.id===null?escapeHtml(phase.title):`${t('phase')} ${phase.id} · ${escapeHtml(phase.title)}`}</div>
        ${mods.map(m => {
          const ms = moduleState(m.id);
          const status = ms.completed ? 'done' : moduleProgress(m) > 0 ? 'started' : '';
          return `<button class="module-link ${currentModuleId===m.id?'active':''}" data-module="${m.id}" ${currentModuleId===m.id?'aria-current="page"':''}>
            <span class="num">${m.id}</span>
            <span>${escapeHtml(m.title)}</span>
            <i class="status-dot ${status}"></i>
          </button>`;
        }).join('')}
      </div>`;
    }).join('');
    courseNav.querySelectorAll('[data-module]').forEach(btn => btn.addEventListener('click', () => openModule(btn.dataset.module)));
  }

  function disposeDecisionDrags() {
    appView.querySelectorAll('#decisionExercises,#decisionAtlas').forEach(container=>window.DecisionAtlas?.unmount?.(container));
  }

  function setActiveMainNav(view) {
    disposeDecisionDrags();
    appView.onkeydown=null;
    appView.classList.toggle('question-workspace',['questionBank','mock','examReview'].includes(currentView));
    if (view !== 'notebooks' && activeNotebookReader) {
      activeNotebookReader.destroy();
      activeNotebookReader = null;
    }
    appView.classList.toggle('notebook-mode', view === 'notebooks');
    document.body.classList.toggle('notebook-active', view === 'notebooks');
    document.querySelectorAll('.nav-button').forEach(btn => {const active=btn.dataset.view===view;btn.classList.toggle('active',active);btn.setAttribute('aria-current',active?'page':'false');});
  }

  function renderDashboard() {
    currentView = 'dashboard'; currentModuleId = null; setActiveMainNav('dashboard');
    breadcrumb.textContent = t('dashboardBreadcrumb');
    const completed = completedCount();
    const due = dueReviews().length;
    const started = COURSE.modules.filter(m => !moduleState(m.id).completed && moduleProgress(m) > 0).length;
    const next = getContinueModule();
    const phaseCards = COURSE.phases.map(phase => {
      const mods = COURSE.modules.filter(m => m.phase === phase.id);
      const done = mods.filter(m => moduleState(m.id).completed).length;
      const pct = mods.length ? Math.round(done/mods.length*100) : 0;
      return `<div class="card phase-card">
        <div class="phase-meta"><span>${t('phase').toUpperCase()} ${phase.id}</span><span>${done}/${mods.length}</span></div>
        <h3>${escapeHtml(phase.title)}</h3>
        <p>${escapeHtml(phase.description)}</p>
        <div class="progress-track"><i style="width:${pct}%"></i></div>
        ${activeConfig.sequentialStudy?'':`<div class="dashboard-module-list" aria-label="${escapeHtml(t('phaseModules', { title: phase.title }))}">
          ${mods.map(module => `<button class="dashboard-module-link" data-dashboard-module="${module.id}">
            <span>${module.id}</span>
            <strong>${escapeHtml(module.title)}</strong>
            <i aria-hidden="true">→</i>
          </button>`).join('')}
        </div>`}
      </div>`;
    }).join('');

    appView.innerHTML = `
      <div class="hero">
        <div class="eyebrow">${escapeHtml(activeConfig.title)}</div>
        <h1>${t('dashboardTitle')}</h1>
        <p>${t('dashboardText')}</p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="continueBtn">${next ? t('continueModule', { id: next.id }) : t('courseCompleted')}</button>
          <button class="btn btn-secondary" id="reviewBtn">${t('pendingReviews', { count: due })}</button>
        </div>
      </div>

      <div class="section-title"><div><h2>${t('yourProgress')}</h2><p>${t('trailOverview')}</p></div></div>
      <div class="grid grid-4">
        <div class="card stat-card"><span>${t('completedModules')}</span><strong>${completed}/${COURSE.modules.length}</strong><small>${t('coursePercent', { percent: overallProgress() })}</small></div>
        <div class="card stat-card"><span>${t('inProgress')}</span><strong>${started}</strong><small>${t('partiallyStudied')}</small></div>
        <div class="card stat-card"><span>${t('dueReviews')}</span><strong>${due}</strong><small>${t('automaticReview')}</small></div>
        <div class="card stat-card"><span>${t('phases')}</span><strong>${COURSE.phases.length}</strong><small>${t('foundationToMock')}</small></div>
      </div>

      ${next ? `<div class="section-title"><div><h2>${t('continueStudying')}</h2><p>${t('nextTrailPoint')}</p></div></div>
      <div class="card continue-card">
        <div class="continue-main">
          <div class="module-number">${next.id}</div>
          <div><h3>${escapeHtml(next.title)}</h3><p>${escapeHtml(next.summary)}</p></div>
        </div>
        <button class="btn btn-primary" data-open-next="${next.id}">${t('openModule')}</button>
      </div>` : ''}

      <div class="section-title"><div><h2>${t('courseMap')}</h2><p>${t('courseMapText')}</p></div></div>
      ${activeConfig.sequentialStudy?`<div class="card study-sequence-grid" aria-label="${escapeHtml(t('studySequence'))}">${COURSE.modules.map(module=>`<button class="dashboard-module-link" data-dashboard-module="${module.id}"><span>${module.id}</span><strong>${escapeHtml(module.title)}</strong><i aria-hidden="true">→</i></button>`).join('')}</div><div class="section-title"><h2>${t('courseDomains')}</h2></div>`:''}
      <div class="grid grid-3">${phaseCards}</div>
    `;

    const c = el('continueBtn'); if (c && next) c.onclick = () => openModule(next.id);
    const r = el('reviewBtn'); if (r) r.onclick = renderReview;
    const on = document.querySelector('[data-open-next]'); if (on) on.onclick = () => openModule(on.dataset.openNext);
    document.querySelectorAll('[data-dashboard-module]').forEach(button => {
      button.onclick = () => openModule(button.dataset.dashboardModule);
    });
  }

  function getContinueModule() {
    if (state.lastModule) {
      const last = moduleById(state.lastModule);
      if (last && !moduleState(last.id).completed) return last;
    }
    return COURSE.modules.find(m => !moduleState(m.id).completed) || null;
  }

  function renderFlashcardStudy() {
    currentView='flashStudy';currentModuleId=null;setActiveMainNav('flashStudy');breadcrumb.textContent=t('flashcards');
    state.flashcardStudy=state.flashcardStudy||{cards:{}};
    const serviceCards=window.applyServiceRecallSummaries([...(window.REVIEWED_SERVICE_CARDS||[]),...(window.SAA_SERVICE_CARDS||[]),...(window.SERVICE_FEATURE_CARDS||[]),...(window.SERVICE_VARIANT_CARDS||[])]);
    window.FlashcardStudy.mount({root:appView,course:COURSE,courseId:activeCourseId,language:state.language,state:state.flashcardStudy,save:saveState,onQuestions:renderExamDashboard,serviceCards});
  }

  let bankFilters={domain:'all',module:'all',status:'all',search:'',page:0};
  function renderQuestionBank() {
    currentView='questionBank';currentModuleId=null;setActiveMainNav('exams');breadcrumb.textContent=t('fullQuestionBank');
    const all=COURSE.modules.flatMap(module=>module.quiz.map((question,index)=>({ref:`${module.id}:${index}`,module,index,question,domain:questionDomain(module,question)}))).filter(item=>isEligibleBankQuestion(item.question));
    const statusOf=item=>{const saved=state.quiz[item.module.id]?.[item.index];return saved?questionResult(item.question,saved.answer):'unanswered';};
    const list=all.filter(item=>(bankFilters.domain==='all'||item.domain===bankFilters.domain)&&(bankFilters.module==='all'||item.module.id===bankFilters.module)&&(bankFilters.status==='all'||(bankFilters.status==='answered'?statusOf(item)!=='unanswered':statusOf(item)===bankFilters.status))&&(item.question.q+' '+item.question.options.join(' ')).toLocaleLowerCase().includes(bankFilters.search.toLocaleLowerCase()));
    const pages=Math.max(1,Math.ceil(list.length/10));bankFilters.page=Math.min(bankFilters.page,pages-1);
    const visible=list.slice(bankFilters.page*10,(bankFilters.page+1)*10);
    appView.innerHTML=`<section class="hero"><div class="eyebrow">${t('mocks')}</div><h1>${t('fullQuestionBank')}</h1><p>${t('fullQuestionBankText')}</p><button class="btn btn-light" id="bankBack">← ${t('backToMocks')}</button></section><div class="flash-library-filters"><label>${t('searchQuestions')}<input type="search" id="bankSearch" value="${escapeHtml(bankFilters.search)}"></label><label>${t('examTopic')}<select id="bankDomain"><option value="all">${t('filterAll')}</option>${EXAM_BLUEPRINT.map(domain=>`<option value="${domain.id}" ${bankFilters.domain===domain.id?'selected':''}>${escapeHtml(domainName(domain))}</option>`).join('')}</select></label><label>${t('module')}<select id="bankModule"><option value="all">${t('filterAll')}</option>${COURSE.modules.map(module=>`<option value="${module.id}" ${bankFilters.module===module.id?'selected':''}>${module.id} · ${escapeHtml(module.title)}</option>`).join('')}</select></label><label>${t('filterQuestions')}<select id="bankStatus">${['all','answered','correct','incorrect','unanswered'].map(status=>`<option value="${status}" ${bankFilters.status===status?'selected':''}>${t(status==='all'?'filterAll':status==='answered'?'answeredQuestions':status)}</option>`).join('')}</select></label></div><p>${t('bankQuestionRange',{start:list.length?bankFilters.page*10+1:0,end:Math.min((bankFilters.page+1)*10,list.length),filtered:list.length,total:all.length})}</p><div id="bankQuestions">${visible.map((item,displayIndex)=>{const saved=state.quiz[item.module.id]?.[item.index];const key='bank-'+item.module.id+'-'+item.index;return `<article class="card quiz-question bank-question-card" data-bank-ref="${item.ref}"><div class="quiz-meta"><span>${t('question')} ${bankFilters.page*10+displayIndex+1}</span><span>${t(item.question.providedBank?'providedBank':'reviewedScenario')}</span><span>${t('module')} ${item.module.id}</span><span>${escapeHtml(domainName(EXAM_BLUEPRINT.find(domain=>domain.id===item.domain)))}</span><span>${t(statusOf(item))}</span></div>${questionContextBlock(item.question)}${renderQuestionStem(item.question)}${renderQuestionControls(item.question,key,normalizedQuestionSelection(item.question,saved?.answer))}<div class="bank-question-actions"><button class="btn btn-primary" data-bank-check="${item.ref}">${t('checkAnswer')}</button></div><div class="bank-feedback" data-bank-feedback="${item.ref}" aria-live="polite"></div></article>`;}).join('')||empty(t('noMatchingAnswers'))}</div><div class="pagination"><button class="btn btn-light" id="bankPrev" ${bankFilters.page===0?'disabled':''}>← ${t('previous')}</button><span>${t('pageOf',{current:bankFilters.page+1,total:pages})}</span><button class="btn btn-light" id="bankNext" ${bankFilters.page>=pages-1?'disabled':''}>${t('next')} →</button></div>`;
    el('bankBack').onclick=renderExamDashboard;
    for(const [id,key] of [['bankDomain','domain'],['bankModule','module'],['bankStatus','status']])el(id).onchange=event=>{bankFilters[key]=event.target.value;bankFilters.page=0;renderQuestionBank();};
    el('bankSearch').oninput=event=>{bankFilters.search=event.target.value;bankFilters.page=0;const position=event.target.selectionStart;renderQuestionBank();el('bankSearch').focus();el('bankSearch').setSelectionRange(position,position);};
    el('bankPrev').onclick=()=>{bankFilters.page--;renderQuestionBank();};el('bankNext').onclick=()=>{bankFilters.page++;renderQuestionBank();};
    document.querySelectorAll('[data-bank-check]').forEach(button=>button.onclick=()=>{
      const item=visible.find(item=>item.ref===button.dataset.bankCheck);const card=button.closest('[data-bank-ref]');const key='bank-'+item.module.id+'-'+item.index;
      const selection=isInteractiveQuestion(item.question)?collectInteractiveSelection(card):[...card.querySelectorAll('input:checked')].map(input=>Number(input.value));
      const feedback=card.querySelector('[data-bank-feedback]');
      if(!questionHasAnswer(item.question,selection)){feedback.innerHTML=`<p role="status">${t('chooseOption')}</p>`;return;}
      const correct=answerIsCorrect(item.question,selection);state.quiz[item.module.id]=state.quiz[item.module.id]||{};state.quiz[item.module.id][item.index]={answer:selection,correct,at:new Date().toISOString()};saveState();
      card.querySelector('.quiz-meta span:last-child').textContent=t(correct?'correct':'incorrect');
      feedback.innerHTML=`<h3>${t(correct?'correct':'incorrect')}</h3>${renderAnswerReview(item.question,selection,questionOrder(item.question))}`;
    });
  }

  function questionDomain(module, question) {
    if (question.domain && EXAM_BLUEPRINT.some(domain => domain.id === question.domain)) return question.domain;
    if (module.domain && EXAM_BLUEPRINT.some(domain => domain.id === module.domain)) return module.domain;
    if(activeCourseId==='azure-az-104')return module.domain||'compute';
    if (DOMAIN_MODULES.secure.has(module.id)) return 'secure';
    if (DOMAIN_MODULES.resilient.has(module.id)) return 'resilient';
    if (DOMAIN_MODULES.cost.has(module.id)) return 'cost';
    return 'performance';
  }

  function correctAnswers(question) {
    const answers=Array.isArray(question.answers)?question.answers:[question.answer];
    return [...new Set(answers.filter(Number.isInteger))].sort((a,b)=>a-b);
  }

  function normalizedSelection(value) {
    const values=Array.isArray(value)?value:value===undefined||value===null?[]:[value];
    return [...new Set(values.filter(value=>value!==null&&value!==undefined&&value!=='').map(Number).filter(Number.isInteger))].sort((a,b)=>a-b);
  }

  function answerIsCorrect(question, selection) {
    const expected=expectedQuestionSelection(question);const actual=normalizedQuestionSelection(question,selection);
    if(isInteractiveQuestion(question))return expected.length===actual.length&&expected.every((value,index)=>value===actual[index]);
    return expected.length===actual.length&&expected.every((value,index)=>value===actual[index]);
  }

  function questionOptionRationale(question, originalIndex) {
    const provided=String(question.rationales?.[originalIndex]||'').trim();
    const generic=/não (?:é a melhor resposta|atende a todos os requisitos)|satisfaz os requisitos decisivos|not (?:the best answer|meet all requirements)|satisfies the decisive requirements|no (?:es la mejor respuesta|cumple todos los requisitos)|satisface los requisitos decisivos/i;
    if(provided&&!generic.test(provided))return provided;
    const explanation=String(question.explanation||'').trim();
    const option=String(question.options?.[originalIndex]||'').trim();
    if(explanation&&option){
      const lower=explanation.toLocaleLowerCase();
      const positions=(question.options||[]).map((value,index)=>{const normalized=String(value).trim().toLocaleLowerCase();let position=lower.indexOf(normalized);let matchedLength=normalized.length;if(position<0&&normalized.length>60){matchedLength=60;position=lower.indexOf(normalized.slice(0,matchedLength));}return{index,position,matchedLength};}).filter(item=>item.position>=0).sort((a,b)=>a.position-b.position);
      const current=positions.find(item=>item.index===originalIndex);
      if(current){
        const next=positions.find(item=>item.position>current.position);
        const naturalEnd=next?.position??explanation.length;const delimiter=explanation.indexOf(' - ',current.position+current.matchedLength);const start=delimiter>=0&&delimiter<naturalEnd&&delimiter<current.position+option.length+160?delimiter+3:current.position+current.matchedLength;
        let specific=explanation.slice(start,naturalEnd).replace(/^[\s:;,.\-–—]+/,'').trim();
        if(specific.length>=30){if(specific.length>900)specific=`${specific.slice(0,897).trim()}…`;return `${correctAnswers(question).includes(originalIndex)?t('correct'):t('incorrect')}. ${specific}`;}
      }
    }
    if(explanation)return `${correctAnswers(question).includes(originalIndex)?t('correct'):t('incorrect')}. ${explanation}`;
    if(provided)return provided;
    return t(correctAnswers(question).includes(originalIndex)?'correct':'incorrect');
  }

  function optionOrder(question) { return shuffle(question.options.map((_,index)=>index)); }

  function questionOrder(question, saved) {
    const fallback=question.options.map((_,index)=>index);
    return Array.isArray(saved)&&saved.length===fallback.length&&new Set(saved).size===fallback.length&&saved.every(index=>Number.isInteger(index)&&index>=0&&index<fallback.length)?saved:fallback;
  }

  function questionHasAnswer(question, selection) {
    const values=normalizedQuestionSelection(question,selection);
    return isInteractiveQuestion(question)?values.every(Number.isInteger):values.length>0;
  }

  function questionResult(question, selection) {
    return !questionHasAnswer(question,selection)?'unanswered':answerIsCorrect(question,selection)?'correct':'incorrect';
  }

  function reviewStatus(entry) {
    const item=resolveExamQuestion(entry.ref);
    return item&&!questionHasAnswer(item.question,entry.selected)?'unanswered':entry.correctResult?'correct':'incorrect';
  }

  function examPaletteStatus(active,index) {
    const item=resolveExamQuestion(active.refs[index]);
    if(!item||!questionHasAnswer(item.question,active.answers[index]))return 'unanswered';
    return active.mode==='practice'&&active.checked?.[index]?questionResult(item.question,active.answers[index]):'answered';
  }

  function sanitizeActiveExam(active) {
    const kept=active.refs.map((ref,index)=>({ref,index})).filter(({ref})=>{const item=resolveExamQuestion(ref);return item&&isEligibleBankQuestion(item.question);});
    if(kept.length===active.refs.length)return false;
    const current=active.current||0;const retained=new Set(kept.map(item=>item.index));
    active.withdrawnQuestions=[...(active.withdrawnQuestions||[]),...active.refs.flatMap((ref,index)=>retained.has(index)?[]:[{ref,answer:active.answers?.[index],optionOrder:active.optionOrders?.[index]}])];
    for(const key of ['answers','optionOrders','checked'])active[key]=Object.fromEntries(kept.flatMap(({index},position)=>Object.hasOwn(active[key]||{},index)?[[position,active[key][index]]]:[]));
    active.refs=kept.map(item=>item.ref);active.current=Math.min(kept.filter(item=>item.index<current).length,Math.max(0,kept.length-1));
    return true;
  }

  function isDumpLevelQuestion(question) {
    // "Dump-level" = written/reviewed against a real source (student-provided bank, official
    // blueprint objective, case study, exhibit/ordering/problem-solution format, or interactive
    // item) rather than mechanically generated by the per-topic template (buildQuiz). These
    // marker fields are never translated, so the check is identical across pt/en/es.
    return Boolean(question.providedBank || question.officialObjectiveId || question.format || question.interaction || question.caseStudy);
  }

  function isEligibleBankQuestion(question) {
    if(question.semanticDuplicate||question.editorialHold||!question.options||question.options.length<4)return false;
    const answers=correctAnswers(question);
    if(!answers.length||answers.some(index=>index<0||index>=question.options.length))return false;
    // Provenance, not prompt length, controls admission. Lesson-generated checks stay in their modules.
    if(question.providedBank===true)return true;
    if(activeConfig.id==='aws-dva-c02')return question.courseAuthored===true&&question.examLevel===true;
    if(activeConfig.code==='AZ-104')return isDumpLevelQuestion(question);
    const reviewedIntegration=(window.REVIEWED_BRAINSCAPE_QUESTIONS||[]).some(entry=>entry.id===question.integrationId);
    return question.examLevel===true&&(reviewedIntegration||/^MR-\d+$/.test(question.sourceQuestion||'')||question.source==='Questão autoral calibrada pelo formato do banco fornecido');
  }

  function examQuestionPool() {
    return COURSE.modules.flatMap(module => module.quiz.map((question, index) => ({
      ref: `${module.id}:${index}`, moduleId: module.id, moduleTitle: module.title,
      domain: questionDomain(module, question), question
    }))).filter(item => {
      const answers=correctAnswers(item.question);
      const calibratedForMock=activeConfig.code==='AZ-104'?isDumpLevelQuestion(item.question):item.question.examLevel===true;
      return item.question.coverage && item.question.options?.length >= 4 && answers.length && answers.every(index=>index<item.question.options.length) && isEligibleBankQuestion(item.question) && calibratedForMock;
    });
  }

  function shuffle(items) {
    const copy=[...items];
    for(let index=copy.length-1;index>0;index-=1){const swap=Math.floor(Math.random()*(index+1));[copy[index],copy[swap]]=[copy[swap],copy[index]];}
    return copy;
  }

  function resolveExamQuestion(ref) {
    const [moduleId,indexText]=ref.split(':'); const module=moduleById(moduleId); const question=module?.quiz?.[Number(indexText)];
    return module&&question?{ref,moduleId,moduleTitle:module.title,domain:questionDomain(module,question),question}:null;
  }

  function selectAzureExamRefs(pool) {
    const selectedByDomain=new Map(EXAM_BLUEPRINT.map(domain=>[domain.id,[]]));
    const limits=new Map(EXAM_BLUEPRINT.map(domain=>[domain.id,domain.count]));
    const used=new Set();
    const add=item=>{const selected=selectedByDomain.get(item.domain);if(!selected||used.has(item.ref)||selected.length>=limits.get(item.domain))return false;selected.push(item);used.add(item.ref);return true;};
    const take=(domain,predicate,count)=>{for(const item of shuffle(pool.filter(candidate=>candidate.domain===domain&&predicate(candidate)&&!used.has(candidate.ref)))){if(count<=0)break;if(add(item))count-=1;}};

    const caseGroups=[...pool.filter(item=>item.question.caseStudy?.id).reduce((groups,item)=>{const id=item.question.caseStudy.id;if(!groups.has(id))groups.set(id,[]);groups.get(id).push(item);return groups;},new Map()).values()].filter(group=>group.length>=3);
    const selectedCase=shuffle(caseGroups)[0]||[];
    selectedCase.forEach(add);

    for(const domain of EXAM_BLUEPRINT)take(domain.id,item=>correctAnswers(item.question).length>1,2);
    const problem=shuffle(pool.filter(item=>item.question.format==='problem-solution'&&!used.has(item.ref)&&limits.get(item.domain)-selectedByDomain.get(item.domain).length>=4))[0];
    if(problem)add(problem);
    for(const domain of EXAM_BLUEPRINT){
      take(domain.id,item=>isInteractiveQuestion(item.question),1);
      take(domain.id,item=>item.question.format==='exhibit',1);
      take(domain.id,item=>item.question.format==='ordering',1);
      take(domain.id,item=>Boolean(item.question.officialObjectiveId),2);
      take(domain.id,item=>!item.question.caseStudy,limits.get(domain.id)-selectedByDomain.get(domain.id).length);
      if(selectedByDomain.get(domain.id).length<limits.get(domain.id))throw new Error(t('insufficientBank',{domain:domainName(domain)}));
    }

    const selected=[...selectedByDomain.values()].flat();
    const caseIds=new Set(selectedCase.map(item=>item.ref));
    const blocks=selected.filter(item=>!caseIds.has(item.ref)).map(item=>[item]);
    if(selectedCase.length)blocks.push(selectedCase);
    return shuffle(blocks).flat().map(item=>item.ref);
  }

  function mockMode(active) { return active?.mode === 'practice' ? 'practice' : 'exam'; }

  function startMockExam(mode='exam') {
    mode=mode==='practice'?'practice':'exam';
    if(state.exams.active&&!confirm(t('discardActiveMock')))return;
    const pool=examQuestionPool();
    const refs=activeConfig.code==='AZ-104'?selectAzureExamRefs(pool):EXAM_BLUEPRINT.flatMap(domain=>{
      const candidates=pool.filter(item=>item.domain===domain.id);
      if(candidates.length<domain.count)throw new Error(t('insufficientBank', { domain: domainName(domain) }));
      const multiple=shuffle(candidates.filter(item=>correctAnswers(item.question).length>1)).slice(0,2);
      const used=new Set(multiple.map(item=>item.ref));
      const single=shuffle(candidates.filter(item=>correctAnswers(item.question).length===1&&!used.has(item.ref))).slice(0,domain.count-multiple.length);
      return [...multiple,...single].map(item=>item.ref);
    });
    const orderedRefs=activeConfig.code==='AZ-104'?refs:shuffle(refs);const optionOrders={};
    orderedRefs.forEach((ref,index)=>{const item=resolveExamQuestion(ref);optionOrders[index]=item?optionOrder(item.question):[];});
    state.exams.active={id:`mock-${Date.now()}`,startedAt:new Date().toISOString(),language:state.language,mode:mode==='practice'?'practice':'exam',refs:orderedRefs,optionOrders,answers:{},checked:{},explanations:{},current:0};
    saveState();renderMockExam();
  }

  function examHistoryStats(history=(state.exams.history||[]).filter(item=>mockMode(item)==='exam')) {
    if(!history.length)return{attempts:0,average:0,best:0,latest:0};
    const scores=history.map(item=>item.score);return{attempts:history.length,average:Math.round(scores.reduce((sum,score)=>sum+score,0)/scores.length),best:Math.max(...scores),latest:scores[0]};
  }

  function renderExamDashboard() {
    currentView='exams';currentModuleId=null;setActiveMainNav('exams');breadcrumb.textContent=t('mocksBreadcrumb');
    const history=state.exams.history||[];const scoredHistory=history.filter(attempt=>mockMode(attempt)==='exam');const stats=examHistoryStats(scoredHistory);
    const domainProgress=EXAM_BLUEPRINT.map(domain=>{
      const samples=scoredHistory.map(attempt=>attempt.domains?.[domain.id]).filter(Boolean);
      const total=samples.reduce((sum,sample)=>sum+sample.total,0);const accuracy=total?Math.round(samples.reduce((sum,sample)=>sum+sample.correct,0)/total*100):0;
      return `<div class="exam-domain-row"><div><strong>${escapeHtml(domainName(domain))}</strong><span>${t('scoredContent', { weight: domain.weightLabel||`${domain.weight}%`, count: domain.count })}</span></div><div class="exam-domain-score"><b>${accuracy}%</b><div class="progress-track"><i style="width:${accuracy}%"></i></div></div></div>`;
    }).join('');
    const historyRows=history.length?history.map((attempt,index)=>`<div class="exam-history-row"><div><strong>${t('mockLabel', { number: history.length-index })} <span class="history-mode">${t(mockMode(attempt)==='practice'?'practiceMode':'examMode')}</span></strong><span>${dateLabel(attempt.finishedAt)} · ${t('historyLineDynamic', { minutes: Math.round(attempt.durationSeconds/60), answered: attempt.answered, total:activeConfig.questionCount })}</span></div><div class="exam-history-actions"><div class="exam-history-score ${attempt.score>=72?'passed':''}"><strong>${attempt.score}%</strong><span>${attempt.correct}/${activeConfig.questionCount}</span></div>${attempt.review?`<button class="btn btn-light" data-review-attempt="${escapeHtml(attempt.id)}">${t('reviewAnswers')}</button>`:''}</div></div>`).join(''):empty(t('noMockHistory'));
    const activeMode=mockMode(state.exams.active);
    appView.innerHTML=`<div class="hero"><div class="eyebrow">${t('mockEyebrow')}</div><h1>${t('mockTitle')}</h1><p>${t('mockText')}</p>${state.exams.active?`<div class="active-mock-note"><strong>${t(activeMode==='practice'?'practiceMode':'examMode')}</strong><span>${t('activeMockSaved')}</span></div>`:''}<div class="mock-mode-grid"><article class="mock-mode-card"><span>${t('examMode')}</span><h3>${t('examModeTitle')}</h3><p>${t('examModeText')}</p><button class="btn btn-primary" id="startExamMock">${state.exams.active?t('discardAndStartExam'):t('startExamMode')}</button></article><article class="mock-mode-card practice"><span>${t('practiceMode')}</span><h3>${t('practiceModeTitle')}</h3><p>${t('practiceModeText')}</p><button class="btn btn-secondary" id="startPracticeMock">${state.exams.active?t('discardAndStartPractice'):t('startPracticeMode')}</button></article></div><div class="hero-actions"><button class="btn btn-light" id="openQuestionBank">${t('fullQuestionBank')}</button>${state.exams.active?`<button class="btn btn-primary" id="resumeMock">${t('resumeMode',{mode:t(activeMode==='practice'?'practiceMode':'examMode')})}</button>`:''}</div></div><div class="section-title"><div><h2>${t('evolution')}</h2><p>${t('examStatsOnly')}</p></div></div><div class="grid grid-4"><div class="card stat-card"><span>${t('attempts')}</span><strong>${stats.attempts}</strong><small>${t('completedMocks')}</small></div><div class="card stat-card"><span>${t('average')}</span><strong>${stats.average}%</strong><small>${t('historicalHits')}</small></div><div class="card stat-card"><span>${t('bestResult')}</span><strong>${stats.best}%</strong><small>${t('highestScore')}</small></div><div class="card stat-card"><span>${t('latestResult')}</span><strong>${stats.latest}%</strong><small>${stats.latest>=72?t('above'):t('below')} ${t('reference')}</small></div></div><div class="section-title"><div><h2>${t('domainPerformanceTitle')}</h2><p>${t('domainAggregate')}</p></div></div><div class="card exam-domain-list">${domainProgress}</div><div class="section-title"><div><h2>${t('mockHistory')}</h2><p>${t('newestFirst')}</p></div></div><div class="card exam-history">${historyRows}</div>`;
    el('startExamMock').onclick=()=>startMockExam('exam');el('startPracticeMock').onclick=()=>startMockExam('practice');if(el('resumeMock'))el('resumeMock').onclick=renderMockExam;
    el('openQuestionBank').onclick=renderQuestionBank;
    document.querySelectorAll('[data-review-attempt]').forEach(button=>button.onclick=()=>renderExamReview(button.dataset.reviewAttempt));
  }

  function renderMockExam() {
    const active=state.exams.active;if(!active)return renderExamDashboard();
    if(sanitizeActiveExam(active)){
      if(!active.refs.length){state.exams.withdrawnAttempts=[...(state.exams.withdrawnAttempts||[]),active];state.exams.active=null;saveState();return renderExamDashboard();}
      saveState();
    }
    const practice=active.mode==='practice';
    currentView='mock';currentModuleId=null;setActiveMainNav('exams');breadcrumb.textContent=t(practice?'practiceMode':'activeMockBreadcrumb');
    active.current=Math.max(0,Math.min(active.current||0,active.refs.length-1));const item=resolveExamQuestion(active.refs[active.current]);
    if(!item){state.exams.active=null;saveState();return renderExamDashboard();}
    const q=item.question;const mode=mockMode(active);active.checked=active.checked||{};active.explanations=active.explanations||{};
    const selected=normalizedQuestionSelection(q,active.answers[active.current]);
    const answered=active.refs.filter((_,index)=>examPaletteStatus(active,index)!=='unanswered').length;
    const multiple=!isInteractiveQuestion(q)&&correctAnswers(q).length>1;
    active.optionOrders=active.optionOrders||{};
    const order=active.optionOrders[active.current]=questionOrder(q,active.optionOrders[active.current]);
    const checked=practice&&active.checked?.[active.current];
    const activeDomain=EXAM_BLUEPRINT.find(domain=>domain.id===item.domain);
    const practiceChecked=mode==='practice'&&active.checked[active.current]===true;const practiceCorrect=practiceChecked&&answerIsCorrect(q,selected);const explanationOpen=practiceChecked&&active.explanations[active.current]===true;
    const expected=expectedQuestionSelection(q);
    const correctSummary=isInteractiveQuestion(q)?q.interaction.rows.map((row,index)=>`${row}: ${q.interaction.choices[expected[index]]}`).join(' · '):expected.map(originalIndex=>`${String.fromCharCode(65+order.indexOf(originalIndex))}. ${q.options[originalIndex]}`).join(' · ');
    const rationaleReview=explanationOpen?(isInteractiveQuestion(q)&&Array.isArray(q.interaction.rationales)?`<div class="option-rationales">${q.interaction.rationales.map((rationale,index)=>`<div class="option-rationale ${selected[index]===expected[index]?'is-answer':''}"><b>${index+1}.</b><span>${escapeHtml(rationale)}</span></div>`).join('')}</div>`:q.options?.length?`<div class="option-rationales">${order.map((originalIndex,displayIndex)=>`<div class="option-rationale ${expected.includes(originalIndex)?'is-answer':''}"><b>${String.fromCharCode(65+displayIndex)}.</b><div><strong>${escapeHtml(q.options[originalIndex])}</strong><span>${escapeHtml(questionOptionRationale(q,originalIndex))}</span></div></div>`).join('')}</div>`:''):'';
    const practicePanel=mode==='practice'?`<div class="practice-actions">${practiceChecked?`<div class="practice-feedback ${practiceCorrect?'correct':'wrong'}"><strong>${t(practiceCorrect?'practiceCorrect':'practiceIncorrect')}</strong><p>${practiceCorrect?t('practiceCorrectText'):t('practiceIncorrectText')}</p>${practiceCorrect?'':`<small><b>${t('correctAnswer')}:</b> ${escapeHtml(correctSummary)}</small>`}<div><button class="btn btn-light" id="togglePracticeExplanation">${t(explanationOpen?'hideExplanation':'showExplanation')}</button><button class="btn btn-light" id="retryPractice">${t('tryAgain')}</button></div></div>${explanationOpen?`<div class="practice-explanation"><h3>${t('alternativeAnalysis')}</h3><p>${escapeHtml(q.explanation)}</p>${rationaleReview}</div>`:''}`:`<button class="btn btn-primary" id="checkPractice" ${selected.length?'':'disabled'}>${t('checkPracticeAnswer')}</button>${selected.length?'':`<span>${t('chooseOption')}</span>`}`}</div>`:'';
    const palette=active.refs.map((ref,index)=>{const result=examPaletteStatus(active,index);const status=result==='correct'?'practice-correct':result==='incorrect'?'practice-wrong':result==='answered'?'answered':'';const statusLabel=t(result==='answered'?'answeredStatus':result);return `<button aria-label="${escapeHtml(t('question'))} ${index+1}: ${escapeHtml(statusLabel)}" class="${index===active.current?'current':''} ${status}" data-exam-index="${index}">${index+1}</button>`;}).join('');
    const withdrawnNotice=active.withdrawnQuestions?.length?`<p class="card" role="status">${t('withdrawnFromAttempt',{count:active.withdrawnQuestions.length})}</p>`:'';
    appView.innerHTML=`${withdrawnNotice}<div class="exam-toolbar"><div><span>${t('questionOf', { current: active.current+1, total: active.refs.length })} · <b class="exam-mode-badge ${mode}">${t(mode==='practice'?'practiceMode':'examMode')}</b></span><strong id="examTimer">${mode==='practice'?t('noTimeLimit'):'--:--:--'}</strong></div><div><span>${t('answeredCount', { count: answered })}</span><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${active.refs.length}" aria-valuenow="${answered}"><i style="width:${Math.round(answered/active.refs.length*100)}%"></i></div></div></div><div class="card exam-question-card ${practiceChecked?(practiceCorrect?'practice-correct-card':'practice-wrong-card'):''}"><div class="quiz-meta"><span>${escapeHtml(activeDomain?domainName(activeDomain):item.domain)}</span><span>${t('module')} ${item.moduleId}</span>${q.format?`<span>${escapeHtml(q.format)}</span>`:''}${isInteractiveQuestion(q)?`<span class="interactive-badge">${escapeHtml(q.interaction.typeLabel||'Área interativa')}</span>`:''}${multiple?`<span class="multiple-badge">${t('selectCount',{count:correctAnswers(q).length})}</span>`:''}</div>${questionContextBlock(q)}${renderQuestionStem(q,(active.current+1)+'. ')}<div class="exam-options">${renderQuestionControls(q,'mock-answer',selected,order)}</div>${practicePanel}</div><div class="exam-navigation"><button class="btn btn-light" id="examPrev" ${active.current===0?'disabled':''}>← ${t('previous')}</button><div><button class="btn btn-light" id="finishMock">${t('finishMock')}</button><button class="btn btn-primary" id="examNext">${active.current===active.refs.length-1?t('backToStart'):`${t('next')} →`}</button></div></div><div class="exam-status-legend"><span><i class="answered"></i>${t('answeredLegend')}</span>${mode==='practice'?`<span><i class="correct"></i>${t('correct')}</span><span><i class="wrong"></i>${t('incorrect')}</span>`:''}<span><i class="unanswered"></i>${t('unanswered')}</span></div><div class="exam-palette" aria-label="${escapeHtml(t('questionNavigation'))}">${palette}</div>`;
    if(practiceChecked)document.querySelectorAll('input[name="mock-answer"], [data-interactive-key="mock-answer"] select').forEach(control=>control.disabled=true);
    document.querySelectorAll('input[name="mock-answer"]').forEach(input=>input.onchange=()=>{const checked=[...document.querySelectorAll('input[name="mock-answer"]:checked')].map(node=>Number(node.value));active.answers[active.current]=multiple?checked:(checked[0]??null);delete active.checked[active.current];delete active.explanations[active.current];saveState();renderMockExam();});
    const interactiveContainer=document.querySelector('[data-interactive-key="mock-answer"]');if(interactiveContainer)interactiveContainer.querySelectorAll('[data-interactive-row]').forEach(select=>select.onchange=()=>{const value=collectInteractiveSelection(interactiveContainer);active.answers[active.current]=value.length?value:null;delete active.checked[active.current];delete active.explanations[active.current];saveState();renderMockExam();});
    if(el('checkPractice'))el('checkPractice').onclick=()=>{if(!selected.length)return;active.checked[active.current]=true;saveState();renderMockExam();};
    if(el('togglePracticeExplanation'))el('togglePracticeExplanation').onclick=()=>{active.explanations[active.current]=!explanationOpen;saveState();renderMockExam();};
    if(el('retryPractice'))el('retryPractice').onclick=()=>{delete active.checked[active.current];delete active.explanations[active.current];saveState();renderMockExam();};
    el('examPrev').onclick=()=>{active.current-=1;saveState();renderMockExam();};el('examNext').onclick=()=>{active.current=active.current===active.refs.length-1?0:active.current+1;saveState();renderMockExam();};
    el('finishMock').onclick=()=>{if(confirm(t('finishWarning',{count:active.refs.length-answered})))finishMockExam();};
    document.querySelectorAll('[data-exam-index]').forEach(button=>button.onclick=()=>{active.current=Number(button.dataset.examIndex);saveState();renderMockExam();});
    if(!practice)updateExamTimer();
  }

  let examTimerTimeout;
  function updateExamTimer() {
    clearTimeout(examTimerTimeout);
    const active=state.exams.active;const timer=el('examTimer');if(!active||!timer)return;
    if(mockMode(active)==='practice'){timer.textContent=t('noTimeLimit');return;}
    const remaining=Math.max(0,EXAM_DURATION_SECONDS-Math.floor((Date.now()-new Date(active.startedAt))/1000));
    timer.textContent=`${String(Math.floor(remaining/3600)).padStart(2,'0')}:${String(Math.floor((remaining%3600)/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;
    if(remaining===0)finishMockExam();else examTimerTimeout=setTimeout(()=>{if(currentView==='mock')updateExamTimer();},1000);
  }

  function finishMockExam() {
    const active=state.exams.active;if(!active)return;
    clearTimeout(examTimerTimeout);
    const domains=Object.fromEntries(EXAM_BLUEPRINT.map(domain=>[domain.id,{correct:0,total:0}]));let correct=0;
    const review=[];
    active.refs.forEach((ref,index)=>{
      const item=resolveExamQuestion(ref);if(!item)return;
      const selected=normalizedQuestionSelection(item.question,active.answers[index]);const status=questionResult(item.question,selected);const ok=status==='correct';
      domains[item.domain].total+=1;if(ok){correct+=1;domains[item.domain].correct+=1;}
      review.push({ref,number:index+1,selected,status,correct:expectedQuestionSelection(item.question),correctResult:ok,unanswered:status==='unanswered',optionOrder:questionOrder(item.question,active.optionOrders?.[index]),domain:item.domain,moduleId:item.moduleId});
    });
    const finishedAt=new Date().toISOString();const answered=review.filter(entry=>entry.status!=='unanswered').length;
    const elapsed=Math.round((new Date(finishedAt)-new Date(active.startedAt))/1000);
    const result={id:active.id,mode:active.mode||'exam',startedAt:active.startedAt,finishedAt,language:active.language||state.language,durationSeconds:active.mode==='practice'?elapsed:Math.min(EXAM_DURATION_SECONDS,elapsed),correct,incorrect:answered-correct,unanswered:review.length-answered,answered,score:Math.round(correct/active.refs.length*100),domains,review};
    if(active.withdrawnQuestions?.length)result.withdrawnQuestions=active.withdrawnQuestions;
    state.exams.history=[result,...(state.exams.history||[])].slice(0,50);state.exams.active=null;saveState();renderExamReview(result.id);
  }

  function renderAnswerReview(q,selected,savedOrder) {
    const correct=expectedQuestionSelection(q);const order=questionOrder(q,savedOrder);
    const answerReview=isInteractiveQuestion(q)?'<div class="interactive-review">'+q.interaction.rows.map((row,index)=>{
      const status=selected[index]===null?'unanswered':selected[index]===correct[index]?'is-answer':'was-wrong';
      return '<div class="interactive-review-row '+status+'"><strong>'+escapeHtml(row)+'</strong><span>'+t('yourSelection')+': '+escapeHtml(q.interaction.choices[selected[index]]??t('unanswered'))+'</span><small>✓ '+t('correctAnswer')+': '+escapeHtml(q.interaction.choices[correct[index]])+'</small></div>';
    }).join('')+'</div>':'<div class="review-options">'+order.map((originalIndex,displayIndex)=>'<div class="review-option '+(correct.includes(originalIndex)?'is-answer ':'')+(selected.includes(originalIndex)?'was-selected ':'')+(selected.includes(originalIndex)&&!correct.includes(originalIndex)?'was-wrong':'')+'"><b>'+String.fromCharCode(65+displayIndex)+'.</b> '+escapeHtml(q.options[originalIndex])+(correct.includes(originalIndex)?'<span>✓ '+t('correctAnswer')+'</span>':'')+(selected.includes(originalIndex)?'<small>'+t('yourSelection')+'</small>':'')+'</div>').join('')+'</div>';
    const rationales=isInteractiveQuestion(q)?q.interaction.rationales:q.rationales;
    const rationaleOrder=isInteractiveQuestion(q)?(rationales||[]).map((_,index)=>index):order;
    const rationaleReview=Array.isArray(rationales)?'<div class="option-rationales">'+rationaleOrder.map((originalIndex,displayIndex)=>'<div class="option-rationale"><b>'+(isInteractiveQuestion(q)?displayIndex+1:String.fromCharCode(65+displayIndex))+'.</b><span>'+escapeHtml(rationales[originalIndex]||'')+'</span></div>').join('')+'</div>':'';
    const teaching=window.QuestionExplanation&&!isInteractiveQuestion(q)?window.QuestionExplanation.render(q,order,state.language):'<div class="explanation show"><p>'+escapeHtml(q.explanation)+'</p>'+rationaleReview+'</div>';
    return answerReview+(window.StudyAcronyms?.render([q.q,...(q.options||[]),...(q.interaction?.rows||[]),...(q.interaction?.choices||[])],state.language)||'')+teaching;
  }



  function reviewQuestionCard(entry, number) {
    const item=resolveExamQuestion(entry.ref);if(!item)return '';
    const q=item.question;const selected=normalizedQuestionSelection(q,entry.selected);const status=reviewStatus(entry);
    return '<article class="quiz-question review-question review-'+status+'"><div class="quiz-meta"><span>'+t('module')+' '+item.moduleId+'</span><span>'+escapeHtml(domainName(EXAM_BLUEPRINT.find(domain=>domain.id===item.domain)))+'</span><span>'+t(status)+'</span></div>'+questionContextBlock(q)+renderQuestionStem(q,number+'. ','h3')+renderAnswerReview(q,selected,entry.optionOrder)+'<button class="btn btn-light" data-open-review-module="'+item.moduleId+'">'+t('studyThisTopic')+'</button></article>';
  }

  function renderExamReview(id) {
    const attempt=(state.exams.history||[]).find(item=>item.id===id);if(!attempt?.review)return renderExamDashboard();
    currentReviewId=id;currentView='examReview';setActiveMainNav('exams');breadcrumb.textContent=t('mockReviewBreadcrumb');
    const counts={correct:0,incorrect:0,unanswered:0};attempt.review.forEach(entry=>counts[reviewStatus(entry)]+=1);
    appView.innerHTML='<div class="hero"><div class="eyebrow">'+t(attempt.mode==='practice'?'practiceMode':'mockReview')+'</div><h1>'+attempt.score+'% · '+attempt.correct+'/'+attempt.review.length+'</h1><p>'+t('resultSummary',counts)+'</p><div class="review-summary"><span class="correct">'+t('correctCount',{count:counts.correct})+'</span><span class="incorrect">'+t('incorrectCount',{count:counts.incorrect})+'</span><span class="unanswered">'+t('unansweredCount',{count:counts.unanswered})+'</span></div><div class="hero-actions"><button class="btn btn-light" id="backToMocks">← '+t('backToMocks')+'</button></div></div><label class="review-filter">'+t('filterQuestions')+' <select id="examReviewFilter"><option value="all">'+t('filterAll')+'</option>'+['correct','incorrect','unanswered'].map(status=>'<option value="'+status+'">'+t(status)+' ('+counts[status]+')</option>').join('')+'</select></label><div id="reviewQuestions"></div>';
    const renderList=()=>{const filter=el('examReviewFilter').value;const list=attempt.review.map((entry,index)=>({entry,number:entry.number||index+1})).filter(({entry})=>filter==='all'||reviewStatus(entry)===filter);el('reviewQuestions').innerHTML=list.length?list.map(({entry,number})=>reviewQuestionCard(entry,number)).join(''):empty(t('noMatchingAnswers'));wireReviewLinks();};
    el('backToMocks').onclick=renderExamDashboard;el('examReviewFilter').onchange=renderList;renderList();
  }

  function wireReviewLinks(){document.querySelectorAll('[data-open-review-module]').forEach(button=>button.onclick=()=>openModule(button.dataset.openReviewModule,'study'));}

  function errorEntries() {
    const mockErrors=(state.exams.history||[]).flatMap(attempt=>(attempt.review||[]).filter(item=>reviewStatus(item)==='incorrect').map(item=>({...item,at:attempt.finishedAt,origin:'mock'})));
    const quizErrors=Object.entries(state.quiz||{}).flatMap(([moduleId,answers])=>Object.entries(answers||{}).filter(([,entry])=>!entry.correct).map(([index,entry])=>{const ref=`${moduleId}:${index}`;const item=resolveExamQuestion(ref);return {ref,selected:item?normalizedQuestionSelection(item.question,entry.answer):normalizedSelection(entry.answer),correctResult:false,at:entry.at,origin:'quiz'};}));
    const seen=new Set();return [...mockErrors,...quizErrors].filter(entry=>{const key=entry.ref;if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>new Date(b.at)-new Date(a.at));
  }

  function renderErrorNotebook() {
    currentView='errors';currentModuleId=null;setActiveMainNav('errors');breadcrumb.textContent=t('errorNotebook');const errors=errorEntries();
    appView.innerHTML=`<div class="hero"><div class="eyebrow">${t('deliberatePractice')}</div><h1>${t('errorNotebook')}</h1><p>${t('errorNotebookText')}</p></div><div class="section-title"><div><h2>${t('unresolvedConcepts')}</h2><p>${t('uniqueErrors',{count:errors.length})}</p></div></div>${errors.length?errors.map((entry,index)=>reviewQuestionCard(entry,index+1)).join(''):empty(t('noErrors'))}`;
    wireReviewLinks();
  }

  function renderNotebooks() {
    if (activeConfig.code !== 'SAA-C03' && !COURSE.notebooks?.length) return renderDashboard();
    currentView='notebooks';currentModuleId=null;setActiveMainNav('notebooks');breadcrumb.textContent=t('notebooksBreadcrumb');
    activeNotebookReader?.destroy();
    activeNotebookReader=window.mountNotebookReader?.({container:appView,state,saveState,t,escapeHtml,catalog:notebookCatalogForCourse(COURSE,state),fixedPageSize:activeConfig.id==='aws-dva-c02'})||null;
  }

  function notebookCatalogForCourse(course, savedState) {
    if(!course.notebooks)return undefined;
    const annotations=savedState.notebooks?.annotations||{};
    const previous=(course.legacyNotebooks||[]).filter(item=>Number(savedState.notebooks?.pages?.[item.id])>1||Object.values(annotations[item.id]||{}).some(marks=>Array.isArray(marks)&&marks.length));
    const label={pt:'edição anterior · progresso preservado',en:'previous edition · progress preserved',es:'edición anterior · progreso conservado'}[savedState.language]||'edição anterior · progresso preservado';
    return [...course.notebooks,...previous.map(item=>({...item,title:`${item.title} (${label})`}))];
  }

  function openModule(id, tab='study') {
    currentView = 'module'; currentModuleId = id; currentTab = tab; flashIndex = 0;
    quizPage = 0; quizFilter = 'all';
    state.lastModule = id; saveState();
    setActiveMainNav('none');
    renderModule();
    if (window.innerWidth <= 820) el('sidebar').classList.remove('open');
    window.scrollTo({top:0, behavior:'smooth'});
  }

  function renderModule() {
    disposeDecisionDrags();
    const m = moduleById(currentModuleId); if (!m) return renderDashboard();
    const ms = moduleState(m.id); const p = moduleProgress(m); const phase = phaseById(m.phase);
    breadcrumb.textContent = `${t('phase')} ${phase.id} / ${phase.title} / ${m.id} — ${m.title}`;
    appView.innerHTML = `
      <div class="module-header">
        <div class="module-header-row">
          <div>
            <div class="module-kicker">${t('module')} ${m.id} · ${levelLabel(m.level)}</div>
            <h1>${escapeHtml(m.title)}</h1>
            <p>${escapeHtml(m.summary)}</p>
            <div class="tag-row">${m.tags.map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
          </div>
          <div class="module-progress-ring" style="--ring:${p}%"><strong>${p}%</strong></div>
        </div>
        <div class="tabs" role="tablist" aria-label="${escapeHtml(t('moduleSections'))}">
          ${[['study','study'],['decisions','decisions'],...(m.mindMap?.branches?.length?[['map','mindMap']]:[]),['cheat','cheat'],['flash','flashcards'],['quiz','questions'],['lab','lab'],['notes','notes']].map(([id,key])=>`<button role="tab" aria-selected="${currentTab===id}" class="tab ${currentTab===id?'active':''}" data-tab="${id}">${t(key)}</button>`).join('')}
        </div>
      </div>
      <div id="moduleBody" class="module-body"></div>
    `;
    document.querySelectorAll('[data-tab]').forEach(btn => btn.onclick = () => { currentTab=btn.dataset.tab; renderModule(); });
    renderModuleTab(m, ms);
  }

  function renderModuleTab(m, ms) {
    disposeDecisionDrags();
    const body = el('moduleBody');
    if (currentTab === 'map' && !m.mindMap?.branches?.length) currentTab = 'study';
    if (currentTab === 'study') {
      const orderedStudy = m.theorySections ? m.theorySections.flatMap(chapter=>chapter.indexes.map((index,i)=>({lesson:m.studyPresentation?.[index]||m.study[index],index,chapter,chapterStart:i===0}))) : m.study
        .map((lesson, index) => ({ lesson, index }))
        .sort((a, b) => ({foundation:0,mastery:1,operations:2,practice:3}[a.lesson.learningStage] ?? 1) - ({foundation:0,mastery:1,operations:2,practice:3}[b.lesson.learningStage] ?? 1));
      const studyStages = [...new Set(orderedStudy.map(({lesson}) => lesson.learningStageLabel).filter(Boolean))];
      body.innerHTML = `
        ${m.learningNarrative?.length ? `<article class="module-learning-narrative"><span class="lesson-label">${t('guidedModuleReading')}</span><h2>${t('beforeTheDetails')}</h2>${m.learningNarrative.map(text=>`<p>${escapeHtml(text)}</p>`).join('')}<div class="narrative-next"><strong>${t('narrativeNextStep')}</strong><span>${t('narrativeNextStepText')}</span></div></article>` : ''}
        <div class="content-section">
          <h2>${t('learningObjectives')}</h2>
          <ul>${m.objectives.map(o=>`<li>${escapeHtml(o)}</li>`).join('')}</ul>
          <div class="callout"><strong>${t('courseVersion')}:</strong> ${t('moduleStats', { lessons: m.study.length, decisions: m.decisions.length, questions: m.quiz.filter(q=>!q.editorialHold).length })}</div>
          <div class="callout"><strong>${t('goldenRule')}:</strong> ${t('goldenRuleText')}</div>
          ${studyStages.length?`<div class="study-roadmap"><strong>${t('studyRoadmap')}</strong><p>${t('studyRoadmapText')}</p><ol>${studyStages.map(stage=>`<li>${escapeHtml(stage)}</li>`).join('')}</ol></div>`:''}
          ${m.references?.length?`<div class="official-references"><strong>${t('officialReferences')}</strong><ul>${m.references.map(reference=>`<li><a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference.title)}</a></li>`).join('')}</ul></div>`:''}
        </div>
        <div class="content-section">
          <h2>${t('mainLesson')}</h2>
          <p>${t('mainLessonText')}</p>
          <div class="lesson-list">
            ${orderedStudy.map(({lesson:s,index:i,chapter,chapterStart},displayIndex)=>`${chapterStart?`<section class="theory-chapter"><h3>${escapeHtml(chapter.title)}</h3>${chapter.paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</section>`:!chapter&&(displayIndex===0||orderedStudy[displayIndex-1].lesson.learningStage!==s.learningStage)?`<div class="lesson-stage"><span>${escapeHtml(s.learningStageLabel||t('fullLesson'))}</span></div>`:''}<details class="lesson-card ${s.depth === 'deep' ? 'lesson-card-deep' : ''}" ${displayIndex===0?'open':''}>
              <summary>
                <span class="lesson-number">${s.depth === 'deep' ? t('fullLesson') : t('topic', { number: String(displayIndex+1).padStart(2,'0') })}</span>
                <strong>${escapeHtml(s.title)}</strong>
                <span class="lesson-toggle" aria-hidden="true"></span>
              </summary>
              <div class="lesson-content">
                <h3>${t('essentialExplanation')}</h3>
                ${renderLessonDetails(s, i)}
                <label class="lesson-complete" for="check-${i}">
                  <input type="checkbox" id="check-${i}" data-check="${i}" ${ms.checks?.[i]?'checked':''} />
                  <span>${t('canExplain')}</span>
                </label>
              </div>
            </details>`).join('')}
          </div>
        </div>
        <div class="content-section">
          <h2>${t('closeModule')}</h2>
          <p>${t('closeModuleText')}</p>
          <button class="btn ${ms.completed?'btn-good':'btn-primary'}" id="completeModule">${ms.completed?t('moduleDone'):t('markModuleDone')}</button>
          ${ms.nextReview?`<p><small>${t('nextReview')}: <strong>${dateLabel(ms.nextReview)}</strong></small></p>`:''}
        </div>`;
      body.querySelectorAll('[data-check-lesson]').forEach(btn => btn.onclick = () => checkLessonAnswer(m, btn.dataset.checkLesson));
      body.querySelectorAll('[data-check]').forEach(cb => cb.onchange = () => {
        ms.checks[cb.dataset.check]=cb.checked;
        saveState();
        const updatedProgress = moduleProgress(m);
        const ring = document.querySelector('.module-progress-ring');
        if (ring) {
          ring.style.setProperty('--ring', `${updatedProgress}%`);
          const value = ring.querySelector('strong');
          if (value) value.textContent = `${updatedProgress}%`;
        }
      });
      el('completeModule').onclick = () => {
        if (!ms.completed) {
          ms.completed = true; ms.completedAt = new Date().toISOString(); ms.reviewStage = 0; ms.nextReview = addDays(new Date(), REVIEW_INTERVALS[0]).toISOString();
        } else {
          ms.completed = false; ms.reviewStage = -1; ms.nextReview = null;
        }
        saveState(); renderModule();
      };
      return;
    }

    if (currentTab === 'decisions') {
      const practice=m.decisionGuide?m.decisionProcess:m.decisionExercises;
      body.innerHTML = `${m.decisionGuide?'<div id="decisionGuide"></div>':''}${practice?'<div id="decisionExercises"></div>':''}${m.decisionAtlas?'<div id="decisionAtlas"></div>':''}${practice?'':`<div class="content-section"><h2>${t('architectureDecisions')}</h2><p>${t('decisionsText')}</p>${m.decisions.map(d=>`<div class="decision"><div class="decision-box"><strong>${t('prompt')}</strong><p>${escapeHtml(d.question)}</p></div><div class="decision-arrow">→</div><div class="decision-box"><strong>${t('decision')}</strong><p>${escapeHtml(d.answer)}</p></div></div>`).join('')}</div>`}`;
      if(m.decisionGuide&&window.DecisionAtlas){
        if(!state.decisionPractice||typeof state.decisionPractice!=='object'||Array.isArray(state.decisionPractice))state.decisionPractice={};
        const key=m.decisionGuide.id;
        if(!state.decisionPractice[key]||typeof state.decisionPractice[key]!=='object'||Array.isArray(state.decisionPractice[key]))state.decisionPractice[key]={};
        window.DecisionAtlas.mountGuide(el('decisionGuide'),m.decisionGuide,state.decisionPractice[key],saveState);
      }
      for(const [id,atlas] of [['decisionExercises',practice],['decisionAtlas',m.decisionAtlas]])if(atlas&&window.DecisionAtlas){
        if(!state.decisionPractice||typeof state.decisionPractice!=='object'||Array.isArray(state.decisionPractice))state.decisionPractice={};
        const key=atlas.id;
        if(!state.decisionPractice[key]||typeof state.decisionPractice[key]!=='object'||Array.isArray(state.decisionPractice[key]))state.decisionPractice[key]={};
        window.DecisionAtlas.mount(el(id),atlas,state.decisionPractice[key],saveState);
      }
      return;
    }

    if (currentTab === 'cheat') {
      body.innerHTML = `<div class="content-section"><h2>${t('cheat')}</h2><p>${t('quickReviewText')}</p><div class="cheat-grid">${m.cheatsheet.map(c=>`<div class="cheat-item"><strong>${escapeHtml(c.term)}</strong><span>${escapeHtml(c.value)}</span></div>`).join('')}</div></div>`;
      return;
    }

    if (currentTab === 'flash') {
      const all=m.flashcards||[];
      if (!all.length) { body.innerHTML=empty(t('noFlashcards')); return; }
      const kinds=[...new Set(all.map(card=>card.kind).filter(Boolean))];
      const cards=flashKind==='all'?all:all.filter(card=>card.kind===flashKind);
      if (!cards.length) { flashKind='all'; renderModuleTab(m, ms); return; }
      const card=cards[Math.min(flashIndex,cards.length-1)];
      body.innerHTML=`<div class="content-section"><h2>${t('flashcards')}</h2><p>${t('cardPosition', { current: Math.min(flashIndex,cards.length-1)+1, total: cards.length })}</p>${kinds.length?`<div class="quiz-tools"><label>${t('flashcardKind')} <select id="flashKind"><option value="all">${t('filterAll')}</option>${kinds.map(kind=>`<option value="${escapeHtml(kind)}">${escapeHtml(kind)}</option>`).join('')}</select></label></div>`:''}<div class="flashcard" id="flashcard"><div>${card.kind?`<span class="lesson-label">${escapeHtml(card.kind)}</span>`:''}<div class="question"><strong>${escapeHtml(card.q)}</strong></div><div class="answer">${escapeHtml(card.a)}${window.StudyAcronyms?.render([card.q,card.a],state.language)||''}</div></div><small>${t('clickToReveal')}</small></div><div class="flash-controls"><button class="btn btn-light" id="prevFlash">← ${t('previous')}</button><button class="btn btn-primary" id="nextFlash">${t('next')} →</button></div></div>`;
      el('flashcard').onclick=()=>el('flashcard').classList.toggle('revealed');
      if (el('flashKind')) { el('flashKind').value=flashKind; el('flashKind').onchange=()=>{flashKind=el('flashKind').value;flashIndex=0;renderModuleTab(m,ms);}; }
      el('prevFlash').onclick=()=>{flashIndex=(Math.min(flashIndex,cards.length-1)-1+cards.length)%cards.length;renderModuleTab(m,ms)};
      el('nextFlash').onclick=()=>{flashIndex=(Math.min(flashIndex,cards.length-1)+1)%cards.length;renderModuleTab(m,ms)};
      return;
    }

    if (currentTab === 'map') {
      const map=m.mindMap;
      if (!map?.branches?.length) { body.innerHTML=empty(t('noMindMap')); return; }
      body.innerHTML=`<div class="content-section"><h2>${t('mindMap')}</h2><p>${t('mindMapText')}</p>
        <div class="mindmap">
          <div class="mindmap-center"><span class="lesson-label">${t('module')} ${escapeHtml(m.id)}</span><strong>${escapeHtml(map.center)}</strong>${map.tags?.length?`<div class="tag-row">${map.tags.map(tag=>`<span class="tag">${escapeHtml(tag)}</span>`).join('')}</div>`:''}</div>
          <div class="mindmap-branches">
            ${map.branches.map(branch=>`<article class="mindmap-branch">
              <h3>${escapeHtml(branch.concept)}</h3>
              ${branch.resources?.length?`<div class="mindmap-resources">${branch.resources.map(resource=>`<span class="tag">${escapeHtml(resource)}</span>`).join('')}</div>`:''}
              <dl class="mindmap-relations">
                <div><dt>${t('mapMechanism')}</dt><dd>${escapeHtml(branch.mechanism)}</dd></div>
                <div><dt>${t('mapDistinction')}</dt><dd>${escapeHtml(branch.distinction)}</dd></div>
                <div><dt>${t('mapBoundary')}</dt><dd>${escapeHtml(branch.boundary)}</dd></div>
                <div><dt>${t('mapContext')}</dt><dd>${escapeHtml(branch.context)}</dd></div>
                <div class="is-action"><dt>${t('mapAction')}</dt><dd>${escapeHtml(branch.action)}</dd></div>
              </dl>
            </article>`).join('')}
          </div>
          ${map.leaves?.length ? `<div class="mindmap-leaves">
            <span class="lesson-label">${t('mapSupporting')}</span>
            <div class="mindmap-leaf-grid">${map.leaves.map(leaf => `<div class="mindmap-leaf"><strong>${escapeHtml(leaf.concept)}</strong>${leaf.resources?.length ? `<div class="mindmap-resources">${leaf.resources.map(resource => `<span class="tag">${escapeHtml(resource)}</span>`).join('')}</div>` : ''}<p>${escapeHtml(leaf.note)}</p></div>`).join('')}</div>
          </div>` : ''}
        </div></div>`;
      return;
    }

    if (currentTab === 'quiz') {
      const quiz=m.quiz||[];
      if (!quiz.length) { body.innerHTML=`<div class="content-section">${empty(t('noQuiz'))}</div>`; return; }
      const lessonScenarioCount=quiz.filter(q=>q.source==='Aula profunda do próprio módulo').length;
      const examLevelCount=quiz.filter(q=>q.examLevel).length;
      const indexed=quiz.map((question,index)=>({question,index})).filter(({question})=>!question.semanticDuplicate&&!question.editorialHold);const prior=state.quiz[m.id]||{};
      const filtered=indexed.filter(({question,index})=>quizFilter==='all'||(quizFilter==='exam'&&question.examLevel)||(quizFilter==='bank'&&question.providedBank)||(quizFilter==='wrong'&&prior[index]&&!prior[index].correct)||(quizFilter==='unanswered'&&!prior[index])||(quizFilter==='multiple'&&correctAnswers(question).length>1));
      const pageSize=10;const pages=Math.max(1,Math.ceil(filtered.length/pageSize));quizPage=Math.min(quizPage,pages-1);const visible=filtered.slice(quizPage*pageSize,(quizPage+1)*pageSize);
      body.innerHTML=`<div class="content-section"><h2>${t('examStyleQuestions')}</h2><p>${t('quizIntro')}</p><div class="quiz-summary"><strong>${quiz.length} ${t('questions')}</strong><span>${t('lessonScenarios', { count: lessonScenarioCount })}</span><span>${t('calibratedQuestions', { count: examLevelCount })}</span><span>${t('allocatedReferences', { count: m.bankReferences?.length||0 })}</span></div><div class="quiz-tools"><label>${t('filterQuestions')} <select id="quizFilter"><option value="all">${t('filterAll')}</option><option value="exam">${t('filterExam')}</option><option value="bank">${t('filterBank')}</option><option value="wrong">${t('filterWrong')}</option><option value="unanswered">${t('filterUnanswered')}</option><option value="multiple">${t('filterMultiple')}</option></select></label><span>${t('showingQuestions',{shown:visible.length,total:filtered.length})}</span></div>${visible.map(({question:q,index:qi})=>{const multiple=!isInteractiveQuestion(q)&&correctAnswers(q).length>1;const saved=normalizedQuestionSelection(q,prior[qi]?.answer);return `<div class="quiz-question" data-qi="${qi}">${q.coverage?`<div class="quiz-meta"><span>${escapeHtml(q.difficulty||activeConfig.code)}</span><span>${t('covers')}: ${escapeHtml(q.coverage)}</span>${q.providedBank?`<span class="bank-source">${t('providedBank')}</span>`:''}${isInteractiveQuestion(q)?`<span class="interactive-badge">${escapeHtml(q.interaction.typeLabel||'Área interativa')}</span>`:''}${multiple?`<span class="multiple-badge">${t('selectCount',{count:correctAnswers(q).length})}</span>`:''}</div>`:''}${questionContextBlock(q)}${renderQuestionStem(q,(qi+1)+'. ','h3')}${renderQuestionControls(q,`q${qi}`,saved)}<button class="btn btn-light" data-check-answer="${qi}">${t('checkAnswer')}</button><div class="explanation" id="exp-${qi}"></div></div>`}).join('')}<div class="pagination"><button class="btn btn-light" id="quizPrev" ${quizPage===0?'disabled':''}>← ${t('previous')}</button><span>${t('pageOf',{current:quizPage+1,total:pages})}</span><button class="btn btn-light" id="quizNext" ${quizPage>=pages-1?'disabled':''}>${t('next')} →</button></div></div>`;
      el('quizFilter').value=quizFilter;el('quizFilter').onchange=()=>{quizFilter=el('quizFilter').value;quizPage=0;renderModuleTab(m,ms);};
      el('quizPrev').onclick=()=>{quizPage-=1;renderModuleTab(m,ms);};el('quizNext').onclick=()=>{quizPage+=1;renderModuleTab(m,ms);};
      const bankReferenceSummary=body.querySelector('.quiz-summary span:last-child');
      const bankReferenceCount=activeConfig.code==='AZ-104'?(m.azureBankReferences?.length||0):(m.bankReferences?.length||0);
      if(bankReferenceSummary)bankReferenceSummary.textContent=t('allocatedReferences', { count: bankReferenceCount });
      const quizSummary=body.querySelector('.quiz-summary');
      if(quizSummary&&activeConfig.code!=='AZ-104'){const additional=document.createElement('span');additional.textContent=t('additionalBank', { count: m.additionalBankReferences?.length||0 });quizSummary.append(additional);}
      body.querySelectorAll('[data-check-answer]').forEach(btn=>btn.onclick=()=>checkAnswer(m,Number(btn.dataset.checkAnswer)));
      return;
    }

    if (currentTab === 'lab') {
      const lab=m.lab;
      const completedEvidence=new Set(ms.labEvidence||[]);
      const evidence=lab.evidence?.length?`<section class="lab-evidence"><h3>${t('labEvidence')}</h3><p>${t('labEvidenceText')}</p>${lab.evidence.map(item=>`<label><input type="checkbox" data-lab-evidence="${escapeHtml(item.id)}" ${completedEvidence.has(item.id)?'checked':''}><span>${escapeHtml(item.label)}</span></label>`).join('')}</section>`:'';
      body.innerHTML=`<div class="content-section"><h2>${escapeHtml(lab.title)}</h2><div class="cost-box"><strong>💰 ${t('costGuardrail')}</strong><br>${escapeHtml(lab.cost)}</div>${lab.steps.map((s,i)=>`<div class="lab-step"><div class="step-num">${i+1}</div><div><strong>${t('step', { number: i+1 })}</strong><p>${escapeHtml(s)}</p></div></div>`).join('')}${evidence}</div>`;
      body.querySelectorAll('[data-lab-evidence]').forEach(input=>input.onchange=()=>{const current=new Set(moduleState(m.id).labEvidence||[]);if(input.checked)current.add(input.dataset.labEvidence);else current.delete(input.dataset.labEvidence);moduleState(m.id).labEvidence=[...current];saveState();});
      return;
    }

    if (currentTab === 'notes') {
      body.innerHTML=`<div class="content-section"><h2>${t('yourNotes')}</h2><p>${t('notesText')}</p><textarea id="notesArea" class="notes-area" placeholder="${escapeHtml(t('notesPlaceholder'))}">${escapeHtml(state.notes[m.id]||'')}</textarea><div class="notes-meta"><span>${t('autosave')}</span><span id="noteStatus">${t('saved')}</span></div></div>`;
      let timer; const area=el('notesArea'); area.oninput=()=>{el('noteStatus').textContent=t('saving');clearTimeout(timer);timer=setTimeout(()=>{state.notes[m.id]=area.value;saveState();el('noteStatus').textContent=t('saved');},300)};
    }
  }

  function checkAnswer(m, qi) {
    const q=m.quiz[qi]; const card=document.querySelector(`.quiz-question[data-qi="${qi}"]`); const exp=el(`exp-${qi}`);
    const value=isInteractiveQuestion(q)?collectInteractiveSelection(card):[...document.querySelectorAll(`input[name="q${qi}"]:checked`)].map(input=>Number(input.value));
    if(!questionHasAnswer(q,value)){exp.className='explanation show wrong';exp.innerHTML=`<strong>${t('chooseOption')}</strong>`;return;}
    const ok=answerIsCorrect(q,value);const answers=expectedQuestionSelection(q);
    exp.className=`explanation show ${ok?'correct':'wrong'}`;
    const rationaleBlock=isInteractiveQuestion(q)&&Array.isArray(q.interaction.rationales)?`<div class="option-rationales"><strong>${t('alternativeAnalysis')}</strong>${q.interaction.rows.map((row,index)=>`<div class="option-rationale ${value[index]===answers[index]?'is-answer':''}"><b>${index+1}.</b><span><strong>${escapeHtml(row)} — ${escapeHtml(q.interaction.choices[answers[index]])}.</strong> ${escapeHtml(q.interaction.rationales[index]||'')}</span></div>`).join('')}</div>`:Array.isArray(q.rationales)?`<div class="option-rationales"><strong>${t('alternativeAnalysis')}</strong>${q.rationales.map((rationale,index)=>`<div class="option-rationale ${answers.includes(index)?'is-answer':''}"><b>${String.fromCharCode(65+index)}.</b><span>${escapeHtml(rationale)}</span></div>`).join('')}</div>`:'';
    const freshnessBlock=q.freshnessNote?`<div class="quiz-source-note"><strong>${t('documentationUpdate')}:</strong> ${escapeHtml(q.freshnessNote)}</div>`:'';
    const documentationBlock=typeof q.documentation==='string'&&q.documentation.startsWith('https://learn.microsoft.com/')?`<div class="quiz-source-note"><strong>${t('documentationSource')}:</strong> <a href="${escapeHtml(q.documentation)}" target="_blank" rel="noopener noreferrer">Microsoft Learn ↗</a></div>`:'';
    const answerLabel=isInteractiveQuestion(q)?answers.map((answer,index)=>`${index+1}: ${q.interaction.choices[answer]}`).join(' · '):answers.map(index=>String.fromCharCode(65+index)).join(', ');
    exp.innerHTML=`<strong>${ok?`✓ ${t('correct')}`:`✗ ${t('incorrect')}`} — ${t('answer')} ${escapeHtml(answerLabel)}</strong>`+(window.QuestionExplanation&&!isInteractiveQuestion(q)?window.QuestionExplanation.render(q,questionOrder(q),state.language):`<p>${escapeHtml(q.explanation)}</p>${rationaleBlock}`)+freshnessBlock+documentationBlock;
    if(!state.quiz[m.id]) state.quiz[m.id]={}; state.quiz[m.id][qi]={answer:isInteractiveQuestion(q)||answers.length>1?value:value[0],correct:ok,at:new Date().toISOString()}; saveState();
  }

  function renderReview() {
    currentView='review'; currentModuleId=null; setActiveMainNav('review'); breadcrumb.textContent=t('reviewsBreadcrumb');
    const due=dueReviews(); const all=dueReviews(true); const dueIds=new Set(due.map(x=>x.module.id)); const upcoming=all.filter(x=>!dueIds.has(x.module.id));
    appView.innerHTML=`
      <div class="hero"><div class="eyebrow">Spaced Repetition</div><h1>${t('reviewQueue')}</h1><p>${t('reviewText')}</p></div>
      <div class="section-title"><div><h2>${t('dueReviews')}</h2><p>${t('dueNow', { count: due.length })}</p></div></div>
      ${due.length?due.map(reviewCard).join(''):empty(t('noDueReview'))}
      <div class="section-title"><div><h2>${t('upcomingReviews')}</h2><p>${t('automaticSchedule')}</p></div></div>
      ${upcoming.length?upcoming.slice(0,12).map(x=>reviewCard(x,true)).join(''):empty(t('noUpcomingReview'))}
    `;
    document.querySelectorAll('[data-review-open]').forEach(b=>b.onclick=()=>openModule(b.dataset.reviewOpen,'cheat'));
    document.querySelectorAll('[data-review-done]').forEach(b=>b.onclick=()=>completeReview(b.dataset.reviewDone));
  }

  function reviewCard(x, future=false) {
    const ms=x.progress; const stage=Math.max(0,ms.reviewStage);
    return `<div class="review-item"><div><strong>${x.module.id} — ${escapeHtml(x.module.title)}</strong><div class="due">${future?t('scheduledFor'):t('dueOn')} ${dateLabel(ms.nextReview)} · ${t('cycle')} ${Math.min(stage+1,REVIEW_INTERVALS.length)}/${REVIEW_INTERVALS.length}</div></div><div><button class="btn btn-light" data-review-open="${x.module.id}">${t('review')}</button> ${future?'':`<button class="btn btn-good" data-review-done="${x.module.id}">${t('completedReview')}</button>`}</div></div>`;
  }

  function completeReview(id) {
    const ms=moduleState(id);
    const nextStage=ms.reviewStage+1;
    if(nextStage>=REVIEW_INTERVALS.length){ms.reviewStage=REVIEW_INTERVALS.length;ms.nextReview=null;}
    else {ms.reviewStage=nextStage;ms.nextReview=addDays(new Date(),REVIEW_INTERVALS[nextStage]).toISOString();}
    saveState(); renderReview();
  }

  function addDays(date, days) { const d=new Date(date); d.setDate(d.getDate()+days); return d; }
  function empty(msg){ return `<div class="empty-state"><div class="emoji">✓</div><p>${escapeHtml(msg)}</p></div>`; }

  document.querySelectorAll('.nav-button').forEach(btn=>btn.addEventListener('click',()=>{
    btn.dataset.view==='review'?renderReview():btn.dataset.view==='exams'?renderExamDashboard():btn.dataset.view==='flashStudy'?renderFlashcardStudy():btn.dataset.view==='errors'?renderErrorNotebook():btn.dataset.view==='notebooks'?renderNotebooks():renderDashboard();
    if(window.innerWidth<=820)el('sidebar').classList.remove('open');
    applySidebarState();
  }));
  el('moduleSearch').addEventListener('input',e=>renderNav(e.target.value));
  function applySidebarState(){
    const desktop=window.innerWidth>820;
    const sidebar=el('sidebar');
    const toggle=el('mobileMenu');
    appShell.classList.toggle('sidebar-collapsed',desktop&&Boolean(state.sidebarCollapsed));
    if(desktop)sidebar.classList.remove('open');
    const expanded=desktop?!state.sidebarCollapsed:sidebar.classList.contains('open');
    toggle.setAttribute('aria-expanded',String(expanded));
    toggle.setAttribute('aria-label',t(expanded?'closeNavigation':'openNavigation'));
    toggle.title=t(expanded?'closeNavigation':'openNavigation');
    toggle.textContent=expanded?'‹':'☰';
    activeNotebookReader?.refreshLayout?.(260);
  }
  el('mobileMenu').onclick=()=>{
    if(window.innerWidth<=820)el('sidebar').classList.toggle('open');
    else{state.sidebarCollapsed=!state.sidebarCollapsed;saveState();}
    applySidebarState();
  };
  window.addEventListener('resize',applySidebarState);
  languageSelect.onchange=()=>changeLanguage(languageSelect.value);
  el('themeToggle').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';applyTheme();saveState();};
  el('courseHome').onclick=renderCourseCatalog;
  el('resetProgress').onclick=()=>{if(confirm(t('resetWarning'))){localStorage.removeItem(STORE_KEY);state=defaultState();COURSE=courseForLanguage(state.language);applyStaticTranslations();applyTheme();renderNav();renderDashboard();updateReviewBadge();updateTopProgress();}};

  el('exportProgress').onclick=()=>{const payload={app:'cloud-certification-study-platform',exportedAt:new Date().toISOString(),state};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`cloud-study-progress-${new Date().toISOString().slice(0,10)}.json`;link.click();URL.revokeObjectURL(link.href);};
  el('importProgress').onclick=()=>el('importProgressFile').click();
  el('importProgressFile').onchange=async event=>{const file=event.target.files?.[0];if(!file)return;try{const payload=JSON.parse(await file.text());const imported=payload?.state||payload;if(!imported||typeof imported!=='object'||Array.isArray(imported)||!['pt','en','es'].includes(imported.language||'pt')||typeof imported.modules!=='object')throw new Error('invalid');if(!confirm(t('importWarning')))return;await loadLanguagePack(imported.language||'pt');state={...defaultState(),...imported,version:STATE_VERSION,exams:{...defaultState().exams,...(imported.exams||{})},notebooks:{...defaultState().notebooks,...(imported.notebooks||{}),pages:{...(imported.notebooks?.pages||{})},annotations:{...(imported.notebooks?.annotations||{})}}};COURSE=courseForLanguage(state.language);saveState();applyStaticTranslations();applyTheme();renderDashboard();}catch{alert(t('invalidImport'));}finally{event.target.value='';}};

  function applyTheme(){document.body.classList.toggle('dark',state.theme==='dark');}

  async function initializeApp(){
    if(activeCourseId){
      try{await loadLanguagePack(state.language);}catch{state.language='pt';}
      COURSE=courseForLanguage(state.language);
      syncCourseIdentity();applyStaticTranslations();applyTheme();renderNav();updateTopProgress();updateReviewBadge();renderDashboard();
    }else{applyStaticTranslations();applyTheme();renderCourseCatalog();}
  }
  initializeApp();
})();
