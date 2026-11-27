/**
 * Camada didática do curso SAA-C03.
 *
 * Deriva, a partir do conteúdo já existente de cada pacote de idioma:
 *   - uma questão "Pratique agora" ao final de cada aula;
 *   - um mapa mental por módulo, com os recursos AWS nomeados e as relações de cada conceito;
 *   - flashcards em quatro ângulos (conceito, diferenciação, limite de prova e aplicação);
 *   - referências oficiais por domínio.
 * Também remove as repetições estruturais das aulas de fechamento de lacunas.
 *
 * Roda sobre window.COURSE_TRANSLATIONS (pt/en/es) e é idempotente.
 */
(() => {
  const COPY = {
    pt: {
      kinds: { concept:'Conceito', distinction:'Diferenciação', boundary:'Limite de prova', application:'Aplicação', essential:'Essencial' },
      checkStems: [
        title => `Antes de seguir: qual afirmação descreve corretamente ${title}?`,
        title => `Confirme o que acabou de ler — qual afirmação vale para ${title}?`,
        title => `Feche a aula: qual das afirmações abaixo é verdadeira sobre ${title}?`,
        title => `Teste a compreensão. Qual afirmação representa fielmente ${title}?`,
        title => `Sem voltar ao texto: qual afirmação corresponde a ${title}?`
      ],
      rightRationale: title => `Correta. É exatamente o mecanismo de ${title}.`,
      wrongRationale: (title, other) => `Incorreta. Essa afirmação descreve ${other}, que resolve outro problema desta arquitetura.`,
      cardConcept: title => `O que é ${title} e qual mecanismo ele usa?`,
      cardDistinction: title => `Em ${title}, o que precisa ser diferenciado de serviços parecidos?`,
      cardBoundary: title => `Qual limite costuma decidir a resposta em ${title}?`,
      cardApplication: 'Qual é a decisão correta?',
      resourcesLine: list => `Recursos envolvidos: ${list}.`,
      gapIntros: [
        subject => `Esta aula fecha as lacunas que o banco de questões cobra sobre ${subject}. O assunto principal do módulo costuma aparecer combinado com ele, e é essa combinação que separa a alternativa certa das próximas.`,
        subject => `O banco de questões cruza este módulo com ${subject} com frequência. Aqui ficam as dependências e distinções que eliminam os distratores mais comuns dessa combinação.`,
        subject => `Faltava amarrar este módulo a ${subject}. As questões reais raramente isolam um serviço: elas descrevem o contexto e esperam que você reconheça qual mecanismo decide.`,
        subject => `Muita questão do banco mistura o tema do módulo com ${subject}. Esta aula percorre exatamente essa fronteira, que é onde as alternativas se parecem demais.`,
        subject => `Para o nível SAA-C03 não basta dominar o módulo isoladamente: ${subject} aparece junto no enunciado. Veja abaixo o que muda quando os dois se encontram.`
      ],
      tipsA: [
        'Leia a alternativa correta como arquitetura completa: rede, identidade, dados, falha e operação precisam fechar juntos.',
        'A resposta certa fecha em todas as camadas — rede, identidade, dados, falha e custo operacional — e não só na que o enunciado destaca.',
        'Avalie cada alternativa como desenho inteiro: se uma camada fica sem resposta, ela não é a correta.',
        'Não pare na camada citada no enunciado; confira se a alternativa também resolve identidade, rede, dados e operação.',
        'Trate a alternativa como projeto: rede, permissão, durabilidade e operação precisam sobreviver juntas ao cenário descrito.'
      ],
      tipsB: [
        'Elimine respostas baseadas em comportamento antigo do serviço ou que adicionem componente sem necessidade no cenário.',
        'Descarte o que depende de limitação já superada pelo serviço e o que acrescenta peça sem requisito que a justifique.',
        'Duas armadilhas frequentes: citar comportamento legado do serviço e empilhar componentes que o cenário não pediu.',
        'Se a alternativa só faz sentido com a versão antiga do serviço, ou traz uma peça a mais sem motivo, ela é distrator.',
        'Corte alternativas que assumem limites antigos do serviço e as que resolvem com mais infraestrutura do que o requisito exige.'
      ]
    },
    en: {
      kinds: { concept:'Concept', distinction:'Distinction', boundary:'Exam boundary', application:'Application', essential:'Essential' },
      checkStems: [
        title => `Before moving on: which statement correctly describes ${title}?`,
        title => `Confirm what you just read — which statement holds for ${title}?`,
        title => `Close the lesson: which of the statements below is true about ${title}?`,
        title => `Check your understanding. Which statement faithfully represents ${title}?`,
        title => `Without going back to the text: which statement matches ${title}?`
      ],
      rightRationale: title => `Correct. This is exactly the mechanism behind ${title}.`,
      wrongRationale: (title, other) => `Incorrect. That statement describes ${other}, which solves a different problem in this architecture.`,
      cardConcept: title => `What is ${title} and which mechanism does it use?`,
      cardDistinction: title => `For ${title}, what must be distinguished from similar services?`,
      cardBoundary: title => `Which boundary usually decides the answer for ${title}?`,
      cardApplication: 'What is the correct decision?',
      resourcesLine: list => `Resources involved: ${list}.`,
      gapIntros: [
        subject => `This lesson closes the gaps the question bank tests around ${subject}. The module's main subject usually shows up combined with it, and that combination is what separates the right option from the near ones.`,
        subject => `The question bank frequently crosses this module with ${subject}. Here are the dependencies and distinctions that eliminate the most common distractors in that pairing.`,
        subject => `This module still needed to be tied to ${subject}. Real questions rarely isolate a service: they describe context and expect you to recognize which mechanism decides.`,
        subject => `Many bank questions mix the module's topic with ${subject}. This lesson walks exactly that border, where the options look too much alike.`,
        subject => `At SAA-C03 level, mastering the module alone is not enough: ${subject} appears alongside it in the prompt. Below is what changes when the two meet.`
      ],
      tipsA: [
        'Read the correct option as a complete architecture: network, identity, data, failure, and operations must all add up.',
        'The right answer closes every layer — network, identity, data, failure, and operational cost — not just the one the prompt highlights.',
        'Judge each option as a whole design: if a layer is left unanswered, it is not the correct one.',
        'Do not stop at the layer named in the prompt; check that the option also resolves identity, network, data, and operations.',
        'Treat the option as a project: network, permissions, durability, and operations must all survive the described scenario.'
      ],
      tipsB: [
        'Eliminate answers based on outdated service behavior or that add a component the scenario does not require.',
        'Discard whatever depends on a limitation the service has already overcome, and whatever adds a piece with no requirement behind it.',
        'Two frequent traps: citing legacy service behavior and stacking components the scenario never asked for.',
        'If the option only makes sense with the old version of the service, or brings an extra piece for no reason, it is a distractor.',
        'Cut options that assume old service limits and those that solve with more infrastructure than the requirement demands.'
      ]
    },
    es: {
      kinds: { concept:'Concepto', distinction:'Diferenciación', boundary:'Límite de examen', application:'Aplicación', essential:'Esencial' },
      checkStems: [
        title => `Antes de seguir: ¿qué afirmación describe correctamente ${title}?`,
        title => `Confirma lo que acabas de leer: ¿qué afirmación vale para ${title}?`,
        title => `Cierra la lección: ¿cuál de las afirmaciones siguientes es verdadera sobre ${title}?`,
        title => `Comprueba la comprensión. ¿Qué afirmación representa fielmente ${title}?`,
        title => `Sin volver al texto: ¿qué afirmación corresponde a ${title}?`
      ],
      rightRationale: title => `Correcta. Es exactamente el mecanismo de ${title}.`,
      wrongRationale: (title, other) => `Incorrecta. Esa afirmación describe ${other}, que resuelve otro problema de esta arquitectura.`,
      cardConcept: title => `¿Qué es ${title} y qué mecanismo usa?`,
      cardDistinction: title => `En ${title}, ¿qué hay que diferenciar de servicios parecidos?`,
      cardBoundary: title => `¿Qué límite suele decidir la respuesta en ${title}?`,
      cardApplication: '¿Cuál es la decisión correcta?',
      resourcesLine: list => `Recursos involucrados: ${list}.`,
      gapIntros: [
        subject => `Esta lección cierra las lagunas que el banco de preguntas evalúa sobre ${subject}. El tema principal del módulo suele aparecer combinado con él, y esa combinación separa la opción correcta de las cercanas.`,
        subject => `El banco de preguntas cruza este módulo con ${subject} con frecuencia. Aquí están las dependencias y distinciones que eliminan los distractores más comunes de esa combinación.`,
        subject => `Faltaba enlazar este módulo con ${subject}. Las preguntas reales rara vez aíslan un servicio: describen el contexto y esperan que reconozcas qué mecanismo decide.`,
        subject => `Muchas preguntas del banco mezclan el tema del módulo con ${subject}. Esta lección recorre exactamente esa frontera, donde las opciones se parecen demasiado.`,
        subject => `En el nivel SAA-C03 no basta con dominar el módulo aislado: ${subject} aparece junto a él en el enunciado. Abajo está lo que cambia cuando ambos se encuentran.`
      ],
      tipsA: [
        'Lee la opción correcta como una arquitectura completa: red, identidad, datos, fallo y operación deben cerrar juntos.',
        'La respuesta correcta cierra todas las capas — red, identidad, datos, fallo y costo operativo — no solo la que destaca el enunciado.',
        'Evalúa cada opción como un diseño entero: si una capa queda sin respuesta, no es la correcta.',
        'No te detengas en la capa citada en el enunciado; comprueba que la opción también resuelva identidad, red, datos y operación.',
        'Trata la opción como un proyecto: red, permisos, durabilidad y operación deben sobrevivir juntas al escenario descrito.'
      ],
      tipsB: [
        'Elimina respuestas basadas en comportamiento antiguo del servicio o que añadan un componente innecesario en el escenario.',
        'Descarta lo que depende de una limitación ya superada por el servicio y lo que agrega una pieza sin requisito que la justifique.',
        'Dos trampas frecuentes: citar comportamiento heredado del servicio y apilar componentes que el escenario no pidió.',
        'Si la opción solo tiene sentido con la versión antigua del servicio, o trae una pieza de más sin motivo, es un distractor.',
        'Corta opciones que asumen límites antiguos del servicio y las que resuelven con más infraestructura de la que exige el requisito.'
      ]
    }
  };

  const RESOURCE_TERMS = [
    'IAM', 'IAM role', 'IAM user', 'IAM group', 'IAM policy', 'SCP', 'permissions boundary', 'Access Analyzer', 'STS', 'AssumeRole', 'federação', 'federation', 'IAM Identity Center', 'Cognito', 'Directory Service', 'Managed Microsoft AD', 'MFA', 'access key', 'KMS', 'CMK', 'customer managed key', 'envelope encryption', 'CloudHSM', 'ACM', 'Secrets Manager', 'Parameter Store', 'Systems Manager', 'Session Manager', 'GuardDuty', 'Security Hub', 'Inspector', 'Macie', 'WAF', 'Shield', 'Firewall Manager', 'CloudTrail', 'Config', 'Organizations', 'Control Tower', 'Trusted Advisor',
    'VPC', 'subnet', 'route table', 'internet gateway', 'NAT gateway', 'NAT instance', 'security group', 'NACL', 'ENI', 'Elastic IP', 'VPC peering', 'Transit Gateway', 'VPC endpoint', 'gateway endpoint', 'interface endpoint', 'PrivateLink', 'Direct Connect', 'Site-to-Site VPN', 'Client VPN', 'Route 53', 'hosted zone', 'health check', 'failover routing', 'latency routing', 'weighted routing', 'geolocation routing', 'CloudFront', 'origin access control', 'Global Accelerator', 'flow logs', 'Reachability Analyzer',
    'EC2', 'AMI', 'instance store', 'EBS', 'gp3', 'io2', 'snapshot', 'placement group', 'Nitro', 'user data', 'instance metadata', 'IMDSv2', 'instance profile', 'Spot', 'Reserved Instance', 'Savings Plans', 'On-Demand', 'Dedicated Host', 'Auto Scaling', 'launch template', 'scaling policy', 'warm pool', 'lifecycle hook', 'ELB', 'ALB', 'NLB', 'GWLB', 'target group', 'sticky session', 'Lambda', 'Lambda@Edge', 'provisioned concurrency', 'ECS', 'Fargate', 'EKS', 'ECR', 'App Runner', 'Batch', 'Elastic Beanstalk', 'Outposts', 'Local Zones', 'Wavelength',
    'S3', 'bucket policy', 'S3 Standard', 'S3 Standard-IA', 'One Zone-IA', 'Glacier', 'Glacier Instant Retrieval', 'Glacier Deep Archive', 'Intelligent-Tiering', 'lifecycle', 'versioning', 'MFA delete', 'Object Lock', 'replication', 'Cross-Region Replication', 'Transfer Acceleration', 'multipart upload', 'presigned URL', 'S3 Select', 'Storage Lens', 'EFS', 'FSx', 'FSx for Windows File Server', 'FSx for Lustre', 'Storage Gateway', 'File Gateway', 'Volume Gateway', 'Tape Gateway', 'DataSync', 'Snowball', 'AWS Backup',
    'RDS', 'Multi-AZ', 'read replica', 'Aurora', 'Aurora Serverless', 'Aurora Global Database', 'DynamoDB', 'DynamoDB Streams', 'DAX', 'global table', 'GSI', 'LSI', 'on-demand capacity', 'provisioned capacity', 'ElastiCache', 'Redis', 'Memcached', 'Redshift', 'Athena', 'Glue', 'EMR', 'Kinesis', 'Kinesis Data Streams', 'Kinesis Data Firehose', 'MSK', 'OpenSearch', 'QuickSight', 'Lake Formation', 'DMS', 'SCT', 'Neptune', 'DocumentDB', 'Timestream', 'Keyspaces',
    'SQS', 'FIFO', 'dead-letter queue', 'visibility timeout', 'long polling', 'SNS', 'EventBridge', 'Step Functions', 'API Gateway', 'AppSync', 'MQ', 'CloudWatch', 'CloudWatch Logs', 'CloudWatch Alarms', 'CloudWatch Agent', 'X-Ray', 'CloudFormation', 'StackSets', 'CDK', 'Service Catalog', 'Cost Explorer', 'Budgets', 'Cost and Usage Report', 'Compute Optimizer', 'Resource Groups', 'tag', 'Well-Architected', 'Region', 'Availability Zone', 'edge location', 'RTO', 'RPO'
  ];
  const TERMS_BY_LENGTH = [...RESOURCE_TERMS].sort((a, b) => b.length - a.length);

  const DOMAIN_DOCS = {
    secure: { title:'AWS Well-Architected · Security Pillar', url:'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html' },
    resilient: { title:'AWS Well-Architected · Reliability Pillar', url:'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html' },
    performance: { title:'AWS Well-Architected · Performance Efficiency Pillar', url:'https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html' },
    cost: { title:'AWS Well-Architected · Cost Optimization Pillar', url:'https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html' }
  };
  const EXAM_GUIDE = { title:'Guia oficial do exame SAA-C03', url:'https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf' };
  // Same module→domain mapping the app uses to build the mock exam blueprint.
  const DOMAIN_MODULES = {
    secure: new Set(['04','05','06','07','08','09','10','12','13','15','31','48']),
    resilient: new Set(['02','19','21','23','25','26','32','33','34','35','37','44','49','52','53']),
    cost: new Set(['03','18','22','28','30','40','41','45','50'])
  };
  const domainOf = moduleId => DOMAIN_MODULES.secure.has(moduleId) ? 'secure'
    : DOMAIN_MODULES.resilient.has(moduleId) ? 'resilient'
    : DOMAIN_MODULES.cost.has(moduleId) ? 'cost'
    : 'performance';

  // Openings of the two tips that shipped identical on all 26 gap-closing lessons, in every language.
  const BOILERPLATE_OPENINGS = [
    'Leia a alternativa correta como arquitetura completa',
    'Elimine respostas baseadas em comportamento antigo',
    'Read the correct alternative as a complete architecture',
    'Eliminate responses based on old service behavior',
    'Lea la alternativa correcta como una arquitectura completa',
    'Eliminar respuestas basadas en el comportamiento del servicio antiguo'
  ];

  const detectLanguage = course => {
    const sample = `${course?.phases?.[0]?.title || ''} ${course?.phases?.[0]?.description || ''}`.toLowerCase();
    if (/fundamentos|segurança|entenda a prova/.test(sample)) return 'pt';
    if (/fundamentals|security|understand the exam/.test(sample)) return 'en';
    if (/fundamentos|seguridad|comprende el examen/.test(sample)) return 'es';
    return 'pt';
  };

  // Gap-closing lessons open with text about the lesson itself, which makes a poor distractor.
  const META_TEXT = /^(Esta aula|O banco de questões|Faltava amarrar|Muita questão|Para o nível|This lesson|The question bank|This module still|Many bank|At SAA-C03|Esta lección|El banco|Faltaba|Muchas preguntas|En el nivel)/i;

  const firstSentence = text => {
    const trimmed = String(text || '').trim();
    const match = trimmed.match(/^[^.?!]+[.?!]/);
    return (match ? match[0] : trimmed).trim();
  };

  function namedResources(text) {
    const haystack = String(text || '').toLowerCase();
    const found = [];
    for (const term of TERMS_BY_LENGTH) {
      const lower = term.toLowerCase();
      if (!haystack.includes(lower)) continue;
      if (found.some(existing => existing.toLowerCase().includes(lower))) continue;
      found.push(term);
      if (found.length >= 6) break;
    }
    return found;
  }

  const lessonSearchText = lesson => [
    lesson.title, lesson.text, ...(lesson.paragraphs || []),
    lesson.example?.context, lesson.example?.decision,
    ...(lesson.comparisons || []).map(item => item.text),
    ...(lesson.sections || []).flatMap(section => [...(section.paragraphs || []), ...(section.bullets || [])])
  ].filter(Boolean).join(' ');

  const boundaryOf = lesson => lesson.examTips?.[0]
    || lesson.sections?.find(section => /limite|boundary|límite/i.test(section.title || ''))?.paragraphs?.[0]
    || firstSentence(lesson.paragraphs?.[0] || '');

  const distinctionOf = lesson => lesson.comparisons?.[0]?.text || firstSentence(lesson.paragraphs?.[0] || '') || lesson.text;

  // A recognition check per lesson: the correct option is this lesson's own mechanism statement,
  // the distractors are sibling lessons' mechanisms — so every option is a true statement about
  // something else in the module, exactly like the near-miss options of a real exam item.
  // Deterministic but non-sequential, so neither the answer position nor the distractors follow a
  // pattern the reader can learn.
  function hash(text) {
    let value = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      value ^= text.charCodeAt(index);
      value = Math.imul(value, 16777619);
    }
    return Math.abs(value);
  }

  /**
   * One check after every few lessons instead of one glued to each paragraph, and it asks about a
   * concept from the lessons just read — never about the card it sits on, so the answer is not the
   * sentence right above it. Distractors come from other modules, so no two checks share the same
   * set of options.
   */
  function attachChecks(course, module, copy) {
    const lessons = module.study;
    const statementOf = lesson => firstSentence(lesson.text);
    const group = [];
    lessons.forEach((lesson, index) => {
      delete lesson.check;
      group.push(lesson);
      const isLast = index === lessons.length - 1;
      // A deep lesson carries enough material on its own; the short ones are grouped in threes.
      const closesGroup = lesson.depth === 'deep' ? group.length >= 2 : group.length >= 3;
      if (!closesGroup && !isLast) return;
      const candidates = group.filter(item => item !== lesson && statementOf(item) && !META_TEXT.test(statementOf(item)));
      const target = candidates.length ? candidates[hash(lesson.title + module.id) % candidates.length] : null;
      group.length = 0;
      if (!target) return;

      const correct = statementOf(target);
      const distractors = [];
      const seen = new Set([correct]);
      // Distractors from other modules of the same phase read as plausible neighbours; only fall
      // back to the whole course when the phase alone cannot supply three.
      const samePhase = course.__checkPool.filter(entry => entry.moduleId !== module.id && entry.phase === module.phase);
      const outsiders = samePhase.length >= 6 ? samePhase : course.__checkPool.filter(entry => entry.moduleId !== module.id);
      for (let step = 0; step < outsiders.length && distractors.length < 3; step += 1) {
        const entry = outsiders[(hash(target.title + step) + step * 7919) % outsiders.length];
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
      const stem = copy.checkStems[hash(target.title) % copy.checkStems.length];
      lesson.check = {
        q: stem(target.title),
        options,
        answer,
        explanation: target.text,
        rationales: owners.map((owner, choice) => choice === answer
          ? copy.rightRationale(target.title)
          : copy.wrongRationale(target.title, owner))
      };
    });
  }

  function buildMindMap(module) {
    const deep = module.study.filter(lesson => lesson.depth === 'deep');
    const thin = module.study.filter(lesson => lesson.depth !== 'deep');
    return {
      center: module.title,
      tags: module.tags || [],
      branches: deep.map(lesson => ({
        concept: lesson.title,
        resources: namedResources(lessonSearchText(lesson)),
        mechanism: lesson.text,
        distinction: distinctionOf(lesson),
        boundary: boundaryOf(lesson),
        context: lesson.example?.context || '',
        action: lesson.example?.decision || ''
      })).filter(branch => branch.context && branch.action),
      leaves: thin.map(lesson => ({
        concept: lesson.title,
        note: lesson.text,
        resources: namedResources(`${lesson.title} ${lesson.text}`).slice(0, 4)
      }))
    };
  }

  function buildFlashcards(module, copy) {
    const existing = (module.flashcards || []).map(card => ({ ...card, kind: card.kind || copy.kinds.essential }));
    const generated = [];
    for (const lesson of module.study) {
      if (lesson.depth !== 'deep') continue;
      const resources = namedResources(lessonSearchText(lesson));
      generated.push({ kind: copy.kinds.concept, q: copy.cardConcept(lesson.title), a: lesson.text });
      const distinction = distinctionOf(lesson);
      if (distinction) generated.push({ kind: copy.kinds.distinction, q: copy.cardDistinction(lesson.title), a: distinction });
      const boundary = boundaryOf(lesson);
      if (boundary) generated.push({ kind: copy.kinds.boundary, q: copy.cardBoundary(lesson.title), a: boundary });
      if (lesson.example?.context && lesson.example?.decision) {
        generated.push({
          kind: copy.kinds.application,
          q: `${lesson.example.context} ${copy.cardApplication}`,
          a: resources.length ? `${lesson.example.decision} ${copy.resourcesLine(resources.join(', '))}` : lesson.example.decision
        });
      }
    }
    return [...existing, ...generated];
  }

  // The 26 "gap closing" lessons shipped with one identical opening paragraph and the same two
  // exam tips, which is what made the course read like a template when studied end to end.
  function varyGapLessons(module, copy, seed) {
    module.study.forEach((lesson, index) => {
      // Identified by the boilerplate itself rather than by title, since the title wording differs
      // across the three packs ("lacunas", "gaps", "brechas").
      const isGapLesson = (lesson.examTips || []).some(tip => BOILERPLATE_OPENINGS.some(opening => tip.startsWith(opening)));
      const subject = (lesson.title.split(':')[1] || '').trim();
      if (!isGapLesson || !subject) return;
      lesson.text = copy.gapIntros[(seed + index) % copy.gapIntros.length](subject);
      // The two boilerplate tips can sit anywhere in the array, so drop every copy of them —
      // matched by opening words, since only their endings vary — and keep the lesson's own tips.
      const specific = (lesson.examTips || []).filter(tip => !BOILERPLATE_OPENINGS.some(opening => tip.startsWith(opening)));
      lesson.examTips = [
        copy.tipsA[(seed + index) % copy.tipsA.length],
        copy.tipsB[(seed + index + 2) % copy.tipsB.length],
        ...specific
      ];
    });
  }

  function applyToCourse(course, language) {
    if (!course || course.__awsDidacticLayer) return;
    const copy = COPY[language] || COPY.pt;
    // Rewrite the boilerplate first, so the pool below never carries it.
    for (const module of course.modules || []) {
      varyGapLessons(module, copy, Number(String(module.id).replace(/\D/g, '')) || 0);
    }
    // Course-wide pool of statements, so a check can draw distractors from other modules.
    Object.defineProperty(course, '__checkPool', {
      value: (course.modules || []).flatMap(module => module.study
        .map(lesson => ({ moduleId: module.id, phase: module.phase, title: lesson.title, statement: firstSentence(lesson.text) }))
        .filter(entry => entry.statement && entry.statement.length > 40 && entry.statement.length < 220 && !META_TEXT.test(entry.statement))),
      enumerable: false,
      configurable: true
    });
    for (const module of course.modules || []) {
      attachChecks(course, module, copy);
      module.mindMap = buildMindMap(module);
      module.flashcards = buildFlashcards(module, copy);
      if (!module.references?.length) {
        const domainDoc = DOMAIN_DOCS[domainOf(module.id)] || DOMAIN_DOCS.secure;
        module.references = [EXAM_GUIDE, domainDoc];
      }
    }
    Object.defineProperty(course, '__awsDidacticLayer', { value: true, enumerable: false });
  }

  window.applyAwsDidacticLayer = () => {
    const translations = window.COURSE_TRANSLATIONS || {};
    for (const [language, course] of Object.entries(translations)) {
      applyToCourse(course, COPY[language] ? language : detectLanguage(course));
    }
  };
})();
