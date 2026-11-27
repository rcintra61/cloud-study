(() => {
  const NOTEBOOKS = [
    { id:'01', title:'Fundamentos da AWS', pages:51, file:'SAA-C03_Modulo_01_Fundamentos_AWS_Caderno_Visual.pdf' },
    { id:'02', title:'Infraestrutura Global e Redes', pages:47, file:'SAA-C03_Modulo_02_Infraestrutura_Global_e_Redes_Caderno_Visual.pdf' },
    { id:'03', title:'Princípios de Arquitetura e Well-Architected', pages:91, file:'SAA-C03_Modulo_03_Principios_Arquitetura_Well_Architected_Caderno_Visual.pdf' },
    { id:'04', title:'IAM - Fundamentos', pages:33, file:'SAA-C03_Modulo_04_IAM_Caderno_Didatico.pdf' },
    { id:'05', title:'IAM Avançado', pages:54, file:'SAA-C03_Modulo_05_IAM_Avancado_Caderno_Visual.pdf' },
    { id:'06', title:'Organizations e ambientes multi-conta', pages:57, file:'SAA-C03_Modulo_06_Organizations_Ambientes_Multiconta_Caderno_Visual.pdf' },
    { id:'07', title:'Federação e Identidade', pages:46, file:'SAA-C03_Modulo_07_Federacao_e_Identidade_Caderno_Visual.pdf' },
    { id:'08', title:'Criptografia e AWS KMS', pages:74, file:'SAA-C03_Modulo_08_Criptografia_e_AWS_KMS_Caderno_Visual.pdf' },
    { id:'09', title:'Secrets e Credenciais', pages:46, file:'SAA-C03_Modulo_09_Secrets_e_Credenciais_Caderno_Visual.pdf' },
    { id:'10', title:'Serviços de Segurança', pages:103, file:'SAA-C03_Modulo_10_Servicos_de_Seguranca_Caderno_Visual.pdf' },
    { id:'11', title:'VPC - Fundamentos', pages:59, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_11_VPC_Fundamentos_Caderno_Visual_Revisado.pdf' },
    { id:'12', title:'Security Groups e NACLs', pages:59, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_12_Security_Groups_e_NACLs_Caderno_Visual_Revisado.pdf' },
    { id:'13', title:'Internet, NAT e Egress', pages:89, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_13_Internet_NAT_e_Egress_Caderno_Visual_Revisado.pdf' },
    { id:'14', title:'Conectividade de VPC', pages:69, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_14_Conectividade_de_VPC_Caderno_Visual_Revisado.pdf' },
    { id:'15', title:'Redes híbridas', pages:76, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_15_Redes_Hibridas_Caderno_Visual_Revisado.pdf' },
    { id:'16', title:'EC2 - Fundamentos', pages:85, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_16_EC2_Fundamentos_Caderno_Visual_Revisado.pdf' },
    { id:'17', title:'EBS e Instance Store', pages:63, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_17_EBS_e_Instance_Store_Caderno_Visual_Revisado.pdf' },
    { id:'18', title:'EC2 - Modelos de compra', pages:75, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_18_EC2_Modelos_de_Compra_Caderno_Visual_Revisado.pdf' },
    { id:'19', title:'Auto Scaling', pages:71, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_19_Auto_Scaling_Caderno_Visual_Revisado.pdf' },
    { id:'20', title:'Elastic Load Balancing', pages:84, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_20_Elastic_Load_Balancing_Caderno_Visual_Revisado.pdf' },
    { id:'21', title:'Arquiteturas Multi-AZ', pages:71, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_21_Arquiteturas_Multi_AZ_Caderno_Visual_Revisado.pdf' },
    { id:'22', title:'Amazon S3 - Fundamentos', pages:59, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_22_Amazon_S3_Fundamentos_Caderno_Visual_Revisado.pdf' },
    { id:'23', title:'Amazon S3 - Avançado', pages:116, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_23_Amazon_S3_Avancado_Caderno_Visual_Revisado.pdf' },
    { id:'24', title:'Amazon EFS e Amazon FSx', pages:110, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_24_EFS_e_FSx_Caderno_Visual_Revisado.pdf' },
    { id:'25', title:'Amazon RDS', pages:102, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_25_Amazon_RDS_Caderno_Visual_Revisado.pdf' },
    { id:'26', title:'Amazon Aurora', pages:79, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_26_Amazon_Aurora_Caderno_Visual_Revisado.pdf' },
    { id:'27', title:'Amazon DynamoDB', pages:76, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_27_Amazon_DynamoDB_Caderno_Visual_Revisado.pdf' },
    { id:'28', title:'Amazon ElastiCache e Caching', pages:69, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_28_ElastiCache_e_Caching_Caderno_Visual_Revisado.pdf' },
    { id:'29', title:'Bancos de Dados Especializados', pages:74, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_29_Bancos_de_Dados_Especializados_Caderno_Visual_Revisado.pdf' },
    { id:'30', title:'AWS Lambda', pages:75, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_30_AWS_Lambda_Caderno_Visual_Revisado.pdf' },
    { id:'31', title:'Amazon API Gateway', pages:69, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_31_Amazon_API_Gateway_Caderno_Visual_Revisado.pdf' },
    { id:'32', title:'Amazon SQS', pages:118, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_32_Amazon_SQS_Caderno_Visual_Revisado.pdf' },
    { id:'33', title:'Amazon SNS', pages:58, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_33_Amazon_SNS_Caderno_Visual_Revisado.pdf' },
    { id:'34', title:'Amazon EventBridge', pages:50, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_34_Amazon_EventBridge_Caderno_Visual_Revisado.pdf' },
    { id:'35', title:'AWS Step Functions', pages:45, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_35_AWS_Step_Functions_Caderno_Visual_Revisado.pdf' },
    { id:'36', title:'Amazon ECS, EKS e AWS Fargate', pages:74, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_36_ECS_EKS_Fargate_Caderno_Visual_Revisado.pdf' },
    { id:'37', title:'Amazon Route 53', pages:61, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_37_Amazon_Route_53_Caderno_Visual_Revisado.pdf' },
    { id:'38', title:'CloudFront e Global Accelerator', pages:134, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_38_CloudFront_Global_Accelerator_Caderno_Visual_Revisado.pdf' },
    { id:'39', title:'Migração de Workloads e Bancos', pages:63, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_39_Migracao_Workloads_e_Bancos_Caderno_Visual_Revisado.pdf' },
    { id:'40', title:'Transferência de Dados', pages:89, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_40_Transferencia_de_Dados_Caderno_Visual_Revisado.pdf' },
    { id:'41', title:'Analytics e Data Lakes', pages:113, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_41_Analytics_e_Data_Lakes_Caderno_Visual_Revisado.pdf' },
    { id:'42', title:'Monitoramento, Auditoria e Governança', pages:81, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_42_Monitoramento_Auditoria_Governanca_Caderno_Visual_Revisado.pdf' },
    { id:'43', title:'Infraestrutura como Código e Operações', pages:62, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_43_Infraestrutura_como_Codigo_e_Operacoes_Caderno_Visual_Revisado.pdf' },
    { id:'44', title:'Recuperação de Desastres', pages:58, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_44_Recuperacao_de_Desastres_Caderno_Visual_Revisado.pdf' },
    { id:'45', title:'Otimização de Custos', pages:68, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_45_Otimizacao_de_Custos_Caderno_Visual_Revisado.pdf' },
    { id:'46', title:'Padrões Web e Serverless', pages:58, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_46_Padroes_Web_e_Serverless_Caderno_Visual_Revisado.pdf' },
    { id:'47', title:'Padrões Híbridos e de Dados', pages:66, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_47_Padroes_Hibridos_e_Dados_Caderno_Visual_Revisado.pdf' },
    { id:'48', title:'Revisão Geral AWS SAA-C03', pages:169, url:'output/pdf/notebooks-revisados/SAA-C03_Modulo_48_Revisao_Geral_AWS_SAA_C03_Caderno_Visual_Revisado.pdf' }
  ];

  const COLORS = {
    yellow: { fill:'rgba(255, 221, 64, .38)', edge:'#d6a900' },
    green: { fill:'rgba(74, 222, 128, .30)', edge:'#16a34a' },
    pink: { fill:'rgba(244, 114, 182, .30)', edge:'#db2777' },
    blue: { fill:'rgba(96, 165, 250, .30)', edge:'#2563eb' }
  };

  let pdfJsPromise;
  function loadPdfJs() {
    if (!pdfJsPromise) {
      pdfJsPromise = import('./vendor/pdfjs/pdf.min.mjs').then(pdfjs => {
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs', document.baseURI).href;
        return pdfjs;
      });
    }
    return pdfJsPromise;
  }

  function notebookState(state) {
    if (!state.notebooks || typeof state.notebooks !== 'object') state.notebooks = {};
    if (!state.notebooks.pages || typeof state.notebooks.pages !== 'object') state.notebooks.pages = {};
    if (!state.notebooks.annotations || typeof state.notebooks.annotations !== 'object') state.notebooks.annotations = {};
    return state.notebooks;
  }

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function annotationId() { return `mark-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
  const POMODORO_DEFAULTS = { focus:25, short:5, long:15, longEvery:4, autoStartBreaks:false, autoStartFocus:false, sound:true };

  class NotebookReader {
    constructor({ container, state, saveState, t, escapeHtml, catalog = NOTEBOOKS, fixedPageSize = false }) {
      this.fixedPageSize = fixedPageSize;
      this.catalog = catalog;
      this.container = container;
      this.state = state;
      this.saveState = saveState;
      this.t = t;
      this.escapeHtml = escapeHtml;
      this.store = notebookState(state);
      this.notebook = this.catalog.find(item => item.id === this.store.lastNotebookId) || this.catalog[0];
      this.pageNumber = clamp(Number(this.store.pages[this.notebook.id]) || 1, 1, this.notebook.pages);
      this.zoom = 1;
      this.compact = !this.fixedPageSize && this.store.compact !== false;
      this.marking = false;
      this.color = this.store.color && COLORS[this.store.color] ? this.store.color : 'yellow';
      this.pdfDocument = null;
      this.renderSequence = 0;
      this.renderTimer = null;
      this.noteCloseTimer = null;
      this.activeAnnotation = null;
      this.notePinned = false;
      this.destroyed = false;
      this.pomodoroTimer = null;
      this.focusFallback = false;
      this.initializePomodoro();
      this.boundKeydown = event => this.onKeydown(event);
      this.boundResize = () => this.refreshLayout(160);
      this.boundFullscreen = () => this.handleFullscreenChange();
    }

    async mount() {
      this.container.innerHTML = this.template();
      this.cacheElements();
      this.bindEvents();
      this.renderShelf();
      window.addEventListener('keydown', this.boundKeydown);
      window.addEventListener('resize', this.boundResize);
      document.addEventListener('fullscreenchange', this.boundFullscreen);
      this.startPomodoroTicker();
      await this.loadNotebook(this.notebook.id);
    }

    destroy() {
      this.destroyed = true;
      this.renderSequence += 1;
      clearTimeout(this.renderTimer);
      clearTimeout(this.noteCloseTimer);
      clearTimeout(this.noteSaveTimer);
      clearInterval(this.pomodoroTimer);
      window.removeEventListener('keydown', this.boundKeydown);
      window.removeEventListener('resize', this.boundResize);
      document.removeEventListener('fullscreenchange', this.boundFullscreen);
      this.exitFocusMode();
      document.title = 'Cloud Certification Study Platform';
      this.pdfDocument?.destroy?.();
    }

    refreshLayout(delay = 240) {
      if (this.destroyed || !this.pdfDocument) return;
      clearTimeout(this.renderTimer);
      this.renderTimer = setTimeout(() => this.renderPage(), delay);
    }

    template() {
      return `
        <div class="notebook-library">
          <aside class="notebook-shelf" aria-label="${this.escapeHtml(this.t('notebookCollection'))}">
            <div class="notebook-shelf-heading">
              <span>${this.escapeHtml(this.t('notebookEyebrow'))}</span>
              <h1>${this.escapeHtml(this.t('notebooks'))}</h1>
              <p>${this.escapeHtml(this.t('notebookShelfText'))}</p>
            </div>
            <div id="notebookShelfList" class="notebook-shelf-list"></div>
          </aside>

          <section class="notebook-reader" aria-live="polite">
            <header class="notebook-reader-header">
              <div class="notebook-reader-title">
                <span id="notebookModuleLabel"></span>
                <h2 id="notebookTitle"></h2>
              </div>
              <div class="notebook-tools" aria-label="${this.escapeHtml(this.t('notebookTools'))}">
                <button class="notebook-tool" id="notebookCompact" type="button" ${this.fixedPageSize?'hidden disabled':''} aria-pressed="${this.compact}">${this.compact ? '↕' : '□'} <span>${this.escapeHtml(this.t(this.compact ? 'compactPage' : 'fullPage'))}</span></button>
                <button class="notebook-tool" id="notebookZoomOut" type="button" title="${this.escapeHtml(this.t('zoomOut'))}">−</button>
                <span class="notebook-zoom" id="notebookZoomValue">100%</span>
                <button class="notebook-tool" id="notebookZoomIn" type="button" title="${this.escapeHtml(this.t('zoomIn'))}">+</button>
                <button class="notebook-tool notebook-highlight-tool" id="notebookHighlight" type="button" aria-pressed="false">✎ <span>${this.escapeHtml(this.t('highlight'))}</span></button>
                <label class="notebook-color-picker" title="${this.escapeHtml(this.t('highlightColor'))}">
                  <span class="sr-only">${this.escapeHtml(this.t('highlightColor'))}</span>
                  <select id="notebookColor" aria-label="${this.escapeHtml(this.t('highlightColor'))}">
                    <option value="yellow">${this.escapeHtml(this.t('colorYellow'))}</option>
                    <option value="green">${this.escapeHtml(this.t('colorGreen'))}</option>
                    <option value="pink">${this.escapeHtml(this.t('colorPink'))}</option>
                    <option value="blue">${this.escapeHtml(this.t('colorBlue'))}</option>
                  </select>
                </label>
                <button class="notebook-tool notebook-pomodoro-toggle" id="notebookPomodoroToggle" type="button" aria-expanded="false" title="${this.escapeHtml(this.t('pomodoro'))}"><span aria-hidden="true">◷</span> <b id="notebookPomodoroMini">25:00</b></button>
                <button class="notebook-tool notebook-fullscreen-tool" id="notebookFullscreen" type="button" aria-pressed="false" title="${this.escapeHtml(this.t('enterFullscreen'))}"><span aria-hidden="true">⛶</span> <span>${this.escapeHtml(this.t('focusMode'))}</span></button>
              </div>
            </header>

            <section class="notebook-pomodoro" id="notebookPomodoro" hidden aria-label="${this.escapeHtml(this.t('pomodoro'))}">
              <div class="notebook-pomodoro-heading">
                <div><span>${this.escapeHtml(this.t('focusTimer'))}</span><strong>${this.escapeHtml(this.t('pomodoro'))}</strong></div>
                <button type="button" id="notebookPomodoroClose" aria-label="${this.escapeHtml(this.t('close'))}">×</button>
              </div>
              <div class="notebook-pomodoro-clock">
                <span id="notebookPomodoroPhase"></span>
                <strong id="notebookPomodoroTime">25:00</strong>
                <small id="notebookPomodoroCycles"></small>
              </div>
              <div class="notebook-pomodoro-actions">
                <button type="button" class="btn btn-primary" id="notebookPomodoroStart"></button>
                <button type="button" class="btn btn-light" id="notebookPomodoroReset">${this.escapeHtml(this.t('resetTimer'))}</button>
                <button type="button" class="btn btn-light" id="notebookPomodoroSkip">${this.escapeHtml(this.t('skipPhase'))}</button>
              </div>
              <details class="notebook-pomodoro-settings">
                <summary>${this.escapeHtml(this.t('customizeTimer'))}</summary>
                <div class="notebook-pomodoro-grid">
                  <label>${this.escapeHtml(this.t('focusMinutes'))}<input id="pomodoroFocus" type="number" min="1" max="120" /></label>
                  <label>${this.escapeHtml(this.t('shortBreakMinutes'))}<input id="pomodoroShort" type="number" min="1" max="60" /></label>
                  <label>${this.escapeHtml(this.t('longBreakMinutes'))}<input id="pomodoroLong" type="number" min="1" max="90" /></label>
                  <label>${this.escapeHtml(this.t('longBreakEvery'))}<input id="pomodoroLongEvery" type="number" min="2" max="12" /></label>
                </div>
                <label class="notebook-pomodoro-check"><input id="pomodoroAutoBreak" type="checkbox" /> ${this.escapeHtml(this.t('autoStartBreaks'))}</label>
                <label class="notebook-pomodoro-check"><input id="pomodoroAutoFocus" type="checkbox" /> ${this.escapeHtml(this.t('autoStartFocus'))}</label>
                <label class="notebook-pomodoro-check"><input id="pomodoroSound" type="checkbox" /> ${this.escapeHtml(this.t('timerSound'))}</label>
                <button type="button" class="btn btn-light notebook-pomodoro-save" id="notebookPomodoroSave">${this.escapeHtml(this.t('saveSettings'))}</button>
              </details>
            </section>

            <div class="notebook-reader-workspace">
              <button class="notebook-turn notebook-turn-prev" id="notebookPrev" type="button" aria-label="${this.escapeHtml(this.t('previousPage'))}">‹</button>
              <div class="notebook-page-area">
                <div class="notebook-page-loading" id="notebookLoading">${this.escapeHtml(this.t('loadingNotebook'))}</div>
                <div class="notebook-page-shell ${this.compact ? 'is-compact' : ''}" id="notebookPageShell">
                  <canvas id="notebookCanvas" aria-label="${this.escapeHtml(this.t('notebookPage'))}"></canvas>
                  <div class="notebook-annotation-layer" id="notebookAnnotationLayer"></div>
                </div>
                <p class="notebook-reader-hint" id="notebookReaderHint">${this.escapeHtml(this.t('notebookReaderHint'))}</p>
              </div>
              <button class="notebook-turn notebook-turn-next" id="notebookNext" type="button" aria-label="${this.escapeHtml(this.t('nextPage'))}">›</button>

              <aside class="notebook-note-panel" id="notebookNotePanel" hidden>
                <div class="notebook-note-heading">
                  <div><span>${this.escapeHtml(this.t('pageNote'))}</span><strong id="notebookNoteLocation"></strong></div>
                  <button type="button" id="notebookNoteClose" aria-label="${this.escapeHtml(this.t('close'))}">×</button>
                </div>
                <textarea id="notebookNoteText" placeholder="${this.escapeHtml(this.t('notebookNotePlaceholder'))}"></textarea>
                <div class="notebook-note-actions">
                  <span id="notebookNoteStatus">${this.escapeHtml(this.t('saved'))}</span>
                  <button type="button" id="notebookDeleteMark">${this.escapeHtml(this.t('deleteHighlight'))}</button>
                </div>
              </aside>
            </div>

            <footer class="notebook-reader-footer">
              <div class="notebook-page-control">
                <label for="notebookPageInput">${this.escapeHtml(this.t('page'))}</label>
                <input id="notebookPageInput" type="number" min="1" value="1" inputmode="numeric" />
                <span>/ <b id="notebookPageTotal">1</b></span>
                <span class="notebook-page-context" id="notebookPageContext"></span>
              </div>
              <div class="notebook-page-progress" aria-hidden="true"><i id="notebookPageProgress"></i></div>
              <span class="notebook-mark-count" id="notebookMarkCount"></span>
            </footer>
          </section>
        </div>`;
    }

    cacheElements() {
      const byId = id => this.container.querySelector(`#${id}`);
      this.shelf = byId('notebookShelfList');
      this.moduleLabel = byId('notebookModuleLabel');
      this.title = byId('notebookTitle');
      this.loading = byId('notebookLoading');
      this.shell = byId('notebookPageShell');
      this.canvas = byId('notebookCanvas');
      this.layer = byId('notebookAnnotationLayer');
      this.hint = byId('notebookReaderHint');
      this.prev = byId('notebookPrev');
      this.next = byId('notebookNext');
      this.compactButton = byId('notebookCompact');
      this.zoomOut = byId('notebookZoomOut');
      this.zoomIn = byId('notebookZoomIn');
      this.zoomValue = byId('notebookZoomValue');
      this.highlightButton = byId('notebookHighlight');
      this.colorSelect = byId('notebookColor');
      this.pageInput = byId('notebookPageInput');
      this.pageTotal = byId('notebookPageTotal');
      this.pageContext = byId('notebookPageContext');
      this.pageProgress = byId('notebookPageProgress');
      this.markCount = byId('notebookMarkCount');
      this.notePanel = byId('notebookNotePanel');
      this.noteLocation = byId('notebookNoteLocation');
      this.noteText = byId('notebookNoteText');
      this.noteStatus = byId('notebookNoteStatus');
      this.noteClose = byId('notebookNoteClose');
      this.deleteMark = byId('notebookDeleteMark');
      this.reader = this.container.querySelector('.notebook-reader');
      this.workspace = this.container.querySelector('.notebook-reader-workspace');
      this.pageArea = this.container.querySelector('.notebook-page-area');
      this.fullscreenButton = byId('notebookFullscreen');
      this.pomodoroToggle = byId('notebookPomodoroToggle');
      this.pomodoroMini = byId('notebookPomodoroMini');
      this.pomodoroPanel = byId('notebookPomodoro');
      this.pomodoroClose = byId('notebookPomodoroClose');
      this.pomodoroPhase = byId('notebookPomodoroPhase');
      this.pomodoroTime = byId('notebookPomodoroTime');
      this.pomodoroCycles = byId('notebookPomodoroCycles');
      this.pomodoroStart = byId('notebookPomodoroStart');
      this.pomodoroReset = byId('notebookPomodoroReset');
      this.pomodoroSkip = byId('notebookPomodoroSkip');
      this.pomodoroSave = byId('notebookPomodoroSave');
      this.pomodoroFocus = byId('pomodoroFocus');
      this.pomodoroShort = byId('pomodoroShort');
      this.pomodoroLong = byId('pomodoroLong');
      this.pomodoroLongEvery = byId('pomodoroLongEvery');
      this.pomodoroAutoBreak = byId('pomodoroAutoBreak');
      this.pomodoroAutoFocus = byId('pomodoroAutoFocus');
      this.pomodoroSound = byId('pomodoroSound');
    }

    bindEvents() {
      this.prev.onclick = () => this.turnPage(-1);
      this.next.onclick = () => this.turnPage(1);
      this.pageInput.onchange = () => this.goToPage(Number(this.pageInput.value));
      this.pageInput.onkeydown = event => { if (event.key === 'Enter') { this.goToPage(Number(this.pageInput.value)); this.pageInput.blur(); } };
      this.compactButton.onclick = () => {
        if(this.fixedPageSize)return;
        this.compact = !this.compact;
        this.store.compact = this.compact;
        this.compactButton.setAttribute('aria-pressed', String(this.compact));
        this.compactButton.innerHTML = `${this.compact ? '↕' : '□'} <span>${this.escapeHtml(this.t(this.compact ? 'compactPage' : 'fullPage'))}</span>`;
        this.shell.classList.toggle('is-compact', this.compact);
        this.saveState();
        this.renderPage();
      };
      this.zoomOut.onclick = () => this.setZoom(this.zoom - .1);
      this.zoomIn.onclick = () => this.setZoom(this.zoom + .1);
      this.highlightButton.onclick = () => this.setMarking(!this.marking);
      this.colorSelect.value = this.color;
      this.colorSelect.onchange = () => { this.color = this.colorSelect.value; this.store.color = this.color; this.saveState(); };
      this.noteClose.onclick = () => this.closeNote();
      this.noteText.onfocus = () => { this.notePinned = true; clearTimeout(this.noteCloseTimer); };
      this.noteText.oninput = () => this.updateActiveNote(this.noteText.value);
      this.notePanel.onmouseenter = () => clearTimeout(this.noteCloseTimer);
      this.notePanel.onmouseleave = () => { if (!this.notePinned) this.scheduleNoteClose(); };
      this.deleteMark.onclick = () => this.deleteActiveAnnotation();
      this.fullscreenButton.onclick = () => this.toggleFocusMode();
      this.pomodoroToggle.onclick = () => this.togglePomodoroPanel();
      this.pomodoroClose.onclick = () => this.togglePomodoroPanel(false);
      this.pomodoroStart.onclick = () => this.togglePomodoro();
      this.pomodoroReset.onclick = () => this.resetPomodoro();
      this.pomodoroSkip.onclick = () => this.completePomodoroPhase(true);
      this.pomodoroSave.onclick = () => this.savePomodoroSettings();
      this.fillPomodoroSettings();
      this.updatePomodoroDisplay();
      this.bindDrawing();
    }

    initializePomodoro() {
      const saved = this.store.pomodoro && typeof this.store.pomodoro === 'object' ? this.store.pomodoro : {};
      const settings = { ...POMODORO_DEFAULTS, ...(saved.settings || {}) };
      ['focus','short','long','longEvery'].forEach(key => {
        settings[key] = clamp(Number(settings[key]) || POMODORO_DEFAULTS[key], 1, key === 'focus' ? 120 : key === 'longEvery' ? 12 : 90);
      });
      this.pomodoro = this.store.pomodoro = {
        settings,
        phase:['focus','short','long'].includes(saved.phase) ? saved.phase : 'focus',
        remaining:Math.max(1, Number(saved.remaining) || settings.focus * 60),
        running:Boolean(saved.running && Number(saved.endsAt)),
        endsAt:Number(saved.endsAt) || null,
        completedFocus:Math.max(0, Number(saved.completedFocus) || 0)
      };
    }

    pomodoroDuration(phase = this.pomodoro.phase) {
      const key = phase === 'focus' ? 'focus' : phase === 'long' ? 'long' : 'short';
      return this.pomodoro.settings[key] * 60;
    }

    startPomodoroTicker() {
      clearInterval(this.pomodoroTimer);
      this.tickPomodoro();
      this.pomodoroTimer = setInterval(() => this.tickPomodoro(), 250);
    }

    tickPomodoro() {
      if (!this.pomodoro.running) return this.updatePomodoroDisplay();
      this.pomodoro.remaining = Math.max(0, Math.ceil((this.pomodoro.endsAt - Date.now()) / 1000));
      if (this.pomodoro.remaining <= 0) this.completePomodoroPhase(false);
      else this.updatePomodoroDisplay();
    }

    togglePomodoro() {
      if (this.pomodoro.running) {
        this.pomodoro.remaining = Math.max(1, Math.ceil((this.pomodoro.endsAt - Date.now()) / 1000));
        this.pomodoro.running = false;
        this.pomodoro.endsAt = null;
      } else {
        this.pomodoro.running = true;
        this.pomodoro.endsAt = Date.now() + this.pomodoro.remaining * 1000;
      }
      this.saveState();
      this.updatePomodoroDisplay();
    }

    resetPomodoro() {
      this.pomodoro.running = false;
      this.pomodoro.endsAt = null;
      this.pomodoro.remaining = this.pomodoroDuration();
      this.saveState();
      this.updatePomodoroDisplay();
    }

    completePomodoroPhase(skipped = false) {
      const finishedFocus = this.pomodoro.phase === 'focus';
      if (finishedFocus && !skipped) this.pomodoro.completedFocus += 1;
      if (finishedFocus) {
        const useLong = !skipped && this.pomodoro.completedFocus > 0 && this.pomodoro.completedFocus % this.pomodoro.settings.longEvery === 0;
        this.pomodoro.phase = useLong ? 'long' : 'short';
      } else {
        this.pomodoro.phase = 'focus';
      }
      const autoStart = this.pomodoro.phase === 'focus' ? this.pomodoro.settings.autoStartFocus : this.pomodoro.settings.autoStartBreaks;
      this.pomodoro.remaining = this.pomodoroDuration();
      this.pomodoro.running = Boolean(autoStart);
      this.pomodoro.endsAt = autoStart ? Date.now() + this.pomodoro.remaining * 1000 : null;
      if (!skipped) this.playPomodoroSound();
      this.saveState();
      this.updatePomodoroDisplay();
    }

    playPomodoroSound() {
      if (!this.pomodoro.settings.sound) return;
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const context = new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(740, context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1040, context.currentTime + .18);
        gain.gain.setValueAtTime(.0001, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(.16, context.currentTime + .02);
        gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .32);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + .34);
        oscillator.onended = () => context.close();
      } catch {}
    }

    fillPomodoroSettings() {
      const settings = this.pomodoro.settings;
      this.pomodoroFocus.value = settings.focus;
      this.pomodoroShort.value = settings.short;
      this.pomodoroLong.value = settings.long;
      this.pomodoroLongEvery.value = settings.longEvery;
      this.pomodoroAutoBreak.checked = settings.autoStartBreaks;
      this.pomodoroAutoFocus.checked = settings.autoStartFocus;
      this.pomodoroSound.checked = settings.sound;
    }

    savePomodoroSettings() {
      const previousDuration = this.pomodoroDuration();
      Object.assign(this.pomodoro.settings, {
        focus:clamp(Number(this.pomodoroFocus.value) || 25, 1, 120),
        short:clamp(Number(this.pomodoroShort.value) || 5, 1, 60),
        long:clamp(Number(this.pomodoroLong.value) || 15, 1, 90),
        longEvery:clamp(Number(this.pomodoroLongEvery.value) || 4, 2, 12),
        autoStartBreaks:this.pomodoroAutoBreak.checked,
        autoStartFocus:this.pomodoroAutoFocus.checked,
        sound:this.pomodoroSound.checked
      });
      if (!this.pomodoro.running && this.pomodoro.remaining === previousDuration) this.pomodoro.remaining = this.pomodoroDuration();
      this.fillPomodoroSettings();
      this.saveState();
      this.updatePomodoroDisplay();
      this.pomodoroSave.textContent = this.t('settingsSaved');
      setTimeout(() => { if (!this.destroyed) this.pomodoroSave.textContent = this.t('saveSettings'); }, 1200);
    }

    togglePomodoroPanel(force) {
      const open = typeof force === 'boolean' ? force : this.pomodoroPanel.hidden;
      this.pomodoroPanel.hidden = !open;
      this.pomodoroToggle.setAttribute('aria-expanded', String(open));
      if (open) this.updatePomodoroDisplay();
    }

    updatePomodoroDisplay() {
      if (!this.pomodoroMini) return;
      const remaining = Math.max(0, Math.round(this.pomodoro.remaining));
      const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
      const seconds = String(remaining % 60).padStart(2, '0');
      const time = `${minutes}:${seconds}`;
      const phaseKey = this.pomodoro.phase === 'focus' ? 'focusSession' : this.pomodoro.phase === 'long' ? 'longBreak' : 'shortBreak';
      this.pomodoroMini.textContent = time;
      this.pomodoroTime.textContent = time;
      this.pomodoroPhase.textContent = this.t(phaseKey);
      this.pomodoroCycles.textContent = this.t('completedPomodoros', { count:this.pomodoro.completedFocus });
      this.pomodoroStart.textContent = this.t(this.pomodoro.running ? 'pauseTimer' : 'startTimer');
      this.pomodoroToggle.classList.toggle('is-running', this.pomodoro.running);
      document.title = this.pomodoro.running ? `${time} · ${this.t(phaseKey)}` : `${this.notebook.courseCode || 'SAA-C03'} · Cloud Certification Study Platform`;
    }

    async toggleFocusMode() {
      const active = document.fullscreenElement === this.reader || this.focusFallback;
      if (active) return this.exitFocusMode();
      try {
        if (!this.reader.requestFullscreen) throw new Error('Fullscreen API unavailable');
        await this.reader.requestFullscreen();
      } catch {
        this.focusFallback = true;
        document.body.classList.add('notebook-focus-fallback');
        this.reader.classList.add('is-focus-mode');
        this.handleFullscreenChange();
      }
    }

    async exitFocusMode() {
      if (document.fullscreenElement === this.reader) {
        try { await document.exitFullscreen(); } catch {}
      }
      this.focusFallback = false;
      document.body.classList.remove('notebook-focus-fallback');
      this.reader?.classList.remove('is-focus-mode');
      this.handleFullscreenChange();
    }

    handleFullscreenChange() {
      if (!this.fullscreenButton) return;
      const active = document.fullscreenElement === this.reader || this.focusFallback;
      this.reader.classList.toggle('is-focus-mode', active);
      this.fullscreenButton.setAttribute('aria-pressed', String(active));
      this.fullscreenButton.title = this.t(active ? 'exitFullscreen' : 'enterFullscreen');
      this.fullscreenButton.innerHTML = `<span aria-hidden="true">${active ? '⛶' : '⛶'}</span> <span>${this.escapeHtml(this.t(active ? 'exitFocusMode' : 'focusMode'))}</span>`;
      if (active && this.workspace) {
        this.workspace.scrollTop = 0;
        if (this.pageArea) this.pageArea.scrollTop = 0;
        requestAnimationFrame(() => { if (this.workspace) this.workspace.scrollTop = 0; });
        setTimeout(() => {
          if (!this.destroyed && this.workspace) this.workspace.scrollTop = 0;
          if (!this.destroyed && this.pageArea) this.pageArea.scrollTop = 0;
          if (!this.destroyed && this.shell) this.shell.scrollIntoView({ block:'start', inline:'center' });
        }, 420);
      }
      this.refreshLayout(80);
    }

    renderShelf() {
      this.shelf.innerHTML = this.catalog.map(item => {
        const page = clamp(Number(this.store.pages[item.id]) || 1, 1, item.pages);
        const progress = Math.round(page / item.pages * 100);
        return `<button class="notebook-spine ${item.id === this.notebook.id ? 'active' : ''}" type="button" data-notebook-id="${item.id}">
          <span class="notebook-spine-number">${this.escapeHtml(item.moduleId || item.id)}</span>
          <span class="notebook-spine-copy"><strong>${this.escapeHtml(item.title)}</strong><small>${page}/${item.pages} ${this.escapeHtml(this.t('pages'))}</small><i><b style="width:${progress}%"></b></i></span>
        </button>`;
      }).join('');
      this.shelf.querySelectorAll('[data-notebook-id]').forEach(button => {
        button.onclick = () => this.loadNotebook(button.dataset.notebookId);
      });
    }

    async loadNotebook(id) {
      const selected = this.catalog.find(item => item.id === id);
      if (!selected) return;
      const sequence = ++this.renderSequence;
      this.loading.hidden = false;
      this.closeNote();
      this.pdfDocument?.destroy?.();
      this.pdfDocument = null;
      this.notebook = selected;
      this.pageNumber = clamp(Number(this.store.pages[selected.id]) || 1, 1, selected.pages);
      this.store.lastNotebookId = selected.id;
      this.saveState();
      this.renderShelf();
      this.updateReaderChrome();
      try {
        const pdfjs = await loadPdfJs();
        const task = pdfjs.getDocument({ url:selected.url || `notebooks/${selected.file}` });
        const document = await task.promise;
        if (this.destroyed || sequence !== this.renderSequence) { document.destroy(); return; }
        this.pdfDocument = document;
        this.notebook.pages = document.numPages;
        this.pageNumber = clamp(this.pageNumber, 1, document.numPages);
        await this.renderPage();
      } catch (error) {
        if (sequence !== this.renderSequence) return;
        this.loading.hidden = false;
        this.loading.textContent = this.t('notebookLoadError');
        console.error(error);
      }
    }

    async renderPage() {
      if (!this.pdfDocument || this.destroyed) return;
      const sequence = ++this.renderSequence;
      this.loading.hidden = false;
      this.loading.textContent = this.t('loadingNotebook');
      this.closeNote();
      try {
        const page = await this.pdfDocument.getPage(this.pageNumber);
        if (sequence !== this.renderSequence) return;
        const baseViewport = page.getViewport({ scale:1 });
        const workspaceWidth = Math.max(100, this.shell.parentElement.clientWidth - 16);
        const availableWidth = Math.min(980, workspaceWidth);
        const focusMode = document.fullscreenElement === this.reader || this.focusFallback;
        const widthScale = Math.max(.1, availableWidth / baseViewport.width);
        const heightScale = focusMode
          ? Math.max(.35, (Math.max(320, window.innerHeight - 150)) / baseViewport.height)
          : widthScale;
        const cssScale = (focusMode ? Math.min(widthScale, heightScale) : widthScale) * this.zoom;
        const viewport = page.getViewport({ scale:cssScale });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({ scale:cssScale * pixelRatio });
        this.canvas.width = Math.ceil(renderViewport.width);
        this.canvas.height = Math.ceil(renderViewport.height);
        this.canvas.style.width = `${Math.round(viewport.width)}px`;
        this.canvas.style.height = `${Math.round(viewport.height)}px`;
        this.layer.style.width = `${Math.round(viewport.width)}px`;
        this.layer.style.height = `${Math.round(viewport.height)}px`;
        this.shell.style.width = `${Math.round(viewport.width)}px`;
        this.shell.dataset.fullHeight = String(Math.round(viewport.height));
        await page.render({ canvasContext:this.canvas.getContext('2d', { alpha:false }), viewport:renderViewport }).promise;
        if (sequence !== this.renderSequence) return;
        const compactHeight = await this.compactHeight(page, baseViewport, viewport);
        this.shell.style.height = `${Math.round(this.compact ? compactHeight : viewport.height)}px`;
        this.renderAnnotations();
        this.loading.hidden = true;
        this.store.pages[this.notebook.id] = this.pageNumber;
        this.saveState();
        this.renderShelf();
        this.updateReaderChrome();
      } catch (error) {
        if (sequence !== this.renderSequence) return;
        this.loading.hidden = false;
        this.loading.textContent = this.t('notebookPageError');
        console.error(error);
      }
    }

    async compactHeight(page, baseViewport, viewport) {
      if (!this.compact) return viewport.height;
      try {
        const content = await page.getTextContent();
        const bodyY = content.items
          .filter(item => String(item.str || '').trim())
          .map(item => Number(item.transform?.[5]))
          .filter(value => Number.isFinite(value) && value > 62);
        if (!bodyY.length) return viewport.height;
        const lowestBodyPoint = Math.min(...bodyY);
        const usedHeight = (baseViewport.height - lowestBodyPoint) * (viewport.height / baseViewport.height) + 64;
        return clamp(usedHeight, viewport.height * .62, viewport.height);
      } catch {
        return viewport.height;
      }
    }

    updateReaderChrome() {
      this.moduleLabel.textContent = `${this.t('module')} ${this.notebook.moduleId || this.notebook.id} · ${this.notebook.courseCode || 'SAA-C03'}`;
      this.title.textContent = this.notebook.title;
      this.pageInput.value = this.pageNumber;
      this.pageInput.max = this.notebook.pages;
      this.pageTotal.textContent = this.notebook.pages;
      const hasInsertedGlossary = Number(this.notebook.id) >= 11;
      if (hasInsertedGlossary) {
        const logicalPage = this.pageNumber === 1
          ? this.t('notebookCover')
          : this.pageNumber === 2
            ? this.t('notebookGlossary')
            : `${this.t('notebookPrintedPage')} ${this.pageNumber - 1}`;
        this.pageContext.textContent = `· ${logicalPage}`;
        this.pageContext.hidden = false;
      } else {
        this.pageContext.hidden = true;
      }
      this.pageProgress.style.width = `${Math.round(this.pageNumber / this.notebook.pages * 100)}%`;
      this.prev.disabled = this.pageNumber <= 1;
      this.next.disabled = this.pageNumber >= this.notebook.pages;
      this.zoomValue.textContent = `${Math.round(this.zoom * 100)}%`;
      this.hint.textContent = this.marking ? this.t('dragToHighlight') : this.t('notebookReaderHint');
      this.updateMarkCount();
    }

    pageAnnotations() {
      const byNotebook = this.store.annotations[this.notebook.id] || (this.store.annotations[this.notebook.id] = {});
      return byNotebook[this.pageNumber] || (byNotebook[this.pageNumber] = []);
    }

    renderAnnotations() {
      const annotations = this.pageAnnotations();
      this.layer.querySelectorAll('.notebook-highlight, .notebook-highlight-draft').forEach(node => node.remove());
      annotations.forEach(annotation => {
        const color = COLORS[annotation.color] || COLORS.yellow;
        const mark = document.createElement('button');
        mark.type = 'button';
        mark.className = `notebook-highlight ${annotation.note ? 'has-note' : ''}`;
        mark.dataset.annotationId = annotation.id;
        mark.style.left = `${annotation.x * 100}%`;
        mark.style.top = `${annotation.y * 100}%`;
        mark.style.width = `${annotation.w * 100}%`;
        mark.style.height = `${annotation.h * 100}%`;
        mark.style.setProperty('--mark-fill', color.fill);
        mark.style.setProperty('--mark-edge', color.edge);
        mark.setAttribute('aria-label', annotation.note || this.t('highlightWithoutNote'));
        mark.onmouseenter = () => this.openNote(annotation, false);
        mark.onmouseleave = () => { if (!this.notePinned) this.scheduleNoteClose(); };
        mark.onclick = event => { event.stopPropagation(); this.openNote(annotation, true); };
        this.layer.append(mark);
      });
      this.updateMarkCount();
    }

    bindDrawing() {
      let start = null;
      let draft = null;
      const position = event => {
        const rect = this.layer.getBoundingClientRect();
        return { x:clamp((event.clientX - rect.left) / rect.width, 0, 1), y:clamp((event.clientY - rect.top) / rect.height, 0, 1) };
      };
      this.layer.addEventListener('pointerdown', event => {
        if (!this.marking || event.target !== this.layer) return;
        event.preventDefault();
        start = position(event);
        draft = document.createElement('div');
        draft.className = 'notebook-highlight-draft';
        const color = COLORS[this.color];
        draft.style.setProperty('--mark-fill', color.fill);
        draft.style.setProperty('--mark-edge', color.edge);
        this.layer.append(draft);
        this.layer.setPointerCapture(event.pointerId);
      });
      this.layer.addEventListener('pointermove', event => {
        if (!start || !draft) return;
        const current = position(event);
        const x = Math.min(start.x, current.x);
        const y = Math.min(start.y, current.y);
        const w = Math.abs(current.x - start.x);
        const h = Math.abs(current.y - start.y);
        Object.assign(draft.style, { left:`${x * 100}%`, top:`${y * 100}%`, width:`${w * 100}%`, height:`${h * 100}%` });
      });
      this.layer.addEventListener('pointerup', event => {
        if (!start || !draft) return;
        const current = position(event);
        const annotation = {
          id:annotationId(),
          x:Math.min(start.x, current.x), y:Math.min(start.y, current.y),
          w:Math.abs(current.x - start.x), h:Math.abs(current.y - start.y),
          color:this.color, note:'', createdAt:new Date().toISOString()
        };
        draft.remove(); draft = null; start = null;
        if (annotation.w < .012 || annotation.h < .008) return;
        this.pageAnnotations().push(annotation);
        this.saveState();
        this.renderAnnotations();
        this.openNote(annotation, true);
        requestAnimationFrame(() => this.noteText.focus());
      });
      this.layer.addEventListener('pointercancel', () => { draft?.remove(); draft = null; start = null; });
    }

    setMarking(active) {
      this.marking = active;
      this.highlightButton.classList.toggle('active', active);
      this.highlightButton.setAttribute('aria-pressed', String(active));
      this.layer.classList.toggle('is-marking', active);
      this.updateReaderChrome();
    }

    openNote(annotation, pinned) {
      clearTimeout(this.noteCloseTimer);
      this.activeAnnotation = annotation;
      this.notePinned = pinned;
      this.notePanel.hidden = false;
      this.noteLocation.textContent = `${this.t('module')} ${this.notebook.moduleId || this.notebook.id} · ${this.t('page')} ${this.pageNumber}`;
      this.noteText.value = annotation.note || '';
      this.noteStatus.textContent = this.t('saved');
    }

    scheduleNoteClose() {
      clearTimeout(this.noteCloseTimer);
      this.noteCloseTimer = setTimeout(() => { if (!this.notePinned && document.activeElement !== this.noteText) this.closeNote(); }, 320);
    }

    closeNote() {
      clearTimeout(this.noteCloseTimer);
      this.notePinned = false;
      this.activeAnnotation = null;
      if (this.notePanel) this.notePanel.hidden = true;
    }

    updateActiveNote(value) {
      if (!this.activeAnnotation) return;
      this.activeAnnotation.note = value;
      this.noteStatus.textContent = this.t('saving');
      clearTimeout(this.noteSaveTimer);
      this.noteSaveTimer = setTimeout(() => {
        this.saveState();
        this.noteStatus.textContent = this.t('saved');
        this.renderAnnotations();
      }, 250);
    }

    deleteActiveAnnotation() {
      if (!this.activeAnnotation) return;
      const id = this.activeAnnotation.id;
      const annotations = this.pageAnnotations();
      const index = annotations.findIndex(item => item.id === id);
      if (index >= 0) annotations.splice(index, 1);
      this.saveState();
      this.closeNote();
      this.renderAnnotations();
    }

    updateMarkCount() {
      if (!this.markCount) return;
      const count = this.pageAnnotations().length;
      this.markCount.textContent = count ? this.t('pageHighlights', { count }) : this.t('noPageHighlights');
    }

    setZoom(value) {
      this.zoom = clamp(Math.round(value * 10) / 10, .7, 1.5);
      this.zoomValue.textContent = `${Math.round(this.zoom * 100)}%`;
      this.renderPage();
    }

    turnPage(delta) { this.goToPage(this.pageNumber + delta); }
    goToPage(page) {
      const next = clamp(Number(page) || 1, 1, this.notebook.pages);
      if (next === this.pageNumber) { this.pageInput.value = next; return; }
      this.pageNumber = next;
      this.store.pages[this.notebook.id] = next;
      this.saveState();
      this.renderPage();
      this.shell.parentElement.scrollTo?.({ top:0, behavior:'smooth' });
    }

    onKeydown(event) {
      if (this.destroyed || ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); this.turnPage(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); this.turnPage(1); }
      if (event.key.toLowerCase() === 'h') { event.preventDefault(); this.setMarking(!this.marking); }
      if (event.key === 'Escape') {
        this.closeNote();
        this.setMarking(false);
        if (this.focusFallback) this.exitFocusMode();
        this.togglePomodoroPanel(false);
      }
    }
  }

  window.NOTEBOOK_CATALOG = NOTEBOOKS;
  window.mountNotebookReader = options => {
    const reader = new NotebookReader(options);
    reader.mount();
    return reader;
  };
})();
