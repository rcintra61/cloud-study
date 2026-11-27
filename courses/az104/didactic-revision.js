(() => {
  const COPY = {
    pt: {
      stages: { foundation:'1 · Entenda a base', mastery:'2 · Aprofunde e compare', operations:'3 · Aplique e diagnostique', practice:'4 · Pratique com segurança' },
      checkStems: [
        title => `Antes de seguir: qual afirmação descreve corretamente ${title}?`,
        title => `Retomando o que você já leu — qual afirmação vale para ${title}?`,
        title => `Qual das afirmações abaixo é verdadeira sobre ${title}?`,
        title => `Teste a compreensão. Qual afirmação representa fielmente ${title}?`,
        title => `Sem voltar ao texto: qual afirmação corresponde a ${title}?`
      ],
      rightRationale: title => `Correta. É exatamente o mecanismo de ${title}.`,
      wrongRationale: (title, other) => `Incorreta. Essa afirmação descreve ${other}, que atua em outro mecanismo ou escopo.`
    },
    en: {
      stages: { foundation:'1 · Understand the foundation', mastery:'2 · Go deeper and compare', operations:'3 · Apply and diagnose', practice:'4 · Practice safely' },
      checkStems: [
        title => `Before moving on: which statement correctly describes ${title}?`,
        title => `Coming back to what you read — which statement holds for ${title}?`,
        title => `Which of the statements below is true about ${title}?`,
        title => `Check your understanding. Which statement faithfully represents ${title}?`,
        title => `Without going back to the text: which statement matches ${title}?`
      ],
      rightRationale: title => `Correct. This is exactly the mechanism behind ${title}.`,
      wrongRationale: (title, other) => `Incorrect. That statement describes ${other}, which works on another mechanism or scope.`
    },
    es: {
      stages: { foundation:'1 · Comprende la base', mastery:'2 · Profundiza y compara', operations:'3 · Aplica y diagnostica', practice:'4 · Practica con seguridad' },
      checkStems: [
        title => `Antes de seguir: ¿qué afirmación describe correctamente ${title}?`,
        title => `Retomando lo que ya leíste: ¿qué afirmación vale para ${title}?`,
        title => `¿Cuál de las afirmaciones siguientes es verdadera sobre ${title}?`,
        title => `Comprueba la comprensión. ¿Qué afirmación representa fielmente ${title}?`,
        title => `Sin volver al texto: ¿qué afirmación corresponde a ${title}?`
      ],
      rightRationale: title => `Correcta. Es exactamente el mecanismo de ${title}.`,
      wrongRationale: (title, other) => `Incorrecta. Esa afirmación describe ${other}, que actúa en otro mecanismo o ámbito.`
    }
  };

  // Runbooks and guided walkthroughs open with text about the lesson itself, which makes a poor
  // distractor; only concept statements go into the pool.
  const META_LESSON = /^(Runbook de implementa|Configuração guiada|Runbook|Guided configuration|Configuración guiada)/i;
  const META_TEXT = /^(Este runbook|Esta aula|Este roteiro|Aqui você|Este bloco|Use este runbook|This runbook|This lesson|Here you|Use this runbook|Este bloque|Esta lección|Aquí)/i;

  const firstSentence = text => {
    const trimmed = String(text || '').trim();
    const match = trimmed.match(/^[^.?!]+[.?!]/);
    return (match ? match[0] : trimmed).trim();
  };

  function hash(text) {
    let value = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      value ^= text.charCodeAt(index);
      value = Math.imul(value, 16777619);
    }
    return Math.abs(value);
  }

  /**
   * Rebuilds the inline practice so it never sits on top of its own answer: one check after a
   * couple of lessons, about a concept read just before, with distractors drawn from other modules
   * of the same domain and a position that follows no visible order.
   */
  function attachChecks(course, module, copy) {
    const lessons = module.study || [];
    const group = [];
    lessons.forEach((lesson, index) => {
      delete lesson.check;
      group.push(lesson);
      const isLast = index === lessons.length - 1;
      if (group.length < 2 && !isLast) return;
      const candidates = group.filter(item => item !== lesson
        && firstSentence(item.text)
        && !META_LESSON.test(item.title)
        && !META_TEXT.test(firstSentence(item.text)));
      const target = candidates.length ? candidates[hash(lesson.title + module.id) % candidates.length] : null;
      group.length = 0;
      if (!target) return;

      const correct = firstSentence(target.text);
      const sameDomain = course.__checkPool.filter(entry => entry.moduleId !== module.id && entry.domain === module.domain);
      const pool = sameDomain.length >= 6 ? sameDomain : course.__checkPool.filter(entry => entry.moduleId !== module.id);
      const distractors = [];
      const seen = new Set([correct]);
      for (let step = 0; step < pool.length && distractors.length < 3; step += 1) {
        const entry = pool[(hash(target.title + step) + step * 7919) % pool.length];
        if (seen.has(entry.statement)) continue;
        seen.add(entry.statement);
        distractors.push(entry);
      }
      if (distractors.length < 3) return;

      const answer = hash(target.title + module.id + 'pos') % 4;
      const options = distractors.map(entry => entry.statement);
      options.splice(answer, 0, correct);
      const owners = distractors.map(entry => entry.title);
      owners.splice(answer, 0, target.title);
      lesson.check = {
        q: copy.checkStems[hash(target.title) % copy.checkStems.length](target.title),
        options,
        answer,
        explanation: target.text,
        rationales: owners.map((owner, choice) => choice === answer
          ? copy.rightRationale(target.title)
          : copy.wrongRationale(target.title, owner))
      };
    });
  }

  const GLOSSARY = [
    { term:'Tenant', match:/\btenant\b|inquilino/i, pt:'A instância do Microsoft Entra ID que representa uma organização e contém identidades.', en:'The Microsoft Entra ID instance that represents an organization and contains identities.', es:'La instancia de Microsoft Entra ID que representa una organización y contiene identidades.' },
    { term:'Subscription', match:/\bsubscriptions?\b|suscripci/i, pt:'Limite administrativo e de cobrança que contém resource groups e recursos.', en:'The administrative and billing boundary that contains resource groups and resources.', es:'El límite administrativo y de facturación que contiene grupos de recursos y recursos.' },
    { term:'Resource group', match:/resource groups?|grupo de recursos/i, pt:'Contêiner lógico usado para gerenciar conjuntamente o ciclo de vida de recursos relacionados.', en:'A logical container used to manage the lifecycle of related resources together.', es:'Un contenedor lógico para administrar conjuntamente el ciclo de vida de recursos relacionados.' },
    { term:'Escopo / scope', match:/\bescopo\b|\bscope\b|\balcance\b/i, pt:'O nível em que uma configuração ou permissão vale: management group, subscription, resource group ou recurso.', en:'The level where a setting or permission applies: management group, subscription, resource group, or resource.', es:'El nivel donde se aplica una configuración o permiso: grupo de administración, suscripción, grupo de recursos o recurso.' },
    { term:'Principal', match:/\bprincipal\b/i, pt:'A identidade que recebe acesso: usuário, grupo, service principal ou managed identity.', en:'The identity receiving access: a user, group, service principal, or managed identity.', es:'La identidad que recibe acceso: usuario, grupo, entidad de servicio o identidad administrada.' },
    { term:'Role assignment', match:/role assignment|atribuiç[aã]o de funç|asignaci[oó]n de rol/i, pt:'A ligação entre principal, função RBAC e escopo. Sem essa ligação, a definição da função não concede acesso.', en:'The link between a principal, an RBAC role, and a scope. A role definition alone grants no access.', es:'El vínculo entre una identidad, un rol RBAC y un ámbito. La definición del rol por sí sola no concede acceso.' },
    { term:'Managed identity', match:/managed identit|identidade gerenciada|identidad administrada/i, pt:'Identidade administrada pelo Azure que permite obter tokens sem guardar senha ou segredo no código.', en:'An Azure-managed identity that obtains tokens without storing a password or secret in code.', es:'Una identidad administrada por Azure que obtiene tokens sin guardar contraseñas o secretos en el código.' },
    { term:'Plano de controle', match:/plano de controle|control plane|management plane|plano de gerenciamento/i, pt:'Operações que criam ou configuram recursos por ARM, como criar uma VNet ou alterar uma VM.', en:'Operations that create or configure resources through ARM, such as creating a VNet or changing a VM.', es:'Operaciones que crean o configuran recursos mediante ARM, como crear una VNet o cambiar una VM.' },
    { term:'Plano de dados', match:/plano de dados|data plane|plan de datos/i, pt:'Operações sobre o conteúdo do serviço, como ler um blob ou consultar um secret.', en:'Operations on service content, such as reading a blob or retrieving a secret.', es:'Operaciones sobre el contenido del servicio, como leer un blob o consultar un secreto.' },
    { term:'Resource provider', match:/resource providers?|proveedor de recursos/i, pt:'Serviço do Azure que implementa tipos de recurso e suas operações, como Microsoft.Compute.', en:'The Azure service that implements resource types and operations, such as Microsoft.Compute.', es:'El servicio de Azure que implementa tipos de recursos y operaciones, como Microsoft.Compute.' },
    { term:'SKU', match:/\bsku\b/i, pt:'A edição, capacidade ou faixa de preço de um recurso; ela determina recursos disponíveis e limites.', en:'A resource edition, capacity, or pricing tier that determines available features and limits.', es:'La edición, capacidad o nivel de precio de un recurso; determina las características y límites disponibles.' },
    { term:'Endpoint', match:/\bendpoint|ponto de extremidade|punto final/i, pt:'O endereço pelo qual um serviço é acessado; pode ser público, privado ou associado a uma rede.', en:'The address through which a service is reached; it can be public, private, or network-associated.', es:'La dirección mediante la que se accede a un servicio; puede ser pública, privada o asociada a una red.' },
    { term:'Estado efetivo', match:/estado efetivo|effective state|estado efectivo/i, pt:'O resultado real após combinar herança, prioridades, associações e configurações aplicáveis.', en:'The actual result after combining inheritance, priorities, associations, and applicable settings.', es:'El resultado real después de combinar herencia, prioridades, asociaciones y configuraciones aplicables.' },
    { term:'Diagnostic settings', match:/diagnostic settings?|configuraç[aã]o de diagn[oó]stico|configuraci[oó]n de diagn[oó]stico/i, pt:'Configuração que encaminha logs e métricas de um recurso para destinos como Log Analytics, Storage ou Event Hubs.', en:'A setting that routes resource logs and metrics to destinations such as Log Analytics, Storage, or Event Hubs.', es:'Una configuración que envía registros y métricas a destinos como Log Analytics, Storage o Event Hubs.' },
    { term:'DCR', match:/\bDCR\b|data collection rule/i, pt:'Data Collection Rule: define quais dados o Azure Monitor Agent coleta, transforma e envia.', en:'Data Collection Rule: defines what Azure Monitor Agent collects, transforms, and sends.', es:'Data Collection Rule: define qué recopila, transforma y envía Azure Monitor Agent.' },
    { term:'Vault', match:/\bvaults?\b|\bcofre/i, pt:'Recurso que organiza e protege itens de backup, recuperação ou segredos, conforme o serviço.', en:'A resource that organizes and protects backup, recovery, or secret items, depending on the service.', es:'Un recurso que organiza y protege elementos de copia, recuperación o secretos, según el servicio.' },
    { term:'RPO e RTO', match:/\bRPO\b|\bRTO\b/i, pt:'RPO é a perda de dados aceitável; RTO é o tempo aceitável para restaurar o serviço.', en:'RPO is acceptable data loss; RTO is the acceptable time to restore service.', es:'RPO es la pérdida de datos aceptable; RTO es el tiempo aceptable para restaurar el servicio.' }
  ];

  const detectLanguage = course => {
    const sample = `${course?.phases?.[0]?.title || ''} ${course?.modules?.[0]?.title || ''}`.toLowerCase();
    if (sample.includes('fundamentos') || sample.includes('pensar como')) return 'pt';
    if (sample.includes('fundamentals') || sample.includes('think like')) return 'en';
    return 'es';
  };

  const stageFor = (lesson, index) => {
    if (lesson.practical || /guided|guiada|guiado/i.test(lesson.title)) return 'practice';
    if (/runbook|diagnóstico|diagnostics/i.test(lesson.title) && index === 4) return 'operations';
    return index < 4 ? 'foundation' : 'mastery';
  };

  function reviseCourse(course, language) {
    if (!course || course.__didacticRevision) return;
    const copy = COPY[language] || COPY.pt;

    Object.defineProperty(course, '__checkPool', {
      value: (course.modules || []).flatMap(module => (module.study || [])
        .map(lesson => ({ moduleId: module.id, domain: module.domain, title: lesson.title, statement: firstSentence(lesson.text) }))
        .filter(entry => entry.statement && entry.statement.length > 40 && entry.statement.length < 220 && !META_LESSON.test(entry.title) && !META_TEXT.test(entry.statement))),
      enumerable: false,
      configurable: true
    });

    for (const module of course.modules || []) {
      attachChecks(course, module, copy);
      for (let index = 0; index < (module.study || []).length; index += 1) {
        const lesson = module.study[index];
        lesson.learningStage = stageFor(lesson, index);
        lesson.learningStageLabel = copy.stages[lesson.learningStage];
        const searchable = [lesson.title, lesson.text, ...(lesson.paragraphs || []), lesson.example?.context, lesson.example?.decision, ...(lesson.sections || []).flatMap(section => [section.title, ...(section.paragraphs || []), ...(section.bullets || [])])].filter(Boolean).join(' ');
        lesson.glossary = GLOSSARY.filter(item => item.match.test(searchable)).slice(0, 4).map(item => ({ term:item.term, definition:item[language] || item.pt }));
      }
    }
    Object.defineProperty(course, '__didacticRevision', { value:true, enumerable:false });
  }

  window.applyAz104DidacticRevision = () => {
    const translations = window.AZ104_TRANSLATIONS || {};
    for (const [language, course] of Object.entries(translations)) reviseCourse(course, COPY[language] ? language : detectLanguage(course));
  };
})();
