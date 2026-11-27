(() => {
  const replacements = {
    pt: [
      [/\bregistros? de falhan[çc]o\b/gi, 'registro DNS com política de failover'],
      [/\bambiente de falha\b/gi, 'ambiente de recuperação (disaster recovery)'],
      [/\bfalhan[çc]o\b/gi, 'failover'],
      [/\bpodem pagar um atraso no processamento\b/gi, 'toleram atrasos no processamento'],
      [/\bmais optimizada para o custo\b/gi, 'mais econômica'],
      [/\bum VPC\b/g, 'uma VPC'],
      [/\bno AWS\b/g, 'na AWS'],
      [/\bload balancer de aplicativos\b/gi, 'Application Load Balancer'],
      [/\bconex[ãa]o direta entre (?:um[ao]? )?VPC e (?:o )?data\s?center\b/gi, 'conexão AWS Direct Connect entre a VPC e o data center'],
      [/\bgrupos de seguran[çc]a de rede\b/gi, 'Network Security Groups'],
      [/\bgrupo de seguran[çc]a de rede\b/gi, 'Network Security Group'],
      [/Cinesis/g, 'Kinesis'],
      [/S3 budget/g, 'bucket S3'],
      [/Portal de Atendimento ao Cliente/g, 'customer gateway'],
      [/portal do cliente/gi, 'customer gateway'],
      [/portal virtual privado/gi, 'virtual private gateway'],
      [/AWS Certified Solutions Arquiteto(?: Associado)?/g, 'AWS Certified Solutions Architect – Associate'],
      [/NAT Gateway diante fazer/g, 'NAT Gateway diante do'],
      [/Amazon Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Amazon Quick Sight/g, 'Amazon QuickSight'],

      // Preserve official AWS product names inside translated question banks.
      [/servi(?:ço|co) de armazenamento simples Amazon/gi, 'Amazon Simple Storage Service'],
      [/Amazon Simple Fila de espera/gi, 'Amazon Simple Queue Service'],
      [/Servi(?:ço|co) de Fila Simples(?: da Amazon| Amazon)?/gi, 'Amazon Simple Queue Service'],
      [/Servi(?:ço|co) de Notifica(?:ção|cao) Simples(?: da Amazon| Amazon)?/gi, 'Amazon Simple Notification Service'],
      [/Servi(?:ço|co) de Banco de Dados Relacional(?: da Amazon| Amazon)?/gi, 'Amazon Relational Database Service'],
      [/Servi(?:ço|co) de Migra(?:ção|cao) de Banco de Dados AWS/gi, 'AWS Database Migration Service'],
      [/Cat[áa]logo de Servi(?:ço|co)s da AWS/gi, 'AWS Service Catalog'],
      [/Gerenciador de Acesso de Recursos AWS/gi, 'AWS Resource Access Manager'],
      [/Organiza(?:ções|coes) AWS/gi, 'AWS Organizations'],
      [/AWS Or(?:ç|c)amentos/gi, 'AWS Budgets'],
      [/or(?:ç|c)amentos da AWS/gi, 'AWS Budgets'],
      [/Torre de Controle/gi, 'AWS Control Tower'],
      [/Portal de Armazenamento/gi, 'AWS Storage Gateway'],
      [/Balancing de Carga Elastic/gi, 'Elastic Load Balancing'],
      [/load balancers? de aplica(?:tivos?|ções?|coes?)/gi, match => /s\b/i.test(match) ? 'Application Load Balancers' : 'Application Load Balancer'],
      [/Amazon DynamoDB Acelerador/gi, 'Amazon DynamoDB Accelerator'],
      [/acelerador Amazon DynamoDB/gi, 'Amazon DynamoDB Accelerator'],
      [/Amazon Glacier Deep Archive S3/gi, 'S3 Glacier Deep Archive'],
      [/port(?:al|ais) NAT/gi, match => /^portais/i.test(match) ? 'NAT Gateways' : 'NAT Gateway'],

      // Nomes de serviço e termos AWS que a tradução automática verteu literalmente.
      // O conteúdo original (data.js) usa a forma em inglês — "subnet" 120×, "Direct Connect" 36×,
      // "Savings Plans" 20×, "Object Lock" 9× — então isto restaura o termo, não muda o estilo.
      [/\bsub-redes\b/g, 'subnets'],
      [/\bSub-redes\b/g, 'Subnets'],
      [/\bsub-rede\b/g, 'subnet'],
      [/\bSub-rede\b/g, 'Subnet'],
      [/conex(?:ão|ao) de (?:reconhecimento|perscruta(?:ção|cao)|perscrutamento|espreitadela)(?: de| do| da)? VPC/gi, 'VPC peering'],
      [/conex(?:ões|oes) de (?:reconhecimento|perscruta(?:ção|cao)|perscrutamento|espreitadela)(?: de| do| da)? VPC/gi, 'VPC peerings'],
      [/(?:VPC )?(?:conex(?:ão|ao)|liga(?:ção|cao)) de perscrutamento/gi, 'VPC peering'],
      [/Port(?:ão|ao|al) d[ae] Internet/g, 'Internet Gateway'],
      [/port(?:ão|ao|al) d[ae] internet/gi, 'internet gateway'],
      [/VPN do Site ao Site/gi, 'Site-to-Site VPN'],
      [/VPN de site para site/gi, 'Site-to-Site VPN'],
      // "conexão direta" às vezes é literal ("não impede conexão direta por IP", "VPC Peering:
      // conexão direta, não transitiva"), então só troca quando nomeia mesmo o serviço.
      [/\bconex(?:ão|ao) direta (?:AWS|da AWS)\b/gi, 'AWS Direct Connect'],
      [/\bgateway de conex(?:ão|ao) direta\b/gi, 'Direct Connect gateway'],
      [/\bConex(?:ão|ao) Direta\b/g, 'Direct Connect'],
      [/(^|[.!?]\s|,\s|\be\s)Conex(?:ão|ao) direta\b/g, '$1Direct Connect'],
      [/\bportal de tr[âa]nsito(?: AWS)?\b/gi, 'AWS Transit Gateway'],
      [/\bperscrutamento\b|\bperscruta(?:ção|cao)\b|\bespreitadela\b/gi, 'peering'],
      [/\bPerscrutar\b/g, 'Fazer peering'],
      [/\bperscrutar\b/gi, 'fazer peering'],
      [/\bperscrutando\b/gi, 'com peering'],
      [/\bperscrutado[s]?\b|\bperscrutada[s]?\b/gi, 'com peering'],
      [/\breconhecimento VPC\b/gi, 'VPC peering'],
      [/\baponto para\b/gi, 'aponta para'],
      [/\bVia de entrada agregam\b/g, 'Transit VIF e TGW agregam'],
      [/Passagem VIF/gi, 'transit VIF'],
      [/transporte VIF transporte como rota/gi, 'transit VIF entrega a rota'],
      [/\btransporte VIF\b/gi, 'transit VIF'],
      [/Usar tr[âa]nsito\b/g, 'Usar Transit Gateway'],
      [/\bcentro de tr[âa]nsito de rede\b/gi, 'hub de rede'],
      [/load balancer de Rede \(NLB\)/gi, 'Network Load Balancer (NLB)'],
      [/balanceador de carga de rede/gi, 'Network Load Balancer'],
      [/load balancer de Rede/gi, 'Network Load Balancer'],
      [/load balancer de Aplica(?:ção|cao)/gi, 'Application Load Balancer'],
      [/Equil[íi]brio de Carga de Porta/gi, 'Gateway Load Balancer'],
      [/pontos? finais? (?:de |da |do )?VPC/gi, 'VPC endpoint'],
      [/\bponto final\b/gi, 'endpoint'],
      [/\bpontos finais\b/gi, 'endpoints'],
      [/Planos de poupan(?:ça|ca)/gi, 'Savings Plans'],
      [/Rastreamento de alvo/gi, 'target tracking'],
      [/Tempo de visibilidade/gi, 'visibility timeout'],
      [/longa vota(?:ção|cao)|vota(?:ção|cao) longa/gi, 'long polling'],
      [/Bloqueio de objetos/gi, 'Object Lock'],
      [/\bluz piloto\b/gi, 'pilot light'],
      [/aquecimento de espera/gi, 'warm standby'],
      [/Refor(?:ço|co)\/restaura(?:ção|cao)/gi, 'backup/restore'],
      [/ACLs da rede/gi, 'network ACLs'],
      [/ACL da rede/gi, 'network ACL'],
      [/Torre de Controle(?: da)? AWS/gi, 'AWS Control Tower'],
      [/Controle\. Torre/g, 'Control Tower'],
      [/zona de pouso/gi, 'landing zone'],
      [/F[áa]brica de Contas/g, 'Account Factory'],
      [/f[áa]brica de contas/gi, 'Account Factory'],
      [/Servi(?:ço|co) de busca aberta/gi, 'Amazon OpenSearch Service'],
      [/[ÔO]nibus de eventos/gi, 'event bus'],
      [/Alcanceabilidade Analisador/gi, 'Reachability Analyzer'],
      [/Instant[âa]neos R[áa]pidas Restaura(?:ção|cao)/gi, 'Fast Snapshot Restore'],
      [/Casos novos, mistos e escalonados em setembro/gi, 'Instance refresh, mixed instances e scheduled scaling'],
      [/escalonados em setembro/gi, 'scheduled scaling'],
      [/come(?:ços|cos) frios/gi, 'cold starts'],
      [/modo de capacidade provida/gi, 'modo de capacidade provisionada'],
      [/aparelhos virtuais/gi, 'virtual appliances'],
      [/Al[ée]m disso, escreva, TTL e invalida(?:ção|cao)\./g, 'Write-through, TTL e invalidação.'],
      [/AWS é de propriedade da AWS, AWS gerenciava e gerenciava as chaves do cliente\./g, 'Chaves AWS owned, AWS managed e customer managed.'],
      [/Fio SQS \(First In Fi/g, 'SQS FIFO (First-In Fi'],
      [/\bFio SQS\b/g, 'SQS FIFO'],
      [/SNS FIFO, encomenda,/g, 'SNS FIFO, ordenação,'],
      // "gateway" virou "porta"/"portal" em vários pontos.
      [/(?:Via )?Porta de Tr[âa]nsito/gi, 'Transit Gateway'],
      [/Endpoints de porta, interface/gi, 'Endpoints de gateway, interface'],
      [/endpoints? de porta\b/gi, 'gateway endpoint'],
      [/porta de entrada do (?:Conex(?:ão|ao) Direta|Direct Connect)/gi, 'Direct Connect gateway'],
      [/\bporta de entrada\b(?= (?:da|do|de) (?:internet|Internet|NAT))/gi, 'gateway'],
      [/tabela de rota est(?:á|a) configurada com porta de entrada/gi, 'tabela de rotas está configurada com o gateway'],
      // Títulos que ficaram com o termo em inglês no início ou com ponto final solto.
      [/^target tracking, passo, escala preditiva programada\.$/gm, 'Target tracking, step, scheduled e predictive scaling'],
      [/^visibility timeout, reten(?:ção|cao), atraso e long polling\.$/gm, 'Visibility timeout, retenção, atraso e long polling'],
      [/^event bus, regras/gm, 'Event bus, regras'],
      [/^network ACLs:/gm, 'Network ACLs:'],
      [/^backup\/restore, pilot light/gm, 'Backup/restore, pilot light'],
      // Concordância depois de trocar o termo traduzido pelo nome do serviço.
      [/\buma Direct Connect\b/g, 'uma conexão Direct Connect'],
      [/\bUma Direct Connect\b/g, 'Uma conexão Direct Connect'],
      [/\buma VPC peering\b/g, 'um VPC peering'],
      [/\bUma VPC peering\b/g, 'Um VPC peering'],
      [/\buma internet gateway\b/g, 'um internet gateway'],
      [/\bUma internet gateway\b/g, 'Um internet gateway'],
      [/\buma pilot light\b/g, 'uma estratégia pilot light'],
      [/\ba endpoint\b/g, 'o endpoint']
    ],
    en: [
      [/S3 budget/g, 'S3 bucket'],
      [/Amazon Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Amazon Quick Sight/g, 'Amazon QuickSight']
    ],
    es: [
      [/presupuesto S3/gi, 'bucket S3'],
      [/Portal de Atenci[oó]n al Cliente/g, 'customer gateway'],
      [/puerta de entrada privada virtual/gi, 'virtual private gateway'],
      // Mismo daño de traducción automática que en el paquete portugués: nombres de servicio AWS
      // traducidos literalmente. El contenido original usa la forma en inglés.
      [/\bsubredes\b/gi, 'subnets'],
      [/\bsubred\b/gi, 'subnet'],
      [/\bConexi[oó]n Directa\b/g, 'Direct Connect'],
      [/\bconexi[oó]n directa\b(?! con la base)/gi, 'Direct Connect'],
      [/una Direct Connect/g, 'una conexión Direct Connect'],
      [/Torre de Control(?: de)? AWS/gi, 'AWS Control Tower'],
      [/\bTorre de Control\b/gi, 'Control Tower'],
      [/zona de aterrizaje/gi, 'landing zone'],
      [/f[áa]brica de cuentas/gi, 'Account Factory'],
      [/\bluz piloto\b/gi, 'pilot light'],
      [/espera en caliente|reserva templada/gi, 'warm standby'],
      [/Planes de ahorro/gi, 'Savings Plans'],
      [/bus de eventos/gi, 'event bus'],
      [/sondeo largo|votaci[oó]n larga/gi, 'long polling'],
      [/puntos finales/gi, 'endpoints'],
      [/punto final/gi, 'endpoint'],
      [/pasarela de internet|puerta de enlace de internet/gi, 'internet gateway'],
      [/bloqueo de objetos/gi, 'Object Lock'],
      [/tiempo de visibilidad/gi, 'visibility timeout'],
      [/seguimiento de objetivo/gi, 'target tracking'],
      [/Amazon Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Kinesis Data Firehose/g, 'Amazon Data Firehose'],
      [/Amazon Quick Sight/g, 'Amazon QuickSight']
    ]
  };

  const saaScopeUpdates = {
    pt: {
      requesterPays: {
        study: { title: 'S3 Requester Pays e forma de upload', text: 'Requester Pays transfere ao solicitante autenticado o custo das requisições e da transferência de dados; o proprietário do bucket continua pagando pelo armazenamento. O cliente precisa declarar que aceita a cobrança em cada requisição compatível. Isso não torna o bucket público, não substitui autorização e não é o mesmo que URL pré-assinada. Para muitos objetos pequenos, avalie agregar arquivos e reduzir chamadas; para um objeto grande, multipart upload paraleliza partes e permite retomar somente as que falharam.' },
        decision: { question: 'Uma organização publica um grande conjunto de dados no S3 e quer que consumidores autorizados paguem pelas próprias leituras e transferências.', answer: 'Ative S3 Requester Pays e exija requisições autenticadas com a indicação de request payer. O proprietário continua responsável pelo custo de armazenamento.' },
        cheatsheet: { term: 'S3 Requester Pays', value: 'Solicitante autenticado paga requests e transferência; owner paga storage.' },
        flashcard: { q: 'Quem paga o quê no S3 Requester Pays?', a: 'O requester paga requisições e transferência compatíveis; o proprietário do bucket continua pagando o armazenamento.' },
        quiz: { q: 'Uma empresa mantém no S3 um dataset grande que será baixado por muitos parceiros autenticados. A empresa aceita pagar pelo armazenamento, mas quer que cada parceiro arque com suas próprias requisições e transferência. Qual opção atende diretamente ao requisito?', options: ['Distribuir URLs pré-assinadas e manter a cobrança no proprietário', 'Ativar S3 Requester Pays e exigir que o cliente confirme o request payer', 'Ativar S3 Transfer Acceleration para transferir a cobrança ao consumidor', 'Mover os objetos para S3 Intelligent-Tiering'], answer: 1, explanation: 'Requester Pays atribui ao solicitante autenticado os custos de requisição e transferência, enquanto o proprietário continua pagando o armazenamento. URL pré-assinada delega acesso, mas não transfere automaticamente a cobrança; Transfer Acceleration otimiza o caminho, e Intelligent-Tiering trata classes de armazenamento.' }
      },
      mediaTitle: 'Mídia e atualização de escopo v1.1',
      mediaText: 'Amazon Kinesis Video Streams ingere e armazena streams de vídeo de dispositivos para processamento. O Elastic Transcoder foi removido da lista oficial de serviços em escopo na revisão v1.1 do guia SAA-C03, publicada em 29 de outubro de 2026; não merece prioridade nesta preparação.'
    },
    en: {
      requesterPays: {
        study: { title: 'S3 Requester Pays and upload shape', text: 'Requester Pays shifts request and data-transfer charges to the authenticated requester; the bucket owner still pays for storage. The client must state that it accepts the charge on each supported request. This does not make the bucket public, does not replace authorization, and is not the same as a presigned URL. For many small objects, consider aggregation to reduce requests; for one large object, multipart upload parallelizes parts and retries only failed parts.' },
        decision: { question: 'An organization publishes a large dataset in S3 and wants authorized consumers to pay for their own reads and data transfer.', answer: 'Enable S3 Requester Pays and require authenticated requests that identify the request payer. The owner remains responsible for storage charges.' },
        cheatsheet: { term: 'S3 Requester Pays', value: 'Authenticated requester pays requests and transfer; owner pays storage.' },
        flashcard: { q: 'Who pays for what with S3 Requester Pays?', a: 'The requester pays supported requests and data transfer; the bucket owner continues to pay for storage.' },
        quiz: { q: 'A company stores a large dataset in S3 that many authenticated partners will download. The company accepts the storage charge but wants each partner to pay for its own requests and data transfer. Which option directly meets the requirement?', options: ['Distribute presigned URLs and keep charges with the owner', 'Enable S3 Requester Pays and require the client to confirm the request payer', 'Enable S3 Transfer Acceleration to shift charges to the consumer', 'Move the objects to S3 Intelligent-Tiering'], answer: 1, explanation: 'Requester Pays charges the authenticated requester for supported requests and transfer while the owner keeps the storage charge. A presigned URL delegates access but does not automatically shift billing; Transfer Acceleration optimizes the path, and Intelligent-Tiering manages storage classes.' }
      },
      mediaTitle: 'Media and the v1.1 scope update',
      mediaText: 'Amazon Kinesis Video Streams ingests and stores video streams from devices for processing. Elastic Transcoder was removed from the official in-scope list in revision v1.1 of the SAA-C03 exam guide, published on October 29, 2026, and should not be a study priority.'
    },
    es: {
      requesterPays: {
        study: { title: 'S3 Requester Pays y forma de carga', text: 'Requester Pays transfiere al solicitante autenticado el costo de las solicitudes y de la transferencia de datos; el propietario del bucket sigue pagando el almacenamiento. El cliente debe declarar que acepta el cobro en cada solicitud compatible. Esto no vuelve público el bucket, no sustituye la autorización y no equivale a una URL prefirmada. Para muchos objetos pequeños, considere agrupar archivos; para un objeto grande, multipart upload paraleliza partes y permite repetir solo las que fallaron.' },
        decision: { question: 'Una organización publica un gran conjunto de datos en S3 y quiere que los consumidores autorizados paguen sus propias lecturas y transferencias.', answer: 'Active S3 Requester Pays y exija solicitudes autenticadas que indiquen el request payer. El propietario continúa pagando el almacenamiento.' },
        cheatsheet: { term: 'S3 Requester Pays', value: 'El solicitante autenticado paga requests y transferencia; el owner paga storage.' },
        flashcard: { q: '¿Quién paga cada costo en S3 Requester Pays?', a: 'El requester paga las solicitudes y la transferencia compatibles; el propietario del bucket continúa pagando el almacenamiento.' },
        quiz: { q: 'Una empresa mantiene en S3 un dataset grande que descargarán muchos socios autenticados. La empresa acepta pagar el almacenamiento, pero quiere que cada socio pague sus propias solicitudes y transferencia. ¿Qué opción cumple directamente el requisito?', options: ['Distribuir URL prefirmadas y mantener la facturación en el propietario', 'Activar S3 Requester Pays y exigir que el cliente confirme el request payer', 'Activar S3 Transfer Acceleration para trasladar el cobro al consumidor', 'Mover los objetos a S3 Intelligent-Tiering'], answer: 1, explanation: 'Requester Pays cobra al solicitante autenticado las solicitudes y la transferencia compatibles, mientras el propietario mantiene el costo de almacenamiento. Una URL prefirmada delega acceso, pero no cambia automáticamente la facturación; Transfer Acceleration optimiza la ruta e Intelligent-Tiering administra clases de almacenamiento.' }
      },
      mediaTitle: 'Medios y actualización de alcance v1.1',
      mediaText: 'Amazon Kinesis Video Streams ingiere y almacena streams de vídeo de dispositivos para su procesamiento. Elastic Transcoder fue retirado de la lista oficial de servicios incluidos en la revisión v1.1 de la guía SAA-C03, publicada el 29 de octubre de 2026, y no debe ser una prioridad de estudio.'
    }
  };

  function walk(value, rules) {
    if (typeof value === 'string') return rules.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
    if (Array.isArray(value)) { value.forEach((item, index) => { value[index] = walk(item, rules); }); return value; }
    if (value && typeof value === 'object') { Object.keys(value).forEach(key => { value[key] = walk(value[key], rules); }); }
    return value;
  }

  function tokens(text) {
    return new Set(String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(word=>word.length>3));
  }
  function similarity(left,right){const a=tokens(left),b=tokens(right);const intersection=[...a].filter(word=>b.has(word)).length;return intersection/Math.max(1,a.size+b.size-intersection);}
  function markSemanticDuplicates(course) {
    for (const module of course.modules || []) {
      if (module.lab?.steps) module.lab.steps=module.lab.steps.filter(step=>!(/^(Cobertura do banco|Bank coverage|Cobertura del banco)/i.test(step)));
      const kept=[];
      for (const question of module.quiz || []) {
        const duplicate=kept.find(original=>similarity(original.q,question.q)>=0.82);
        if (duplicate) question.semanticDuplicate=true; else kept.push(question);
      }
    }
  }

  function applySaaScopeUpdate(language, course) {
    if (!course || course.__saaScopeV11Applied) return;
    const copy = saaScopeUpdates[language];
    const storage = (course.modules || []).find(module => module.id === '22');
    if (copy && storage) {
      const addition = copy.requesterPays;
      if (!storage.study.some(item => item.title === addition.study.title)) storage.study.push(addition.study);
      if (!storage.decisions.some(item => item.question === addition.decision.question)) storage.decisions.push(addition.decision);
      if (!storage.cheatsheet.some(item => item.term === addition.cheatsheet.term)) storage.cheatsheet.push(addition.cheatsheet);
      if (!storage.flashcards.some(item => item.q === addition.flashcard.q)) storage.flashcards.push(addition.flashcard);
      if (!storage.quiz.some(item => item.q === addition.quiz.q)) storage.quiz.push(addition.quiz);
    }
    const analytics = (course.modules || []).find(module => module.id === '41');
    if (copy && analytics) {
      const media = analytics.study.find(item => /Mídia|Media|Medios/i.test(item.title));
      if (media) { media.title = copy.mediaTitle; media.text = copy.mediaText; }
      analytics.cheatsheet = analytics.cheatsheet.filter(item => !/Elastic Transcoder/i.test(item.term));
    }
    Object.defineProperty(course, '__saaScopeV11Applied', { value: true, enumerable: false });
  }

  function applyToPacks(packs, useReplacements) {
    for (const [language, course] of Object.entries(packs || {})) {
      if (course && !course.__editorialFixesApplied) {
        if (useReplacements) walk(course, replacements[language] || []);
        if (useReplacements) applySaaScopeUpdate(language, course);
        markSemanticDuplicates(course);
        Object.defineProperty(course, '__editorialFixesApplied', { value: true, enumerable: false });
      }
    }
  }

  window.applyEditorialFixes = () => {
    // AWS course: terminology fixes (Kinesis/QuickSight typos etc.) plus semantic-duplicate detection.
    applyToPacks(window.COURSE_TRANSLATIONS, true);
    // Azure (AZ-104) course: same semantic-duplicate detection. The AWS-specific terminology
    // replacements above don't apply here, so `useReplacements` stays false.
    applyToPacks(window.AZ104_TRANSLATIONS, false);
  };
  window.applyEditorialFixes();

  // Keep established cloud vocabulary in English, including questions added by later layers.
  // Only explicit technical phrases are replaced; generic prose keeps its original language.
  const technicalTerms = {
    pt: [
      [/\bInspetor\b/g, 'Inspector'],
      [/\bDetetive\b/g, 'Detective'],
      [/\bAmazon Escudo\b/gi, 'AWS Shield'],
      [/\bpontos de acesso (?:Amazon )?S3\b/gi, 'Amazon S3 Access Points'],
      [/\bgrupos? de seguran[çc]a(?:s)?\b/gi, match => /^grupos/i.test(match)?'Security Groups':'Security Group'],
      [/\blistas? de controle de acesso (?:de|da|à) rede\b/gi, 'Network ACLs'],
      [/\bACLs? de rede\b/gi, match => /^ACLs/i.test(match)?'Network ACLs':'Network ACL'],
      [/\bsub-redes\b/gi, 'subnets'], [/\bsub-rede\b/gi, 'subnet'],
      [/\bbalanceador(?:es)? de carga de aplica[çc][ãa]o\b/gi, 'Application Load Balancer'],
      [/\bbalanceador(?:es)? de carga de rede\b/gi, 'Network Load Balancer'],
      [/\bbalanceador(?:es)? de carga\b/gi, 'load balancer'],
      [/\bmodelo(?:s)? de (?:lan[çc]amento|inicializa[çc][ãa]o)\b/gi, 'Launch Template'],
      [/\binst[âa]ncias reservadas\b/gi, 'Reserved Instances'],
      [/\bcasos reservados\b/gi, 'Reserved Instances'],
      [/\bcasos pontuais\b/gi, 'Spot Instances'],
      [/\binst[âa]ncias (?:de lugar|pontuais|spot)\b/gi, 'Spot Instances'],
      [/\b(?:inst[âa]ncias|casos) sob demanda\b/gi, 'On-Demand Instances'],
      [/\bplanos de (?:poupan[çc]a|economia)\b/gi, 'Savings Plans'],
      [/\bport[ãa]o de internet\b/gi, 'Internet Gateway'],
      [/\bgateway de tr[âa]nsito\b/gi, 'Transit Gateway'],
      [/\bbloqueio de objetos\b/gi, 'Object Lock'],
      [/\bzona de disponibilidade\b/gi, 'Availability Zone'],
      [/\bzonas de disponibilidade\b/gi, 'Availability Zones'],
      [/\bgrupos? de destino\b/gi, 'target group'],
      [/\bverifica(?:ç|c)(?:ã|a)o(?:es)? de integridade\b/gi, 'health check'],
      [/\br[ée]plicas? de leitura\b/gi, 'Read Replica'],
      [/\bfilas? de mensagens mortas\b/gi, 'dead-letter queue'],
      [/\bchaves? de parti(?:ç|c)(?:ã|a)o\b/gi, 'partition key'],
      [/\bparti(?:ç|c)(?:ã|a)o quente\b/gi, 'hot partition'],
      [/\binicializa(?:ç|c)(?:ã|a)o a frio\b/gi, 'cold start'],
      [/\bconcorr[êe]ncia provisionada\b/gi, 'provisioned concurrency'],
      [/\bconcorr[êe]ncia reservada\b/gi, 'reserved concurrency'],
      [/\blocaliza(?:ç|c)(?:ã|a)o(?:es)? de borda\b/gi, 'edge location'],
      [/\bpol[ií]ticas? de ciclo de vida\b/gi, 'lifecycle policy'],
      [/\bimplanta(?:ç|c)(?:ã|a)o azul[/-]verde\b/gi, 'blue/green deployment'],
      [/\bcargas? de trabalho\b/gi, 'workload'],
      [/\bvaz[ãa]o\b/gi, 'throughput']
    ],
    es: [
      [/\bgrupos de seguridad\b/gi, 'Security Groups'], [/\bgrupo de seguridad\b/gi, 'Security Group'],
      [/\bsubredes\b/gi, 'subnets'], [/\bsubred\b/gi, 'subnet'],
      [/\bbalanceador(?:es)? de carga de aplicaciones\b/gi, 'Application Load Balancer'],
      [/\bbalanceador(?:es)? de carga de red\b/gi, 'Network Load Balancer'],
      [/\binstancias reservadas\b/gi, 'Reserved Instances'],
      [/\bgrupos? de destino\b/gi, 'target group'],
      [/\bcomprobaciones? de estado\b/gi, 'health check'],
      [/\br[ée]plicas? de lectura\b/gi, 'Read Replica'],
      [/\bcolas? de mensajes muertos\b/gi, 'dead-letter queue'],
      [/\bclaves? de partici[oó]n\b/gi, 'partition key'],
      [/\bpartici[oó]n caliente\b/gi, 'hot partition'],
      [/\binicio en fr[ií]o\b/gi, 'cold start'],
      [/\bubicaciones? de borde\b/gi, 'edge location'],
      [/\bpol[ií]ticas? de ciclo de vida\b/gi, 'lifecycle policy'],
      [/\bcargas? de trabajo\b/gi, 'workload'],
      [/\brendimiento de transferencia\b/gi, 'throughput']
    ]
  };
  window.preserveTechnicalTerms = (course, language) => {
    if (!course || !technicalTerms[language] || course.__technicalTermsApplied) return;
    for (const module of course.modules || []) {
      // Retain identifiers, options, and answer indexes: only strings in learning content change.
      walk(module, technicalTerms[language]);
      if(language==='pt'&&module.id==='18')walk(module,[[/\binst[âa]ncias locais\b/gi,'Spot Instances']]);
    }
    Object.defineProperty(course, '__technicalTermsApplied', {value:true, enumerable:false});
  };
})();
