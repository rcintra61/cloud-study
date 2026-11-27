// Reviewed service recall cards: definition, purpose, example, and decisive distinction.
// Existing titles, IDs, order, optional cards, and learner ratings remain unchanged.
// Editorial review: 2026-11-15. See docs/FLASHCARD-EDITORIAL-POLICY.md.
(() => {
  const rows=[
  [
    "Amazon Macie",
    "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    "O que é: Serviço que descobre e classifica dados sensíveis em objetos do Amazon S3.\nPropósito: “Onde há dados sensíveis nos meus buckets S3?”\nExemplo: Encontrar documentos com dados pessoais antes de revisar sua proteção.\nPara lembrar: Macie classifica o conteúdo de dados no S3; GuardDuty procura sinais de ameaça. Identificar dados sensíveis não equivale a corrigir suas permissões automaticamente.",
    "What it is: A service that discovers and classifies sensitive data in Amazon S3 objects.\nPurpose: “Where is sensitive data in my S3 buckets?”\nExample: Find documents containing personal data before reviewing their protection.\nRemember: Macie classifies S3 data content; GuardDuty looks for threats. Finding sensitive data does not automatically fix its permissions.",
    "Qué es: Servicio que descubre y clasifica datos sensibles en objetos Amazon S3.\nPropósito: “¿Dónde hay datos sensibles en mis buckets S3?”\nEjemplo: Encontrar documentos con datos personales antes de revisar su protección.\nRecuerda: Macie clasifica contenido S3; GuardDuty busca amenazas. Identificar datos sensibles no corrige automáticamente sus permisos."
  ],
  [
    "Amazon GuardDuty",
    "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html",
    "O que é: Detector gerenciado de ameaças que analisa sinais de atividade suspeita no ambiente AWS.\nPropósito: “Como identifico sinais de ameaça no ambiente AWS?”\nExemplo: Receber um finding sobre comportamento suspeito de uma credencial.\nPara lembrar: Pense no alarme de segurança; não no classificador de dados pessoais.",
    "What it is: A managed threat detector analyzing signals of suspicious activity in AWS.\nPurpose: “How do I identify threat signals in AWS?”\nExample: Receive a finding about suspicious credential activity.\nRemember: Think security alarm, not personal-data classifier.",
    "Qué es: Detector administrado de amenazas que analiza señales de actividad sospechosa en AWS.\nPropósito: “¿Cómo identifico señales de amenaza en AWS?”\nEjemplo: Recibir un finding sobre actividad sospechosa de una credencial.\nRecuerda: Piensa en una alarma, no en un clasificador de datos personales."
  ],
  [
    "AWS Security Hub",
    "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html",
    "O que é: Central de segurança que reúne findings, ou achados, de serviços integrados e ajuda a priorizar riscos.\nPropósito: “Onde reúno os alertas e a postura de segurança?”\nExemplo: Reunir findings do GuardDuty e Inspector para priorizar a investigação.\nPara lembrar: Pense no painel que reúne os alertas; ele não substitui os detectores.",
    "What it is: A security hub combining integrated-service findings and helping prioritize risks.\nPurpose: “Where do I bring security findings and posture together?”\nExample: Combine GuardDuty and Inspector findings to prioritize investigation.\nRemember: Think consolidated dashboard; it does not replace the detectors.",
    "Qué es: Central de seguridad que reúne findings, o hallazgos, de servicios integrados y ayuda a priorizar riesgos.\nPropósito: “¿Dónde reúno findings y postura de seguridad?”\nEjemplo: Reunir findings de GuardDuty e Inspector para priorizar la investigación.\nRecuerda: Es el panel de alertas; no sustituye a los detectores."
  ],
  [
    "Amazon Detective",
    "https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html",
    "O que é: Serviço de investigação que relaciona eventos e entidades para analisar atividades suspeitas.\nPropósito: “Como investigo o contexto de uma atividade suspeita?”\nExemplo: Relacionar uma identidade, um endereço IP e eventos de um incidente.\nPara lembrar: GuardDuty alerta sobre ameaças; Detective ajuda a investigar relações e o contexto do incidente.",
    "What it is: An investigation service connecting events and entities to analyze suspicious activity.\nPurpose: “How do I investigate suspicious activity in context?”\nExample: Connect an identity, an IP address, and incident events.\nRemember: GuardDuty raises threat findings; Detective helps investigate relationships and incident context.",
    "Qué es: Servicio de investigación que relaciona eventos y entidades para analizar actividad sospechosa.\nPropósito: “¿Cómo investigo el contexto de actividad sospechosa?”\nEjemplo: Relacionar una identidad, una dirección IP y eventos de un incidente.\nRecuerda: GuardDuty alerta sobre amenazas; Detective ayuda a investigar relaciones y contexto del incidente."
  ],
  [
    "Amazon Inspector",
    "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html",
    "O que é: Serviço que identifica vulnerabilidades de software e exposição de rede em workloads compatíveis.\nPropósito: “Quais workloads têm vulnerabilidades de software?”\nExemplo: Identificar um pacote vulnerável em uma instância EC2 compatível.\nPara lembrar: Falha de software aponta para Inspector; ameaça em atividade aponta para GuardDuty.",
    "What it is: A service identifying software vulnerabilities and network exposure in supported workloads.\nPurpose: “Which workloads have software vulnerabilities?”\nExample: Identify a vulnerable package on a supported EC2 instance.\nRemember: Software weakness suggests Inspector; suspicious activity suggests GuardDuty.",
    "Qué es: Servicio que identifica vulnerabilidades de software y exposición de red en workloads compatibles.\nPropósito: “¿Qué workloads tienen vulnerabilidades de software?”\nEjemplo: Identificar un paquete vulnerable en una instancia EC2 compatible.\nRecuerda: Debilidad del software: Inspector; actividad sospechosa: GuardDuty."
  ],
  [
    "AWS WAF",
    "https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html",
    "O que é: Firewall de aplicações web: filtra requisições HTTP/HTTPS por regras de proteção.\nPropósito: “Como filtro requisições maliciosas da minha aplicação web?”\nExemplo: Aplicar uma regra contra SQL injection diante de um ALB.\nPara lembrar: Atua na aplicação; não classifica objetos S3 nem é um agregador de findings.",
    "What it is: A web application firewall filtering HTTP/HTTPS requests through protection rules.\nPurpose: “How do I filter malicious web requests?”\nExample: Apply a SQL injection rule in front of an ALB.\nRemember: It protects applications; it does not classify S3 data or aggregate security findings.",
    "Qué es: Firewall de aplicaciones web que filtra solicitudes HTTP/HTTPS con reglas de protección.\nPropósito: “¿Cómo filtro solicitudes web maliciosas?”\nEjemplo: Aplicar una regla contra SQL injection delante de un ALB.\nRecuerda: Protege aplicaciones; no clasifica datos S3 ni agrega findings."
  ],
  [
    "AWS Shield Advanced",
    "https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html",
    "O que é: Proteção gerenciada contra DDoS com recursos avançados.\nPropósito: “Como amplio a proteção e o suporte contra ataques DDoS?”\nExemplo: Proteger uma aplicação crítica com os recursos adicionais do plano Advanced.\nPara lembrar: DDoS tenta esgotar a disponibilidade; WAF examina requisições da aplicação.",
    "What it is: Managed DDoS protection with advanced capabilities.\nPurpose: “How do I extend DDoS protection and support?”\nExample: Protect a critical application with the additional Advanced plan capabilities.\nRemember: DDoS targets availability; WAF examines application requests.",
    "Qué es: Protección administrada avanzada contra DDoS.\nPropósito: “¿Cómo amplío la protección y el soporte frente a DDoS?”\nEjemplo: Proteger una aplicación crítica con las capacidades adicionales del plan Advanced.\nRecuerda: DDoS ataca la disponibilidad; WAF examina solicitudes de la aplicación."
  ],
  [
    "AWS Firewall Manager",
    "https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html",
    "O que é: Administrador central de políticas de proteção para múltiplas contas e recursos AWS.\nPropósito: “Como mantenho regras de proteção consistentes entre contas?”\nExemplo: Distribuir uma política WAF para aplicações de várias contas da organização.\nPara lembrar: Pense no administrador central das regras; não em um classificador de dados.",
    "What it is: A central protection-policy administrator for multiple AWS accounts and resources.\nPurpose: “How do I keep protection policies consistent across accounts?”\nExample: Distribute a WAF policy to applications across organization accounts.\nRemember: Think central policy administrator, not data classifier.",
    "Qué es: Administrador central de políticas de protección para varias cuentas y recursos AWS.\nPropósito: “¿Cómo mantengo políticas de protección consistentes entre cuentas?”\nEjemplo: Distribuir una política WAF a aplicaciones de varias cuentas de la organización.\nRecuerda: Es el administrador central de reglas, no un clasificador de datos."
  ],
  [
    "AWS Config",
    "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
    "O que é: Registra configurações de recursos e avalia regras de conformidade.\nPropósito: “Como acompanho configurações e verifico conformidade?”\nExemplo: Detectar quando um Security Group passa a permitir acesso que uma regra proíbe.\nPara lembrar: Config acompanha como o recurso está configurado e sua conformidade; CloudTrail registra quem realizou operações.",
    "What it is: Records resource configurations and evaluates compliance rules.\nPurpose: “How do I track configuration and evaluate compliance?”\nExample: Detect when a Security Group allows access prohibited by a compliance rule.\nRemember: Config tracks resource configuration and compliance; CloudTrail records who performed operations.",
    "Qué es: Registra configuraciones de recursos y evalúa reglas de conformidad.\nPropósito: “¿Cómo sigo configuraciones y evalúo conformidad?”\nEjemplo: Detectar cuándo un Security Group permite un acceso prohibido por una regla.\nRecuerda: Config sigue configuración y conformidad; CloudTrail registra quién realizó operaciones."
  ],
  [
    "AWS CloudTrail",
    "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
    "O que é: auditoria de atividade na conta: quem fez qual chamada, quando e sobre qual recurso.\nPropósito: “Quem fez uma alteração na minha conta AWS?”\nExemplo: Investigar qual identidade excluiu um recurso e quando isso ocorreu.\nPara lembrar: O histórico mostra eventos recentes de gerenciamento; trails permitem retenção planejada no S3. Eventos de dados, como acesso a objetos S3, exigem seleção própria. CloudTrail audita atividade; CloudWatch acompanha a operação.",
    "What it is: account activity auditing: who called what, when, and on which resource.\nPurpose: “Who changed something in my AWS account?”\nExample: Investigate which identity deleted a resource and when.\nRemember: History shows recent management events; trails support planned S3 retention. Data events such as S3 object access require separate selection. CloudTrail audits activity; CloudWatch monitors operation.",
    "Qué es: audita actividad de cuenta: quién llamó qué, cuándo y sobre qué recurso.\nPropósito: “¿Quién cambió algo en mi cuenta AWS?”\nEjemplo: Investigar qué identidad eliminó un recurso y cuándo ocurrió.\nRecuerda: El historial muestra eventos recientes de gestión; trails permiten retención en S3. Eventos de datos, como acceso a objetos S3, requieren selección propia. CloudTrail audita actividad; CloudWatch vigila operación."
  ],
  [
    "Amazon S3",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    "O que é: armazenamento de objetos em buckets; não é um disco de servidor.\nPropósito: “Onde guardo arquivos como objetos, sem administrar discos?”\nExemplo: Guardar imagens de um site ou arquivos de um data lake em buckets privados.\nPara lembrar: Escolha a classe pelo acesso e pela recuperação. Versioning guarda versões; Lifecycle automatiza transição e expiração; Object Lock protege retenção. Policies controlam acesso; presigned URLs permitem acesso temporário.",
    "What it is: object storage in buckets, not a server disk.\nPurpose: “Where do I store objects without managing disks?”\nExample: Store website images or data-lake files in private buckets.\nRemember: Choose a class by access and retrieval needs. Versioning retains versions; Lifecycle automates transitions and expiration; Object Lock protects retention. Policies control access; presigned URLs grant temporary access.",
    "Qué es: almacena objetos en buckets; no es un disco de servidor.\nPropósito: “¿Dónde guardo objetos sin administrar discos?”\nEjemplo: Guardar imágenes de un sitio o archivos de un data lake en buckets privados.\nRecuerda: Elige clase según acceso y recuperación. Versioning guarda versiones; Lifecycle automatiza transiciones y expiración; Object Lock protege retención. Policies controlan acceso; presigned URLs dan acceso temporal."
  ],
  [
    "Amazon S3 Standard-IA",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: Objetos pouco acessados com recuperação imediata e armazenamento redundante entre AZs.\nPropósito: “Como economizo em objetos pouco acessados sem esperar restauração?”\nExemplo: Guardar uma cópia de recuperação raramente lida que precisa de acesso imediato.\nPara lembrar: Compare custo de recuperação e duração mínima; One Zone-IA não oferece a mesma resiliência entre AZs.",
    "What it is: Infrequently accessed objects with immediate retrieval and storage redundancy across AZs.\nPurpose: “How do I save on infrequently accessed objects without waiting for restore?”\nExample: Store a rarely read recovery copy that needs immediate access.\nRemember: Consider retrieval costs and minimum duration; One Zone-IA lacks the same cross-AZ resilience.",
    "Qué es: Objetos de acceso infrecuente con recuperación inmediata y redundancia entre AZs.\nPropósito: “¿Cómo ahorro en objetos poco usados sin esperar restauración?”\nEjemplo: Guardar una copia de recuperación poco leída que exige acceso inmediato.\nRecuerda: Considera costo de recuperación y duración mínima; One Zone-IA no ofrece la misma resiliencia entre AZs."
  ],
  [
    "Amazon EBS",
    "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html",
    "O que é: volumes de bloco persistentes para EC2, como discos.\nPropósito: “Qual disco persistente posso conectar à minha instância EC2?”\nExemplo: Manter o sistema operacional e os arquivos de um banco em um volume.\nPara lembrar: O volume pertence a uma AZ; snapshots permitem recuperação e criação de volumes em outra AZ. SSD prioriza operações; HDD, transferência sequencial. EFS/FSx compartilham arquivos; S3 guarda objetos.",
    "What it is: persistent EC2 block volumes, similar to disks.\nPurpose: “What persistent disk can I attach to EC2?”\nExample: Keep an operating system and database files on a volume.\nRemember: A volume belongs to one AZ; snapshots enable recovery and volumes in another AZ. SSD favors operations; HDD favors sequential throughput. EFS/FSx share files; S3 stores objects.",
    "Qué es: volúmenes de bloques persistentes para EC2, similares a discos.\nPropósito: “¿Qué disco persistente puedo conectar a EC2?”\nEjemplo: Guardar el sistema operativo y archivos de una base de datos en un volumen.\nRecuerda: El volumen pertenece a una AZ; snapshots permiten recuperación y volúmenes en otra AZ. SSD prioriza operaciones; HDD, transferencia secuencial. EFS/FSx comparten archivos; S3 guarda objetos."
  ],
  [
    "Amazon EFS",
    "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html",
    "O que é: sistema de arquivos compartilhado, acessado por NFS e comum em aplicações Linux.\nPropósito: “Como várias aplicações Linux usam os mesmos arquivos?”\nExemplo: Compartilhar uploads entre instâncias de uma aplicação distribuída.\nPara lembrar: Regional protege dados entre AZs; One Zone concentra dados em uma AZ. EBS fornece blocos; EFS compartilha arquivos NFS; FSx oferece sistemas especializados.",
    "What it is: shared file storage accessed through NFS, common for Linux applications.\nPurpose: “How can several Linux applications use the same files?”\nExample: Share uploaded files across distributed application instances.\nRemember: Regional protects data across AZs; One Zone keeps data in one AZ. EBS provides blocks; EFS shares NFS files; FSx offers specialized filesystems.",
    "Qué es: archivos compartidos mediante NFS, habituales en aplicaciones Linux.\nPropósito: “¿Cómo usan varias aplicaciones Linux los mismos archivos?”\nEjemplo: Compartir archivos subidos entre instancias de una aplicación distribuida.\nRecuerda: Regional protege datos entre AZs; One Zone concentra datos en una AZ. EBS ofrece bloques; EFS comparte archivos NFS; FSx ofrece sistemas especializados."
  ],
  [
    "Amazon EC2",
    "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
    "O que é: máquinas virtuais; você administra sistema operacional e aplicações.\nPropósito: “Como executo uma aplicação com controle do sistema operacional?”\nExemplo: Instalar um software que exige configuração própria do servidor.\nPara lembrar: Escolha a família pelo gargalo. On-Demand é flexível; Spot pode ser interrompida; compromissos podem reduzir custo. Para disponibilidade, combine várias AZs, balanceamento e Auto Scaling.",
    "What it is: virtual machines whose operating system and applications you manage.\nPurpose: “How do I run an application with operating-system control?”\nExample: Install software requiring custom server configuration.\nRemember: Choose the family by bottleneck. On-Demand is flexible; Spot can be interrupted; commitments can reduce cost. For availability, combine AZs, load balancing, and Auto Scaling.",
    "Qué es: máquinas virtuales cuyo sistema operativo y aplicaciones administras.\nPropósito: “¿Cómo ejecuto una aplicación controlando el sistema operativo?”\nEjemplo: Instalar software que exige configuración propia del servidor.\nRecuerda: Elige familia según el límite. On-Demand es flexible; Spot puede interrumpirse; compromisos pueden reducir costo. Para disponibilidad, combina AZs, balanceo y Auto Scaling."
  ],
  [
    "AWS Lambda",
    "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
    "O que é: executa código por eventos sem administrar servidores.\nPropósito: “Como executo uma tarefa quando acontece um evento, sem cuidar de servidores?”\nExemplo: Gerar uma miniatura quando uma imagem chega ao S3.\nPara lembrar: Estado durável fica fora da função. Eventos podem ser repetidos: evite efeitos duplicados. Escala da função não garante capacidade do banco. Para processos longos ou controle do sistema operacional, compare containers/EC2.",
    "What it is: event-driven code without server administration.\nPurpose: “How do I run event-driven tasks without managing servers?”\nExample: Generate a thumbnail when an image arrives in S3.\nRemember: Keep durable state outside the function. Events can repeat: avoid duplicate effects. Function scaling does not guarantee database capacity. For long-running work or OS control, compare containers/EC2.",
    "Qué es: ejecuta código por eventos sin administrar servidores.\nPropósito: “¿Cómo ejecuto tareas por eventos sin administrar servidores?”\nEjemplo: Generar una miniatura cuando una imagen llega a S3.\nRecuerda: Guarda estado duradero fuera de la función. Eventos pueden repetirse: evita efectos duplicados. Escalar la función no garantiza capacidad de la base. Para tareas largas o control del sistema, compara containers/EC2."
  ],
  [
    "AWS Fargate",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: capacidade serverless para executar containers em ECS ou EKS sem gerenciar nodes.\nPropósito: “Como executo containers sem administrar as máquinas que os hospedam?”\nExemplo: Executar tasks do ECS sem manter um grupo próprio de instâncias EC2.\nPara lembrar: ECS/EKS orquestram; Fargate fornece o compute.",
    "What it is: serverless compute for ECS tasks or EKS pods without managing nodes.\nPurpose: “How do I run containers without managing their host machines?”\nExample: Run ECS tasks without maintaining an EC2 instance group.\nRemember: ECS/EKS orchestrate; Fargate supplies compute.",
    "Qué es: compute serverless para containers ECS o EKS.\nPropósito: “¿Cómo ejecuto containers sin administrar sus máquinas anfitrionas?”\nEjemplo: Ejecutar tasks de ECS sin mantener un grupo de instancias EC2.\nRecuerda: ECS/EKS orquestan; Fargate aporta compute."
  ],
  [
    "Amazon SQS",
    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html",
    "O que é: fila que guarda trabalho até os consumidores conseguirem processá-lo; desacopla sistemas e absorve picos.\nPropósito: “Como guardo trabalho até o consumidor conseguir processá-lo?”\nExemplo: Enfileirar pedidos durante um pico e processá-los no ritmo disponível.\nPara lembrar: Standard pode repetir entregas; FIFO preserva ordem por grupo e deduplica. Receber não exclui: processe e confirme removendo a mensagem. Visibility timeout oculta temporariamente; DLQ separa mensagens problemáticas.",
    "What it is: queues work until consumers can process it, decoupling systems and absorbing spikes.\nPurpose: “How do I hold work until consumers can process it?”\nExample: Queue orders during a traffic spike and process them at available capacity.\nRemember: Standard can redeliver; FIFO orders within groups and deduplicates. Receiving does not delete: process successfully and remove the message. Visibility timeout hides temporarily; a DLQ isolates problematic messages.",
    "Qué es: guarda trabajo hasta que los consumidores puedan procesarlo; desacopla y absorbe picos.\nPropósito: “¿Cómo guardo trabajo hasta que el consumidor pueda procesarlo?”\nEjemplo: Encolar pedidos durante un pico y procesarlos según la capacidad disponible.\nRecuerda: Standard puede repetir entregas; FIFO ordena por grupo y deduplica. Recibir no elimina: procesa y borra el mensaje tras éxito. Visibility timeout oculta temporalmente; DLQ separa mensajes problemáticos."
  ],
  [
    "Amazon SNS",
    "https://docs.aws.amazon.com/sns/latest/dg/welcome.html",
    "O que é: publicação/assinatura; distribui uma mensagem a vários destinos inscritos em um tópico.\nPropósito: “Como entrego o mesmo evento a vários sistemas?”\nExemplo: Publicar um pedido confirmado para filas independentes de faturamento e estoque.\nPara lembrar: SNS distribui; SQS guarda trabalho. Para cada consumidor receber sua cópia e trabalhar no próprio ritmo, use um tópico com uma fila por consumidor. Filtros selecionam mensagens por inscrição.",
    "What it is: publish/subscribe messaging distributes one message to topic subscribers.\nPurpose: “How do I deliver the same event to several systems?”\nExample: Publish an order confirmation to separate billing and inventory queues.\nRemember: SNS distributes; SQS holds work. For independent copies and processing rates, use a topic with one queue per consumer. Subscription filters select messages.",
    "Qué es: publicación/suscripción distribuye un mensaje a los suscriptores del tópico.\nPropósito: “¿Cómo entrego el mismo evento a varios sistemas?”\nEjemplo: Publicar un pedido confirmado para colas independientes de facturación e inventario.\nRecuerda: SNS distribuye; SQS guarda trabajo. Para copias y ritmos independientes, usa un tópico con una cola por consumidor. Los filtros seleccionan mensajes por suscripción."
  ],
  [
    "AWS Step Functions",
    "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    "O que é: orquestra um processo em etapas, chamando Lambda e outros serviços.\nPropósito: “Como coordeno as etapas de um processo e suas falhas?”\nExemplo: Validar um pedido, cobrar e confirmar, com tentativas e caminhos de erro.\nPara lembrar: Coordena sequência, decisões, paralelismo e tratamento de falhas; as tarefas executam o trabalho. EventBridge encaminha eventos, enquanto Step Functions descreve o fluxo de etapas.",
    "What it is: orchestrates multi-step processes by invoking Lambda and other services.\nPurpose: “How do I coordinate process steps and failures?”\nExample: Validate an order, charge, and confirm with retries and error paths.\nRemember: Coordinates sequence, decisions, parallel work, and failures; tasks perform the work. EventBridge routes events; Step Functions describes the step-by-step workflow.",
    "Qué es: orquesta procesos por etapas llamando Lambda y otros servicios.\nPropósito: “¿Cómo coordino pasos de un proceso y sus fallos?”\nEjemplo: Validar un pedido, cobrar y confirmar con reintentos y rutas de error.\nRecuerda: Coordina secuencia, decisiones, paralelismo y fallos; las tareas ejecutan el trabajo. EventBridge enruta eventos; Step Functions describe el flujo de pasos."
  ],
  [
    "Amazon Athena",
    "https://docs.aws.amazon.com/athena/latest/ug/what-is.html",
    "O que é: Consulta dados no S3 usando SQL sem administrar clusters de consulta.\nPropósito: “Como consulto arquivos no S3 com SQL sem manter um servidor de consultas?”\nExemplo: Analisar logs de acesso armazenados no S3.\nPara lembrar: Pense em analisar arquivos onde já estão; não em carregar tudo num banco primeiro.",
    "What it is: Queries S3 data using SQL without managing query clusters.\nPurpose: “How do I query S3 files with SQL without running a query server?”\nExample: Analyze access logs stored in S3.\nRemember: Think analyzing files where they already reside, not loading everything into a database first.",
    "Qué es: Consulta datos en S3 con SQL sin administrar clusters de consulta.\nPropósito: “¿Cómo consulto archivos S3 con SQL sin mantener un servidor de consultas?”\nEjemplo: Analizar logs de acceso guardados en S3.\nRecuerda: Piensa en analizar los archivos donde están, no en cargarlos primero en una base de datos."
  ],
  [
    "AWS Glue",
    "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
    "O que é: Descobre, cataloga e transforma dados para integração e analytics.\nPropósito: “Como preparo e descrevo dados para análise?”\nExemplo: Catalogar arquivos de vendas e transformá-los antes das consultas.\nPara lembrar: Data Catalog descreve os dados; jobs ETL transformam os dados; Athena consulta.",
    "What it is: Discovers, catalogs, and transforms data for integration and analytics.\nPurpose: “How do I prepare and describe data for analysis?”\nExample: Catalog sales files and transform them before querying.\nRemember: The Data Catalog describes data; ETL jobs transform it; Athena queries it.",
    "Qué es: Descubre, cataloga y transforma datos para integración y analytics.\nPropósito: “¿Cómo preparo y describo datos para análisis?”\nEjemplo: Catalogar archivos de ventas y transformarlos antes de consultarlos.\nRecuerda: Data Catalog describe; los jobs ETL transforman; Athena consulta."
  ],
  [
    "Amazon Route 53",
    "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html",
    "O que é: DNS que traduz nomes de domínio em destinos de acesso.\nPropósito: “Como o nome do meu site aponta para o destino adequado?”\nExemplo: Usar DNS failover para apontar a um destino de recuperação saudável.\nPara lembrar: Políticas escolhem destinos por critérios como peso, latência ou failover. Health checks ajudam a evitar destinos não saudáveis. O cache DNS pode atrasar mudanças. Route 53 resolve nomes; não replica dados nem substitui um load balancer.",
    "What it is: DNS translates domain names into access destinations.\nPurpose: “How does my website name point to the appropriate destination?”\nExample: Use DNS failover to point to a healthy recovery endpoint.\nRemember: Policies select destinations by weight, latency, or failover. Health checks help avoid unhealthy targets. DNS caching can delay changes. Route 53 resolves names; it does not replicate data or replace load balancers.",
    "Qué es: DNS traduce nombres de dominio en destinos de acceso.\nPropósito: “¿Cómo apunta el nombre de mi sitio al destino adecuado?”\nEjemplo: Usar DNS failover para apuntar a un destino de recuperación saludable.\nRecuerda: Las políticas eligen destinos por peso, latencia o failover. Health checks ayudan a evitar destinos no saludables. La caché DNS puede retrasar cambios. Route 53 resuelve nombres; no replica datos ni sustituye balanceadores."
  ],
  [
    "Amazon CloudFront",
    "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
    "O que é: CDN que entrega conteúdo por pontos de presença próximos do usuário, reduzindo latência e acessos ao origin.\nPropósito: “Como entrego conteúdo com menor latência aos usuários distantes?”\nExemplo: Servir imagens de um origin S3 por pontos de presença próximos dos usuários.\nPara lembrar: Origin é a fonte, como S3 ou servidor HTTP. O cache guarda cópias do conteúdo. OAC protege o origin S3; signed URLs/cookies restringem acesso do usuário. Route 53 resolve nomes; CloudFront entrega conteúdo.",
    "What it is: CDN delivering content near users to reduce latency and origin requests.\nPurpose: “How do I deliver content with lower latency to distant users?”\nExample: Serve images from an S3 origin through locations near users.\nRemember: The origin is the source, such as S3 or an HTTP server. Caching retains content copies. OAC protects the S3 origin; signed URLs/cookies restrict viewer access. Route 53 resolves names; CloudFront delivers content.",
    "Qué es: CDN que entrega contenido cerca del usuario y reduce latencia y accesos al origin.\nPropósito: “¿Cómo entrego contenido con menos latencia a usuarios lejanos?”\nEjemplo: Servir imágenes de un origin S3 desde puntos cercanos a los usuarios.\nRecuerda: Origin es la fuente, como S3 o servidor HTTP. La caché guarda copias. OAC protege el origin S3; signed URLs/cookies restringen acceso del usuario. Route 53 resuelve nombres; CloudFront entrega contenido."
  ],
  [
    "AWS Data Exchange",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: catálogo para encontrar, assinar e usar datasets de terceiros.\nPropósito: “Como obtenho dados licenciados de outros fornecedores?”\nExemplo: Assinar um conjunto de dados de mercado para enriquecer uma análise.\nPara lembrar: Glue cataloga seus dados; Data Exchange distribui dados de provedores.",
    "What it is: catalog for discovering, subscribing to, and using third-party datasets.\nPurpose: “How do I obtain licensed third-party data?”\nExample: Subscribe to a market dataset to enrich analysis.\nRemember: Glue catalogs your data; Data Exchange distributes provider data.",
    "Qué es: catálogo para descubrir, suscribirse y usar datasets de terceros.\nPropósito: “¿Cómo obtengo datos de terceros con licencia?”\nEjemplo: Suscribirse a datos de mercado para enriquecer un análisis.\nRecuerda: Glue cataloga tus datos; Data Exchange distribuye datos de proveedores."
  ],
  [
    "AWS Data Pipeline",
    "https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/what-is-datapipeline.html",
    "O que é: orquestra movimentação e transformação de dados com tarefas agendadas.\nPropósito: “Como reconheço a orquestração de tarefas em pipelines de dados legados?”\nExemplo: Entender um fluxo existente que agenda extração e transformação de dados.\nPara lembrar: É um serviço legado em modo de manutenção. Reconheça a função em arquiteturas existentes; para novos fluxos, avalie Glue e Step Functions conforme a necessidade.",
    "What it is: orchestrates scheduled data movement and transformation tasks.\nPurpose: “How do I recognize task orchestration in legacy data pipelines?”\nExample: Understand an existing flow scheduling data extraction and transformation.\nRemember: This legacy service is in maintenance mode. Recognize its role in existing architectures; evaluate Glue and Step Functions for new workflows.",
    "Qué es: orquesta movimiento y transformación programados de datos.\nPropósito: “¿Cómo reconozco orquestación en pipelines de datos heredados?”\nEjemplo: Entender un flujo existente que programa extracción y transformación de datos.\nRecuerda: Es un servicio heredado en modo de mantenimiento. Reconoce su función en arquitecturas existentes; evalúa Glue y Step Functions para flujos nuevos."
  ],
  [
    "Amazon EMR",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: executa frameworks de big data como Spark e Hadoop em clusters gerenciados.\nPropósito: “Como processo grandes volumes com Spark ou Hadoop?”\nExemplo: Executar transformações distribuídas sobre grandes arquivos de eventos.\nPara lembrar: Athena consulta S3 serverless; EMR dá controle do cluster e frameworks.",
    "What it is: runs big-data frameworks such as Spark and Hadoop on managed clusters.\nPurpose: “How do I process large datasets with Spark or Hadoop?”\nExample: Run distributed transformations over large event files.\nRemember: Athena queries S3 serverlessly; EMR provides cluster and framework control.",
    "Qué es: ejecuta frameworks como Spark y Hadoop en clusters administrados.\nPropósito: “¿Cómo proceso grandes volúmenes con Spark o Hadoop?”\nEjemplo: Ejecutar transformaciones distribuidas sobre archivos grandes de eventos.\nRecuerda: Athena consulta S3 sin servidores; EMR ofrece control del cluster."
  ],
  [
    "Amazon Kinesis",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: família para ingerir e processar dados de streaming.\nPropósito: “Como ingiro e processo eventos produzidos continuamente?”\nExemplo: Coletar telemetria de sensores para análise de streaming.\nPara lembrar: SQS desacopla trabalho; Kinesis preserva fluxo e ordem por shard.",
    "What it is: service family for ingesting and processing streaming data.\nPurpose: “How do I ingest and process continuously produced events?”\nExample: Collect sensor telemetry for streaming analysis.\nRemember: SQS decouples work; Kinesis preserves stream ordering per shard.",
    "Qué es: familia para ingerir y procesar datos en streaming.\nPropósito: “¿Cómo ingiero y proceso eventos producidos continuamente?”\nEjemplo: Recoger telemetría de sensores para análisis de streaming.\nRecuerda: SQS desacopla trabajo; Kinesis conserva el flujo y el orden por shard."
  ],
  [
    "AWS Lake Formation",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: constrói e governa data lakes no S3 com permissões centralizadas.\nPropósito: “Como governo o acesso aos dados de um data lake?”\nExemplo: Permitir que uma equipe consulte apenas determinadas colunas de uma tabela.\nPara lembrar: Glue Data Catalog descreve metadados; Lake Formation governa o acesso ao lake.",
    "What it is: builds and governs S3 data lakes with centralized permissions.\nPurpose: “How do I govern access to data-lake data?”\nExample: Allow a team to query only selected table columns.\nRemember: Glue Data Catalog stores metadata; Lake Formation governs lake access.",
    "Qué es: construye y gobierna data lakes en S3 con permisos centralizados.\nPropósito: “¿Cómo gobierno el acceso a un data lake?”\nEjemplo: Permitir que un equipo consulte solo determinadas columnas de una tabla.\nRecuerda: Glue cataloga metadatos; Lake Formation gobierna el acceso."
  ],
  [
    "Amazon MSK",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: Apache Kafka gerenciado.\nPropósito: “Como uso Apache Kafka com menos administração de infraestrutura?”\nExemplo: Migrar produtores e consumidores Kafka para brokers gerenciados.\nPara lembrar: Kinesis é nativo AWS; MSK preserva compatibilidade Kafka.",
    "What it is: managed Apache Kafka.\nPurpose: “How do I use Apache Kafka with less infrastructure administration?”\nExample: Move Kafka producers and consumers to managed brokers.\nRemember: Kinesis is AWS-native; MSK preserves Kafka compatibility.",
    "Qué es: Apache Kafka administrado.\nPropósito: “¿Cómo uso Apache Kafka con menos administración de infraestructura?”\nEjemplo: Migrar productores y consumidores Kafka a brokers administrados.\nRecuerda: Kinesis es nativo de AWS; MSK conserva compatibilidad Kafka."
  ],
  [
    "Amazon OpenSearch Service",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: busca, análise de logs e observabilidade sobre documentos indexados.\nPropósito: “Como pesquiso e exploro grandes volumes de documentos e logs?”\nExemplo: Pesquisar mensagens de erro e montar um painel de logs da aplicação.\nPara lembrar: CloudWatch coleta e alarma; OpenSearch indexa e explora grandes volumes.",
    "What it is: search, log analytics, and observability over indexed documents.\nPurpose: “How do I search and explore documents and logs?”\nExample: Search error messages and build an application-log dashboard.\nRemember: CloudWatch collects and alarms; OpenSearch indexes and explores large datasets.",
    "Qué es: búsqueda, análisis de logs y observabilidad sobre documentos indexados.\nPropósito: “¿Cómo busco y exploro documentos y logs?”\nEjemplo: Buscar mensajes de error y construir un panel de logs de la aplicación.\nRecuerda: CloudWatch recopila y alerta; OpenSearch indexa y explora."
  ],
  [
    "Amazon QuickSight",
    "https://docs.aws.amazon.com/quick/latest/userguide/what-is.html",
    "O que é: Serviço de business intelligence (BI): transforma dados em visualizações e dashboards compartilháveis.\nPropósito: “Como transformo dados em painéis para o negócio?”\nExemplo: Publicar um dashboard de vendas para gestores.\nPara lembrar: O nome QuickSight aparece em materiais anteriores; a documentação atual o apresenta como Quick Sight dentro de Amazon Quick. Aqui, fixe a função de BI: transformar dados em painéis, diferente de consultar arquivos com Athena.",
    "What it is: A business-intelligence (BI) service turning data into shareable visualizations and dashboards.\nPurpose: “How do I turn data into business dashboards?”\nExample: Publish a sales dashboard for managers.\nRemember: QuickSight appears in older materials; current documentation presents Quick Sight within Amazon Quick. Focus here on BI: turning data into dashboards, unlike querying files with Athena.",
    "Qué es: Servicio de business intelligence (BI) que convierte datos en visualizaciones y dashboards compartibles.\nPropósito: “¿Cómo convierto datos en paneles de negocio?”\nEjemplo: Publicar un dashboard de ventas para responsables del negocio.\nRecuerda: QuickSight aparece en materiales anteriores; la documentación actual presenta Quick Sight dentro de Amazon Quick. Aquí, recuerda BI: convertir datos en dashboards, frente a consultar archivos con Athena."
  ],
  [
    "Amazon Redshift",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: Data warehouse gerenciado: um banco otimizado para análises SQL sobre grandes volumes de dados consolidados.\nPropósito: “Onde executo análises SQL recorrentes sobre dados consolidados?”\nExemplo: Cruzar históricos de vendas e clientes em um data warehouse.\nPara lembrar: Athena consulta arquivos no S3; Redshift mantém um warehouse otimizado.",
    "What it is: A managed data warehouse: a database optimized for SQL analytics over large consolidated datasets.\nPurpose: “Where do I run recurring SQL analytics over consolidated data?”\nExample: Analyze sales and customer history in a data warehouse.\nRemember: Athena queries S3 files; Redshift maintains an optimized warehouse.",
    "Qué es: Data warehouse administrado: base optimizada para análisis SQL sobre grandes datos consolidados.\nPropósito: “¿Dónde ejecuto análisis SQL recurrentes sobre datos consolidados?”\nEjemplo: Analizar históricos de ventas y clientes en un data warehouse.\nRecuerda: Athena consulta S3; Redshift mantiene un warehouse optimizado."
  ],
  [
    "Amazon AppFlow",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/application-integration.html",
    "O que é: transfere dados entre aplicações SaaS e serviços AWS sem código de integração extenso.\nPropósito: “Como conecto dados de aplicações SaaS à AWS com pouca integração própria?”\nExemplo: Transferir dados do Salesforce para o S3.\nPara lembrar: DMS migra bancos; AppFlow integra SaaS.",
    "What it is: transfers data between SaaS applications and AWS services with little integration code.\nPurpose: “How do I connect SaaS data to AWS with little custom integration?”\nExample: Transfer Salesforce data to S3.\nRemember: DMS migrates databases; AppFlow integrates SaaS.",
    "Qué es: transfiere datos entre aplicaciones SaaS y AWS con poco código.\nPropósito: “¿Cómo conecto datos SaaS con AWS con poca integración propia?”\nEjemplo: Transferir datos de Salesforce a S3.\nRecuerda: DMS migra bases; AppFlow integra SaaS."
  ],
  [
    "Amazon EventBridge",
    "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html",
    "O que é: roteia eventos de aplicações, serviços AWS e integrações para os destinos interessados.\nPropósito: “Como encaminho eventos aos sistemas interessados sem conectá-los diretamente?”\nExemplo: Um evento de pedido criado aciona destinos conforme regras de conteúdo.\nPara lembrar: Regras filtram o conteúdo e selecionam destinos. EventBridge encaminha eventos; SQS mantém trabalho em uma fila; Step Functions coordena as etapas de um processo.",
    "What it is: routes application, AWS-service, and integration events to interested targets.\nPurpose: “How do I route events without directly coupling systems?”\nExample: An order-created event triggers destinations based on content rules.\nRemember: Rules filter content and select destinations. EventBridge routes events; SQS holds queued work; Step Functions coordinates process steps.",
    "Qué es: enruta eventos de aplicaciones, servicios AWS e integraciones hacia destinos interesados.\nPropósito: “¿Cómo enruto eventos sin acoplar directamente los sistemas?”\nEjemplo: Un evento de pedido creado activa destinos según reglas de contenido.\nRecuerda: Las reglas filtran contenido y eligen destinos. EventBridge enruta eventos; SQS guarda trabajo en cola; Step Functions coordina pasos de un proceso."
  ],
  [
    "Amazon MQ",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/application-integration.html",
    "O que é: brokers gerenciados compatíveis com ActiveMQ e RabbitMQ.\nPropósito: “Como mantenho a compatibilidade de mensageria ao migrar uma aplicação?”\nExemplo: Migrar uma aplicação RabbitMQ sem trocar sua API por SQS.\nPara lembrar: SQS/SNS são nativos e escalam com menos operação; MQ preserva compatibilidade.",
    "What it is: managed ActiveMQ and RabbitMQ-compatible brokers.\nPurpose: “How do I preserve messaging compatibility during migration?”\nExample: Migrate a RabbitMQ application without replacing its API with SQS.\nRemember: SQS/SNS are AWS-native and lower-ops; MQ preserves compatibility.",
    "Qué es: brokers administrados compatibles con ActiveMQ y RabbitMQ.\nPropósito: “¿Cómo conservo compatibilidad de mensajería al migrar?”\nEjemplo: Migrar una aplicación RabbitMQ sin sustituir su API por SQS.\nRecuerda: SQS/SNS son nativos; MQ conserva compatibilidad."
  ],
  [
    "AWS Budgets",
    "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html",
    "O que é: Serviço para definir orçamentos e acompanhar limites de custo ou uso com alertas.\nPropósito: “Como sou avisado quando meus gastos se aproximam de um limite?”\nExemplo: Enviar um alerta quando o custo previsto ultrapassa o orçamento definido.\nPara lembrar: Cost Explorer analisa histórico; Budgets alerta contra limites.",
    "What it is: A service for setting budgets and tracking cost or usage thresholds with alerts.\nPurpose: “How do I get warned when spending approaches a limit?”\nExample: Send an alert when forecast cost exceeds a configured budget.\nRemember: Cost Explorer analyzes history; Budgets alerts against thresholds.",
    "Qué es: Servicio para definir presupuestos y seguir límites de costo o uso con alertas.\nPropósito: “¿Cómo recibo avisos cuando el gasto se acerca a un límite?”\nEjemplo: Enviar una alerta cuando el costo previsto supera el presupuesto definido.\nRecuerda: Cost Explorer analiza; Budgets alerta."
  ],
  [
    "AWS Cost and Usage Report",
    "https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html",
    "O que é: Relatório detalhado de custos e uso, entregue em arquivos para análise própria.\nPropósito: “Onde obtenho dados detalhados para analisar e distribuir custos?”\nExemplo: Consultar o relatório no S3 com Athena para ratear gastos por equipe.\nPara lembrar: Cost Explorer é a interface pronta; CUR é o dataset detalhado.",
    "What it is: A detailed cost and usage report delivered as files for custom analysis.\nPurpose: “Where do I obtain detailed data for cost analysis and allocation?”\nExample: Query the S3 report with Athena to allocate team spending.\nRemember: Cost Explorer is the ready-made UI; CUR is the detailed dataset.",
    "Qué es: Informe detallado de costos y uso entregado en archivos para análisis propio.\nPropósito: “¿Dónde obtengo datos detallados para analizar y repartir costos?”\nEjemplo: Consultar el informe S3 con Athena para repartir gastos por equipo.\nRecuerda: Cost Explorer es la interfaz; CUR es el dataset."
  ],
  [
    "AWS Cost Explorer",
    "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html",
    "O que é: visualiza e analisa custos e uso históricos com filtros e previsões.\nPropósito: “Como descubro o que está gerando meus gastos na AWS?”\nExemplo: Comparar custos por serviço e por mês para investigar um aumento.\nPara lembrar: Budgets alerta; Cost Explorer investiga.",
    "What it is: visualizes and analyzes historical cost and usage with filters and forecasts.\nPurpose: “How do I find what drives my AWS spending?”\nExample: Compare service costs by month to investigate an increase.\nRemember: Budgets alerts; Cost Explorer investigates.",
    "Qué es: visualiza y analiza costos y uso históricos.\nPropósito: “¿Cómo descubro qué genera mis gastos AWS?”\nEjemplo: Comparar costos por servicio y mes para investigar un aumento.\nRecuerda: Budgets alerta; Cost Explorer investiga."
  ],
  [
    "Savings Plans",
    "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html",
    "O que é: desconto em troca de compromisso de gasto por hora por um ou três anos.\nPropósito: “Como reduzo o custo de uma base previsível de computação?”\nExemplo: Assumir um compromisso de gasto compatível com o uso estável da empresa.\nPara lembrar: Reserved Instances podem oferecer benefícios e escopos específicos de EC2/RDS.",
    "What it is: discounts in exchange for a one- or three-year hourly spend commitment.\nPurpose: “How do I reduce the cost of predictable compute usage?”\nExample: Commit to spending aligned with the company's steady usage.\nRemember: Reserved Instances have service- and scope-specific benefits.",
    "Qué es: descuentos a cambio de compromiso de gasto por uno o tres años.\nPropósito: “¿Cómo reduzco el costo de una base previsible de cómputo?”\nEjemplo: Asumir un compromiso de gasto acorde con el uso estable de la empresa.\nRecuerda: Reserved Instances tienen beneficios y alcances específicos."
  ],
  [
    "AWS Batch",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: agenda e executa jobs batch em compute dimensionado automaticamente.\nPropósito: “Como executo filas de tarefas de processamento sem interação humana?”\nExemplo: Processar milhares de arquivos em jobs que exigem bastante computação.\nPara lembrar: Lambda tem limite de duração; Batch atende jobs longos e intensivos.",
    "What it is: schedules and runs batch jobs on automatically scaled compute.\nPurpose: “How do I run queues of noninteractive processing tasks?”\nExample: Process thousands of files in compute-intensive jobs.\nRemember: Lambda has a duration limit; Batch supports long, intensive jobs.",
    "Qué es: programa y ejecuta jobs batch con cómputo escalado.\nPropósito: “¿Cómo ejecuto colas de tareas sin interacción humana?”\nEjemplo: Procesar miles de archivos en jobs intensivos en cómputo.\nRecuerda: Lambda tiene límite de duración; Batch admite jobs largos."
  ],
  [
    "Amazon EC2 Auto Scaling",
    "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
    "O que é: mantém e ajusta a quantidade de instâncias EC2 de um grupo.\nPropósito: “Como ajusto a quantidade de servidores à demanda?”\nExemplo: Adicionar instâncias durante um pico e substituir as que falharam.\nPara lembrar: Mínimo, desejado e máximo delimitam capacidade. Políticas ajustam a quantidade; health checks ajudam a substituir instâncias falhas. O load balancer distribui tráfego. Guarde sessões fora da instância para facilitar escala.",
    "What it is: maintains and adjusts instance count in an EC2 group.\nPurpose: “How do I match the number of servers to demand?”\nExample: Add instances during a spike and replace failed instances.\nRemember: Minimum, desired, and maximum bound capacity. Policies adjust counts; health checks help replace failed instances. Load balancers distribute traffic. Store sessions outside instances to simplify scaling.",
    "Qué es: mantiene y ajusta la cantidad de instancias de un grupo EC2.\nPropósito: “¿Cómo ajusto el número de servidores a la demanda?”\nEjemplo: Añadir instancias durante un pico y sustituir las que fallaron.\nRecuerda: Mínimo, deseado y máximo delimitan capacidad. Policies ajustan cantidades; health checks ayudan a sustituir instancias fallidas. El balanceador distribuye tráfico. Guarda sesiones fuera de la instancia para facilitar escalado."
  ],
  [
    "AWS Elastic Beanstalk",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: implanta aplicações web gerenciando infraestrutura comum por você.\nPropósito: “Como publico minha aplicação sem montar toda a infraestrutura web manualmente?”\nExemplo: Enviar o código de uma aplicação e deixar o serviço organizar EC2 e balanceamento.\nPara lembrar: Lambda é functions serverless; Beanstalk orquestra EC2, Auto Scaling e ELB.",
    "What it is: deploys web applications while managing common infrastructure.\nPurpose: “How do I publish an application without assembling web infrastructure manually?”\nExample: Upload application code and let the service arrange EC2 and load balancing.\nRemember: Lambda is serverless functions; Beanstalk orchestrates EC2, Auto Scaling, and ELB.",
    "Qué es: despliega aplicaciones web administrando infraestructura común.\nPropósito: “¿Cómo publico una aplicación sin montar manualmente la infraestructura web?”\nEjemplo: Enviar código y dejar que el servicio organice EC2 y balanceo.\nRecuerda: Lambda es serverless; Beanstalk orquesta EC2, Auto Scaling y ELB."
  ],
  [
    "AWS Outposts",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: leva infraestrutura e serviços AWS ao datacenter do cliente.\nPropósito: “Como uso infraestrutura AWS dentro do meu próprio datacenter?”\nExemplo: Executar processamento local que exige baixa latência até sistemas da fábrica.\nPara lembrar: Local Zones ficam em instalações AWS; Outposts fica no local do cliente.",
    "What it is: extends AWS infrastructure and services into a customer data center.\nPurpose: “How do I use AWS infrastructure inside my own datacenter?”\nExample: Run local processing requiring low latency to factory systems.\nRemember: Local Zones are AWS facilities; Outposts resides at the customer site.",
    "Qué es: lleva infraestructura y servicios AWS al datacenter del cliente.\nPropósito: “¿Cómo uso infraestructura AWS en mi propio datacenter?”\nEjemplo: Ejecutar procesamiento local que exige baja latencia hacia sistemas de fábrica.\nRecuerda: Local Zones son de AWS; Outposts está en el cliente."
  ],
  [
    "AWS Serverless Application Repository",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: catálogo para publicar e reutilizar aplicações serverless empacotadas.\nPropósito: “Como compartilho uma aplicação serverless pronta para implantação?”\nExemplo: Reutilizar um componente de processamento de imagens publicado pela equipe.\nPara lembrar: não executa funções; Lambda executa e o repositório distribui templates.",
    "What it is: catalog for publishing and reusing packaged serverless applications.\nPurpose: “How do I share a deployable serverless application?”\nExample: Reuse an image-processing component published by the team.\nRemember: it does not run functions; Lambda runs them while the repository distributes templates.",
    "Qué es: catálogo para publicar y reutilizar aplicaciones serverless.\nPropósito: “¿Cómo comparto una aplicación serverless lista para desplegar?”\nEjemplo: Reutilizar un componente de procesamiento de imágenes publicado por el equipo.\nRecuerda: no ejecuta funciones; Lambda las ejecuta."
  ],
  [
    "AWS Wavelength",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: executa workloads AWS em edge zones dentro de redes 5G de operadoras.\nPropósito: “Como aproximo processamento de usuários em uma rede móvel 5G?”\nExemplo: Executar o backend de uma aplicação sensível à latência no edge da operadora.\nPara lembrar: CloudFront entrega conteúdo em cache; Wavelength executa compute próximo à rede móvel.",
    "What it is: runs AWS workloads in edge zones within carrier 5G networks.\nPurpose: “How do I bring compute closer to users on a 5G network?”\nExample: Run a latency-sensitive application's backend at the carrier edge.\nRemember: CloudFront caches content; Wavelength runs compute near the mobile network.",
    "Qué es: ejecuta workloads AWS en edge zones de redes 5G.\nPropósito: “¿Cómo acerco cómputo a usuarios en una red móvil 5G?”\nEjemplo: Ejecutar un backend sensible a latencia en el edge de la operadora.\nRecuerda: CloudFront cachea contenido; Wavelength ejecuta cómputo."
  ],
  [
    "Amazon ECR",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: registro gerenciado de imagens de container.\nPropósito: “Onde guardo as imagens usadas para criar meus containers?”\nExemplo: Publicar uma imagem versionada que o ECS usará no próximo deploy.\nPara lembrar: ECR guarda imagens; ECS/EKS executam containers.",
    "What it is: managed container image registry.\nPurpose: “Where do I store images used to create containers?”\nExample: Publish a versioned image for the next ECS deployment.\nRemember: ECR stores images; ECS/EKS run containers.",
    "Qué es: registro administrado de imágenes de contenedor.\nPropósito: “¿Dónde guardo imágenes para crear mis containers?”\nEjemplo: Publicar una imagen versionada que ECS usará en el siguiente despliegue.\nRecuerda: ECR guarda imágenes; ECS/EKS ejecutan contenedores."
  ],
  [
    "Amazon ECS",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: orquestrador de containers nativo da AWS.\nPropósito: “Como organizo a execução dos meus containers na AWS?”\nExemplo: Manter várias cópias de uma API em tasks de um service.\nPara lembrar: EKS oferece API Kubernetes; ECS usa modelo próprio mais simples.",
    "What it is: AWS-native container orchestrator.\nPurpose: “How do I organize container execution on AWS?”\nExample: Maintain multiple copies of an API as service tasks.\nRemember: EKS exposes Kubernetes APIs; ECS uses a simpler native model.",
    "Qué es: orquestador de contenedores nativo de AWS.\nPropósito: “¿Cómo organizo la ejecución de containers en AWS?”\nEjemplo: Mantener varias copias de una API como tasks de un service.\nRecuerda: EKS ofrece API Kubernetes; ECS usa modelo nativo."
  ],
  [
    "Amazon EKS",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Kubernetes gerenciado com control plane operado pela AWS.\nPropósito: “Como executo aplicações que precisam de Kubernetes?”\nExemplo: Usar os manifests Kubernetes da equipe com um control plane gerenciado.\nPara lembrar: ECS reduz complexidade quando Kubernetes não é necessário.",
    "What it is: managed Kubernetes with an AWS-operated control plane.\nPurpose: “How do I run applications requiring Kubernetes?”\nExample: Use the team's Kubernetes manifests with a managed control plane.\nRemember: ECS reduces complexity when Kubernetes is unnecessary.",
    "Qué es: Kubernetes administrado con control plane operado por AWS.\nPropósito: “¿Cómo ejecuto aplicaciones que requieren Kubernetes?”\nEjemplo: Usar los manifests Kubernetes del equipo con un control plane administrado.\nRecuerda: ECS reduce complejidad si Kubernetes no es necesario."
  ],
  [
    "Amazon Aurora",
    "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html",
    "O que é: banco relacional gerenciado compatível com MySQL ou PostgreSQL, com armazenamento distribuído entre AZs.\nPropósito: “Como tenho um banco relacional com a arquitetura de disponibilidade do Aurora?”\nExemplo: Separar gravações no writer e consultas nos readers de uma loja online.\nPara lembrar: Writer grava; readers atendem leituras e podem assumir em failover. O armazenamento cresce automaticamente; compute pode ser provisionado ou Serverless. Global Database atende leituras globais e recuperação regional; Multi-AZ protege falhas de AZ.",
    "What it is: managed MySQL- or PostgreSQL-compatible relational database with storage across AZs.\nPurpose: “How do I use a relational database with Aurora's availability architecture?”\nExample: Send online-store writes to the writer and queries to readers.\nRemember: The writer handles writes; readers serve reads and can take over on failover. Storage grows automatically; compute can be provisioned or Serverless. Global Database supports global reads and regional recovery; Multi-AZ handles AZ failures.",
    "Qué es: base relacional administrada compatible con MySQL o PostgreSQL y almacenamiento entre AZs.\nPropósito: “¿Cómo uso una base relacional con la arquitectura de disponibilidad de Aurora?”\nEjemplo: Separar escrituras en el writer y consultas en readers de una tienda online.\nRecuerda: Writer escribe; readers atienden lecturas y pueden asumir en failover. El almacenamiento crece automáticamente; compute puede ser provisionado o Serverless. Global Database permite lecturas globales y recuperación regional; Multi-AZ protege fallos de AZ."
  ],
  [
    "Amazon Aurora Serverless",
    "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html",
    "O que é: configuração do Aurora que ajusta a capacidade de processamento conforme a demanda, dentro dos limites configurados.\nPropósito: “Como ajusto a computação de um banco relacional à variação de carga?”\nExemplo: Aumentar capacidade durante o pico de uma aplicação sem redimensionamento manual constante.\nPara lembrar: Serverless ajusta capacidade de processamento; read replicas distribuem leituras. Continua sendo um banco relacional e exige planejar disponibilidade, conexões, limites e custos.",
    "What it is: Aurora configuration adjusting compute capacity to demand within configured bounds.\nPurpose: “How do I match relational database compute to changing load?”\nExample: Increase capacity during traffic peaks without constant manual resizing.\nRemember: Serverless adjusts compute capacity; read replicas distribute reads. It remains relational and requires availability, connection, limit, and cost planning.",
    "Qué es: configuración Aurora que ajusta capacidad de cómputo según demanda dentro de límites configurados.\nPropósito: “¿Cómo ajusto el cómputo relacional a cambios de carga?”\nEjemplo: Aumentar capacidad durante picos sin redimensionar manualmente de forma constante.\nRecuerda: Serverless ajusta capacidad de cómputo; read replicas distribuyen lecturas. Sigue siendo relacional y exige planificar disponibilidad, conexiones, límites y costos."
  ],
  [
    "Amazon DocumentDB",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html",
    "O que é: banco de documentos gerenciado com compatibilidade MongoDB.\nPropósito: “Como hospedo dados em documentos com compatibilidade MongoDB?”\nExemplo: Migrar um catálogo de produtos após validar a compatibilidade das operações usadas.\nPara lembrar: DynamoDB é key-value/documento com API própria e escala serverless.",
    "What it is: managed document database with MongoDB compatibility.\nPurpose: “How do I host document data with MongoDB compatibility?”\nExample: Migrate a product catalog after validating the operations it uses.\nRemember: DynamoDB is key-value/document with its own API and serverless scale.",
    "Qué es: base documental administrada compatible con MongoDB.\nPropósito: “¿Cómo alojo documentos con compatibilidad MongoDB?”\nEjemplo: Migrar un catálogo tras validar la compatibilidad de las operaciones usadas.\nRecuerda: DynamoDB usa API propia y escala serverless."
  ],
  [
    "Amazon Keyspaces",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html",
    "O que é: Banco de dados gerenciado compatível com Apache Cassandra, sem administrar servidores do banco.\nPropósito: “Como uso o modelo Cassandra sem manter seus servidores?”\nExemplo: Executar uma aplicação CQL após validar os recursos compatíveis.\nPara lembrar: DynamoDB usa API e modelagem próprias.",
    "What it is: A managed Apache Cassandra-compatible database without database-server administration.\nPurpose: “How do I use the Cassandra model without maintaining its servers?”\nExample: Run a CQL application after checking supported features.\nRemember: DynamoDB uses its own API and data model.",
    "Qué es: Base de datos administrada compatible con Apache Cassandra, sin administrar sus servidores.\nPropósito: “¿Cómo uso el modelo Cassandra sin mantener sus servidores?”\nEjemplo: Ejecutar una aplicación CQL tras comprobar las funciones compatibles.\nRecuerda: DynamoDB usa API y modelado propios."
  ],
  [
    "Amazon Neptune",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html",
    "O que é: banco de grafos para relações altamente conectadas.\nPropósito: “Como consulto relações complexas entre entidades?”\nExemplo: Investigar conexões entre contas e transações em um possível caso de fraude.\nPara lembrar: banco relacional exige joins complexos; Neptune navega relações do grafo.",
    "What it is: graph database for highly connected relationships.\nPurpose: “How do I query complex relationships between entities?”\nExample: Investigate connections between accounts and transactions in suspected fraud.\nRemember: relational databases require complex joins; Neptune traverses graph edges.",
    "Qué es: base de grafos para relaciones muy conectadas.\nPropósito: “¿Cómo consulto relaciones complejas entre entidades?”\nEjemplo: Investigar conexiones entre cuentas y transacciones ante posible fraude.\nRecuerda: una base relacional exige joins; Neptune recorre relaciones."
  ],
  [
    "Amazon RDS",
    "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
    "O que é: banco relacional gerenciado; reduz tarefas de infraestrutura, backups e manutenção.\nPropósito: “Como uso um banco relacional reduzindo tarefas de infraestrutura?”\nExemplo: Hospedar um banco PostgreSQL com backups gerenciados e disponibilidade planejada.\nPara lembrar: Multi-AZ prioriza disponibilidade; read replicas escalam leitura e podem apresentar atraso. O standby de uma implantação de instância Multi-AZ não atende leituras; um Multi-AZ DB cluster tem readers. Backup recupera dados, não substitui disponibilidade.",
    "What it is: managed relational databases reducing infrastructure, backup, and maintenance work.\nPurpose: “How do I use a relational database with less infrastructure work?”\nExample: Host PostgreSQL with managed backups and planned availability.\nRemember: Multi-AZ prioritizes availability; read replicas scale reads and can lag. A Multi-AZ DB instance's standby does not serve reads; a Multi-AZ DB cluster has readers. Backups recover data, not availability.",
    "Qué es: bases relacionales administradas que reducen trabajo de infraestructura, backup y mantenimiento.\nPropósito: “¿Cómo uso una base relacional con menos trabajo de infraestructura?”\nEjemplo: Alojar PostgreSQL con backups administrados y disponibilidad planificada.\nRecuerda: Multi-AZ prioriza disponibilidad; read replicas escalan lecturas y pueden retrasarse. El standby de una instancia Multi-AZ no atiende lecturas; un Multi-AZ DB cluster tiene readers. Backup recupera datos; no sustituye disponibilidad."
  ],
  [
    "Amazon DynamoDB",
    "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html",
    "O que é: banco NoSQL gerenciado de chave-valor e documentos, para acesso de baixa latência em escala.\nPropósito: “Como armazeno dados por chave com baixa latência e escala gerenciada?”\nExemplo: Buscar o carrinho de compras pelo identificador do cliente.\nPara lembrar: Modele chaves pelas consultas; não espere joins relacionais. On-demand atende demanda variável; provisioned planeja capacidade. TTL expira itens; Streams registra mudanças; Global Tables replica entre Regiões.",
    "What it is: managed key-value and document NoSQL database for low-latency access at scale.\nPurpose: “How do I store key-based data with low latency and managed scaling?”\nExample: Retrieve a shopping cart by customer identifier.\nRemember: Model keys around access patterns; do not expect relational joins. On-demand handles variable demand; provisioned plans capacity. TTL expires items; Streams records changes; Global Tables replicates across Regions.",
    "Qué es: base NoSQL administrada de clave-valor y documentos para baja latencia a escala.\nPropósito: “¿Cómo almaceno datos por clave con baja latencia y escala administrada?”\nEjemplo: Recuperar el carrito de compras por identificador de cliente.\nRecuerda: Modela claves según consultas; no esperes joins relacionales. On-demand atiende demanda variable; provisioned planifica capacidad. TTL expira ítems; Streams registra cambios; Global Tables replica entre Regiones."
  ],
  [
    "Amazon ElastiCache",
    "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html",
    "O que é: cache gerenciado em memória para reduzir latência e consultas repetidas ao banco.\nPropósito: “Como evito consultar o banco a cada pedido de um dado repetido?”\nExemplo: Guardar temporariamente os produtos mais consultados pela loja.\nPara lembrar: Valkey/Redis OSS oferece estruturas de dados e recursos de replicação; Memcached prioriza cache distribuído simples. Planeje expiração e atualização dos dados. Cache alivia leituras; não aumenta a capacidade de escrita do banco de origem.",
    "What it is: managed in-memory caching reducing latency and repeated database queries.\nPurpose: “How do I avoid querying the database for every repeated read?”\nExample: Temporarily cache the store's most frequently viewed products.\nRemember: Valkey/Redis OSS offers data structures and replication capabilities; Memcached focuses on simple distributed caching. Plan expiration and updates. Caching relieves reads, not the source database's write capacity.",
    "Qué es: caché administrada en memoria para reducir latencia y consultas repetidas.\nPropósito: “¿Cómo evito consultar la base en cada lectura repetida?”\nEjemplo: Guardar temporalmente los productos más consultados de la tienda.\nRecuerda: Valkey/Redis OSS ofrece estructuras y capacidades de replicación; Memcached prioriza caché distribuida simple. Planifica expiración y actualización. La caché alivia lecturas; no aumenta la capacidad de escritura de la base."
  ],
  [
    "AWS X-Ray",
    "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html",
    "O que é: tracing distribuído de requisições, dependências e latência.\nPropósito: “Onde uma requisição está ficando lenta entre vários serviços?”\nExemplo: Identificar que uma chamada ao banco domina o tempo de resposta de uma API.\nPara lembrar: CloudWatch reúne métricas e logs; X-Ray acompanha o caminho da requisição.",
    "What it is: distributed tracing for requests, dependencies, and latency.\nPurpose: “Where does a request slow down across services?”\nExample: Identify a database call dominating an API's response time.\nRemember: CloudWatch collects metrics and logs; X-Ray follows a request path.",
    "Qué es: tracing distribuido de requests, dependencias y latencia.\nPropósito: “¿Dónde se ralentiza una solicitud entre servicios?”\nEjemplo: Identificar una llamada a la base que domina el tiempo de respuesta de una API.\nRecuerda: CloudWatch recopila métricas; X-Ray sigue el request."
  ],
  [
    "AWS Amplify",
    "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html",
    "O que é: ferramentas gerenciadas para construir, hospedar e conectar aplicações web/mobile a backends AWS.\nPropósito: “Como construo e hospedo um frontend conectado à AWS?”\nExemplo: Publicar uma aplicação web com integração de autenticação e backend.\nPara lembrar: Elastic Beanstalk hospeda aplicações server-side; Amplify foca experiência frontend.",
    "What it is: managed tools to build, host, and connect web/mobile applications to AWS backends.\nPurpose: “How do I build and host an AWS-connected frontend?”\nExample: Publish a web application with authentication and backend integration.\nRemember: Elastic Beanstalk hosts server-side apps; Amplify focuses on frontend delivery.",
    "Qué es: herramientas para construir y alojar apps web/mobile conectadas a AWS.\nPropósito: “¿Cómo construyo y alojo un frontend conectado a AWS?”\nEjemplo: Publicar una aplicación web con autenticación e integración de backend.\nRecuerda: Elastic Beanstalk aloja apps server-side; Amplify enfoca frontend."
  ],
  [
    "Amazon API Gateway",
    "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    "O que é: publica e gerencia APIs que recebem requisições dos clientes e chamam backends, como Lambda.\nPropósito: “Como exponho uma API e controlo o acesso dos clientes?”\nExemplo: Receber uma chamada HTTP autenticada e encaminhá-la a uma função Lambda.\nPara lembrar: HTTP/REST atende requisição e resposta; WebSocket oferece comunicação bidirecional. Autenticação, autorização e limites protegem o backend; capacidades variam por tipo de API. API Gateway recebe; Lambda executa a lógica.",
    "What it is: publishes and manages APIs that receive client requests and invoke backends such as Lambda.\nPurpose: “How do I expose an API and control client access?”\nExample: Receive an authenticated HTTP call and forward it to Lambda.\nRemember: HTTP/REST supports request/response; WebSocket provides bidirectional communication. Authentication, authorization, and limits protect backends; features vary by API type. API Gateway receives calls; Lambda runs logic.",
    "Qué es: publica APIs que reciben peticiones y llaman backends como Lambda.\nPropósito: “¿Cómo expongo una API y controlo acceso de clientes?”\nEjemplo: Recibir una llamada HTTP autenticada y enviarla a Lambda.\nRecuerda: HTTP/REST permite solicitud/respuesta; WebSocket, comunicación bidireccional. Autenticación, autorización y límites protegen el backend; funciones varían por tipo de API. API Gateway recibe; Lambda ejecuta lógica."
  ],
  [
    "AWS Device Farm",
    "https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html",
    "O que é: testa aplicações web e mobile em dispositivos e browsers reais na nuvem.\nPropósito: “Como testo meu aplicativo em diferentes dispositivos sem comprá-los?”\nExemplo: Executar testes de interface em modelos de celulares usados pelos clientes.\nPara lembrar: não hospeda o aplicativo; executa testes remotos.",
    "What it is: tests web and mobile applications on real cloud-hosted devices and browsers.\nPurpose: “How do I test across devices without buying them?”\nExample: Run interface tests on phone models used by customers.\nRemember: it does not host the application; it runs remote tests.",
    "Qué es: prueba apps web y mobile en dispositivos y browsers reales.\nPropósito: “¿Cómo pruebo mi aplicación en distintos dispositivos sin comprarlos?”\nEjemplo: Ejecutar pruebas de interfaz en modelos de móviles usados por clientes.\nRecuerda: no aloja la app; ejecuta pruebas."
  ],
  [
    "Amazon Comprehend",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: Serviço de processamento de linguagem natural que identifica informações e significado em textos.\nPropósito: “Como extraio significado de textos sem criar um modelo próprio?”\nExemplo: Identificar o sentimento de avaliações escritas por clientes.\nPara lembrar: Textract extrai texto de documentos; Comprehend interpreta esse texto.",
    "What it is: A natural-language processing service identifying information and meaning in text.\nPurpose: “How do I extract meaning from text without building my own model?”\nExample: Identify sentiment in written customer reviews.\nRemember: Textract extracts text; Comprehend interprets it.",
    "Qué es: Servicio de procesamiento de lenguaje natural que identifica información y significado en texto.\nPropósito: “¿Cómo extraigo significado de texto sin crear un modelo propio?”\nEjemplo: Identificar sentimiento en reseñas escritas por clientes.\nRecuerda: Textract extrae texto; Comprehend lo interpreta."
  ],
  [
    "Amazon Lex",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: cria interfaces conversacionais de voz e texto.\nPropósito: “Como crio um assistente que entende pedidos em uma conversa?”\nExemplo: Um bot identifica a intenção de reservar hotel e solicita as datas.\nPara lembrar: Polly sintetiza voz; Lex entende a conversa e gerencia intents.",
    "What it is: builds conversational voice and text interfaces.\nPurpose: “How do I build an assistant that understands conversational requests?”\nExample: A bot identifies a hotel-booking intent and asks for dates.\nRemember: Polly synthesizes speech; Lex understands conversation and manages intents.",
    "Qué es: crea interfaces conversacionales de voz y texto.\nPropósito: “¿Cómo creo un asistente que entiende peticiones en una conversación?”\nEjemplo: Un bot identifica la intención de reservar hotel y solicita fechas.\nRecuerda: Polly sintetiza voz; Lex entiende la conversación."
  ],
  [
    "Amazon Polly",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: converte texto em fala natural.\nPropósito: “Como transformo texto em áudio falado?”\nExemplo: Gerar a narração de uma notícia a partir de seu texto.\nPara lembrar: Transcribe faz fala para texto; Polly faz texto para fala.",
    "What it is: converts text into natural-sounding speech.\nPurpose: “How do I turn text into spoken audio?”\nExample: Generate news narration from its text.\nRemember: Transcribe is speech-to-text; Polly is text-to-speech.",
    "Qué es: convierte texto en voz natural.\nPropósito: “¿Cómo convierto texto en audio hablado?”\nEjemplo: Generar la narración de una noticia a partir del texto.\nRecuerda: Transcribe convierte voz a texto; Polly texto a voz."
  ],
  [
    "Amazon Rekognition",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: analisa imagens e vídeos para objetos, faces, texto e conteúdo impróprio.\nPropósito: “Como reconheço conteúdo em imagens ou vídeos?”\nExemplo: Identificar objetos ou conteúdo impróprio em imagens enviadas pelos usuários.\nPara lembrar: Textract é especializado em documentos e formulários.",
    "What it is: analyzes images and video for objects, faces, text, and unsafe content.\nPurpose: “How do I recognize image or video content?”\nExample: Identify objects or inappropriate content in user-uploaded images.\nRemember: Textract specializes in documents and forms.",
    "Qué es: analiza imágenes y video para objetos, rostros, texto y contenido.\nPropósito: “¿Cómo reconozco contenido en imágenes o vídeos?”\nEjemplo: Identificar objetos o contenido inapropiado en imágenes de usuarios.\nRecuerda: Textract se especializa en documentos."
  ],
  [
    "Amazon SageMaker AI",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: plataforma para preparar dados, treinar, ajustar e implantar modelos de ML.\nPropósito: “Como desenvolvo e disponibilizo meu próprio modelo de machine learning?”\nExemplo: Treinar um modelo de previsão e criar um endpoint para previsões.\nPara lembrar: serviços AI como Rekognition oferecem capacidades prontas.",
    "What it is: platform to prepare data, train, tune, and deploy ML models.\nPurpose: “How do I develop and serve my own machine-learning model?”\nExample: Train a forecasting model and create an inference endpoint.\nRemember: AI services such as Rekognition provide prebuilt capabilities.",
    "Qué es: plataforma para preparar datos, entrenar y desplegar modelos ML.\nPropósito: “¿Cómo desarrollo y publico mi propio modelo de machine learning?”\nEjemplo: Entrenar un modelo de predicción y crear un endpoint de inferencia.\nRecuerda: servicios como Rekognition ofrecen capacidades listas."
  ],
  [
    "Amazon Textract",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: extrai texto, tabelas, formulários e pares chave-valor de documentos.\nPropósito: “Como tiro informações de documentos digitalizados?”\nExemplo: Extrair campos e tabelas de uma imagem de formulário.\nPara lembrar: Rekognition é visão geral; Textract entende estrutura documental.",
    "What it is: extracts text, tables, forms, and key-value pairs from documents.\nPurpose: “How do I extract information from scanned documents?”\nExample: Extract fields and tables from a form image.\nRemember: Rekognition is general vision; Textract understands document structure.",
    "Qué es: extrae texto, tablas y formularios de documentos.\nPropósito: “¿Cómo extraigo información de documentos digitalizados?”\nEjemplo: Extraer campos y tablas de la imagen de un formulario.\nRecuerda: Rekognition es visión general; Textract entiende documentos."
  ],
  [
    "Amazon Transcribe",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: converte áudio em texto, com recursos de identificação e vocabulário.\nPropósito: “Como transformo fala em texto?”\nExemplo: Transcrever uma chamada de atendimento para análise posterior.\nPara lembrar: Polly converte texto em voz.",
    "What it is: converts audio to text with speaker and vocabulary features.\nPurpose: “How do I turn speech into text?”\nExample: Transcribe a support call for later analysis.\nRemember: Polly converts text to speech.",
    "Qué es: convierte audio en texto.\nPropósito: “¿Cómo convierto voz en texto?”\nEjemplo: Transcribir una llamada de soporte para analizarla después.\nRecuerda: Polly convierte texto en voz."
  ],
  [
    "Amazon Translate",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html",
    "O que é: tradução automática neural de texto.\nPropósito: “Como traduzo texto automaticamente entre idiomas?”\nExemplo: Traduzir descrições de produtos para o idioma do cliente.\nPara lembrar: Transcribe trata áudio; Translate trata texto entre idiomas.",
    "What it is: neural machine translation for text.\nPurpose: “How do I automatically translate text between languages?”\nExample: Translate product descriptions into the customer's language.\nRemember: Transcribe handles audio; Translate handles text across languages.",
    "Qué es: traducción automática neural de texto.\nPropósito: “¿Cómo traduzco texto automáticamente entre idiomas?”\nEjemplo: Traducir descripciones de productos al idioma del cliente.\nRecuerda: Transcribe procesa audio; Translate procesa texto."
  ],
  [
    "VMware Cloud on AWS",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Ambiente VMware sobre infraestrutura AWS, preservando ferramentas como vSphere e vCenter.\nPropósito: “Como estendo um ambiente VMware preservando suas ferramentas?”\nExemplo: Reconhecer uma arquitetura que mantém vSphere e vCenter na migração.\nPara lembrar: MGN faz rehost para EC2; VMware Cloud mantém a stack VMware.",
    "What it is: A VMware environment on AWS infrastructure, retaining tools such as vSphere and vCenter.\nPurpose: “How do I extend VMware while preserving its tools?”\nExample: Recognize an architecture retaining vSphere and vCenter during migration.\nRemember: MGN rehosts onto EC2; VMware Cloud retains the VMware stack.",
    "Qué es: Entorno VMware sobre infraestructura AWS que conserva herramientas como vSphere y vCenter.\nPropósito: “¿Cómo extiendo VMware conservando sus herramientas?”\nEjemplo: Reconocer una arquitectura que mantiene vSphere y vCenter al migrar.\nRecuerda: MGN rehostea a EC2; VMware Cloud mantiene la stack."
  ],
  [
    "Amazon ECS Anywhere",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: estende o control plane ECS a servidores externos.\nPropósito: “Como gerencio containers de servidores locais usando ECS?”\nExemplo: Registrar servidores existentes para executar tarefas administradas pelo ECS.\nPara lembrar: Outposts leva hardware AWS ao local; ECS Anywhere registra máquinas existentes.",
    "What it is: extends the ECS control plane to external servers.\nPurpose: “How do I manage on-premises containers through ECS?”\nExample: Register existing servers to run ECS-managed tasks.\nRemember: Outposts brings AWS hardware onsite; ECS Anywhere registers existing machines.",
    "Qué es: extiende el control plane ECS a servidores externos.\nPropósito: “¿Cómo gestiono containers locales usando ECS?”\nEjemplo: Registrar servidores existentes para ejecutar tareas administradas por ECS.\nRecuerda: Outposts lleva hardware AWS; ECS Anywhere usa máquinas existentes."
  ],
  [
    "Amazon EKS Anywhere",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: cria e opera clusters Kubernetes compatíveis com EKS na infraestrutura do cliente.\nPropósito: “Como opero Kubernetes no meu datacenter com ferramentas da AWS?”\nExemplo: Criar um cluster local e administrar seu ciclo de vida com EKS Anywhere.\nPara lembrar: EKS regional opera o control plane na AWS.",
    "What it is: creates and operates EKS-compatible Kubernetes clusters on customer infrastructure.\nPurpose: “How do I operate on-premises Kubernetes with AWS tooling?”\nExample: Create a local cluster and manage its lifecycle with EKS Anywhere.\nRemember: Regional EKS runs its control plane in AWS.",
    "Qué es: crea clusters Kubernetes compatibles con EKS en infraestructura del cliente.\nPropósito: “¿Cómo opero Kubernetes local con herramientas AWS?”\nEjemplo: Crear un cluster local y gestionar su ciclo de vida con EKS Anywhere.\nRecuerda: EKS regional opera el control plane en AWS."
  ],
  [
    "Amazon EKS Distro",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: distribuição open source dos componentes Kubernetes usados pelo EKS.\nPropósito: “Qual distribuição uso para montar Kubernetes com componentes testados para EKS?”\nExemplo: Construir um cluster próprio com a distribuição EKS Distro.\nPara lembrar: EKS Anywhere adiciona ferramentas de lifecycle; EKS Distro é a distribuição.",
    "What it is: open-source distribution of Kubernetes components used by EKS.\nPurpose: “Which distribution provides Kubernetes components tested for EKS?”\nExample: Build a self-managed cluster using EKS Distro.\nRemember: EKS Anywhere adds lifecycle tooling; EKS Distro is the distribution.",
    "Qué es: distribución open source de Kubernetes usada por EKS.\nPropósito: “¿Qué distribución ofrece componentes Kubernetes probados para EKS?”\nEjemplo: Construir un cluster propio usando EKS Distro.\nRecuerda: EKS Anywhere agrega lifecycle; Distro es la distribución."
  ],
  [
    "AWS Auto Scaling",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: centraliza scaling plans para vários recursos escaláveis.\nPropósito: “Como reconheço planos de ajuste de capacidade envolvendo vários recursos?”\nExemplo: Entender um plano que coordena alvos de utilização de recursos compatíveis.\nPara lembrar: EC2 Auto Scaling administra especificamente Auto Scaling Groups.",
    "What it is: centralizes scaling plans across multiple scalable resources.\nPurpose: “How do I recognize scaling plans spanning several resources?”\nExample: Understand a plan coordinating utilization targets for supported resources.\nRemember: EC2 Auto Scaling specifically manages Auto Scaling Groups.",
    "Qué es: centraliza scaling plans para varios recursos.\nPropósito: “¿Cómo reconozco planes de escalado de varios recursos?”\nEjemplo: Entender un plan que coordina objetivos de uso de recursos compatibles.\nRecuerda: EC2 Auto Scaling gestiona Auto Scaling Groups."
  ],
  [
    "AWS Command Line Interface (AWS CLI)",
    "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html",
    "O que é: administra AWS por comandos e scripts usando APIs.\nPropósito: “Como administro AWS por comandos em vez de cliques?”\nExemplo: Listar buckets S3 em um script usando credenciais autorizadas.\nPara lembrar: Management Console é interface gráfica; SDK integra a API no código.",
    "What it is: manages AWS through commands and scripts using APIs.\nPurpose: “How do I manage AWS through commands instead of clicks?”\nExample: List S3 buckets in a script using authorized credentials.\nRemember: Management Console is graphical; SDKs embed APIs in code.",
    "Qué es: administra AWS con comandos y scripts.\nPropósito: “¿Cómo administro AWS con comandos en vez de clics?”\nEjemplo: Listar buckets S3 en un script con credenciales autorizadas.\nRecuerda: Console es gráfica; SDK integra API en código."
  ],
  [
    "AWS Health Dashboard",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: mostra eventos AWS personalizados que afetam contas e recursos.\nPropósito: “Como sei se um evento AWS afeta meus recursos?”\nExemplo: Ver um aviso de manutenção que exige ação em uma instância da conta.\nPara lembrar: Service Health mostra estado geral; o dashboard pessoal relaciona recursos próprios.",
    "What it is: shows personalized AWS events affecting accounts and resources.\nPurpose: “How do I know whether an AWS event affects my resources?”\nExample: View a maintenance notice requiring action on an account instance.\nRemember: Service Health is general; the personal dashboard maps your resources.",
    "Qué es: muestra eventos AWS que afectan cuentas y recursos.\nPropósito: “¿Cómo sé si un evento AWS afecta mis recursos?”\nEjemplo: Ver un aviso de mantenimiento que exige actuar sobre una instancia de la cuenta.\nRecuerda: Service Health es general; el dashboard es personalizado."
  ],
  [
    "AWS License Manager",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: rastreia e aplica regras de licenciamento de software.\nPropósito: “Como acompanho o uso das licenças de software que já possuo?”\nExemplo: Controlar o consumo de licenças trazidas para instâncias EC2.\nPara lembrar: não compra capacidade; governa o uso de licenças.",
    "What it is: tracks and enforces software licensing rules.\nPurpose: “How do I track software licenses I already own?”\nExample: Track consumption of licenses brought to EC2 instances.\nRemember: it does not buy capacity; it governs license use.",
    "Qué es: rastrea y aplica reglas de licencias.\nPropósito: “¿Cómo sigo el uso de licencias de software que ya poseo?”\nEjemplo: Controlar el consumo de licencias usadas en instancias EC2.\nRecuerda: gobierna licencias, no compra capacidad."
  ],
  [
    "Amazon Managed Grafana",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: dashboards Grafana gerenciados para múltiplas fontes de observabilidade.\nPropósito: “Como reúno visualizações de observabilidade em dashboards?”\nExemplo: Mostrar métricas de diferentes fontes em um painel Grafana gerenciado.\nPara lembrar: Managed Prometheus armazena/consulta métricas; Grafana as visualiza.",
    "What it is: managed Grafana dashboards across observability data sources.\nPurpose: “How do I combine observability views in dashboards?”\nExample: Display metrics from different sources in managed Grafana.\nRemember: Managed Prometheus stores/queries metrics; Grafana visualizes them.",
    "Qué es: dashboards Grafana administrados.\nPropósito: “¿Cómo reúno visualizaciones de observabilidad en dashboards?”\nEjemplo: Mostrar métricas de distintas fuentes en Grafana administrado.\nRecuerda: Prometheus almacena; Grafana visualiza."
  ],
  [
    "Amazon Managed Service for Prometheus",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: coleta e consulta métricas compatíveis com Prometheus em escala.\nPropósito: “Como armazeno e consulto métricas do ecossistema Prometheus?”\nExemplo: Consultar métricas de containers com PromQL sem operar o servidor de armazenamento.\nPara lembrar: CloudWatch é observabilidade nativa ampla; Prometheus preserva ecossistema e PromQL.",
    "What it is: collects and queries Prometheus-compatible metrics at scale.\nPurpose: “How do I store and query Prometheus-ecosystem metrics?”\nExample: Query container metrics with PromQL without operating the storage server.\nRemember: CloudWatch is broad AWS-native observability; Prometheus preserves PromQL.",
    "Qué es: recopila métricas compatibles con Prometheus.\nPropósito: “¿Cómo almaceno y consulto métricas del ecosistema Prometheus?”\nEjemplo: Consultar métricas de containers con PromQL sin operar el servidor de almacenamiento.\nRecuerda: CloudWatch es nativo AWS; Prometheus conserva PromQL."
  ],
  [
    "AWS Management Console",
    "https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/getting-started.html",
    "O que é: interface web gráfica para configurar e observar recursos AWS.\nPropósito: “Como configuro e consulto AWS por uma interface visual?”\nExemplo: Abrir a página de uma instância EC2 para conferir seu estado.\nPara lembrar: CLI e IaC são preferíveis para automação repetível.",
    "What it is: graphical web interface for configuring and observing AWS resources.\nPurpose: “How do I configure and inspect AWS visually?”\nExample: Open an EC2 instance page to check its state.\nRemember: CLI and IaC are preferable for repeatable automation.",
    "Qué es: interfaz web gráfica para recursos AWS.\nPropósito: “¿Cómo configuro y consulto AWS visualmente?”\nEjemplo: Abrir la página de una instancia EC2 para comprobar su estado.\nRecuerda: CLI e IaC son mejores para automatización."
  ],
  [
    "AWS Proton",
    "https://docs.aws.amazon.com/proton/latest/userguide/proton-end-of-support.html",
    "O que é: Serviço legado que padronizava infraestrutura e pipelines para aplicações de containers e serverless.\nPropósito: “Como reconheço uma plataforma de templates para aplicações container e serverless?”\nExemplo: Entender um ambiente existente em que a equipe publica templates de infraestrutura.\nPara lembrar: O suporte terminou em 07/10/2026. Mantido para reconhecer o nome no guia da prova, não como recomendação para projetos novos. A infraestrutura já implantada não é encerrada por esse fim de suporte.",
    "What it is: A legacy service that standardized infrastructure and pipelines for container and serverless applications.\nPurpose: “How do I recognize a template platform for container and serverless apps?”\nExample: Understand an existing environment with team-published infrastructure templates.\nRemember: Support ended on 2026-10-07. Retained for name recognition in the exam guide, not as a new-project recommendation. Existing deployed infrastructure is not shut down by this support ending.",
    "Qué es: Servicio heredado que estandarizaba infraestructura y pipelines para aplicaciones de containers y serverless.\nPropósito: “¿Cómo reconozco una plataforma de templates para containers y serverless?”\nEjemplo: Entender un entorno existente donde el equipo publica templates de infraestructura.\nRecuerda: El soporte terminó el 07/10/2026. Se conserva para reconocer el nombre del temario, no como recomendación nueva. La infraestructura desplegada no se apaga por este fin de soporte."
  ],
  [
    "AWS Well-Architected Tool",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: revisa workloads segundo os pilares Well-Architected e registra melhorias.\nPropósito: “Como reviso riscos e decisões da arquitetura de forma estruturada?”\nExemplo: Avaliar resiliência e custo de uma aplicação e registrar melhorias.\nPara lembrar: Trusted Advisor gera checks da conta; Well-Architected conduz revisão do workload.",
    "What it is: reviews workloads against Well-Architected pillars and tracks improvements.\nPurpose: “How do I review architecture risks and decisions systematically?”\nExample: Assess an application's resilience and cost and record improvements.\nRemember: Trusted Advisor generates account checks; Well-Architected guides workload review.",
    "Qué es: revisa workloads según pilares Well-Architected.\nPropósito: “¿Cómo reviso riesgos y decisiones de arquitectura de forma estructurada?”\nEjemplo: Evaluar resiliencia y costo de una aplicación y registrar mejoras.\nRecuerda: Trusted Advisor da checks; Well-Architected guía la revisión."
  ],
  [
    "AWS Application Discovery Service",
    "https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html",
    "O que é: coleta inventário, dependências e uso de servidores on-premises.\nPropósito: “Como descubro dependências antes de planejar uma migração?”\nExemplo: Identificar quais servidores se comunicam para definir ondas de migração.\nPara lembrar: Descoberta identifica servidores e dependências; MGN executa migração. Application Discovery Service está fechado a novos clientes; a AWS direciona novos projetos para AWS Transform.",
    "What it is: collects on-premises server inventory, dependencies, and utilization.\nPurpose: “How do I discover dependencies before planning migration?”\nExample: Identify communicating servers to define migration waves.\nRemember: Discovery identifies servers and dependencies; MGN performs migration. Application Discovery Service is closed to new customers; AWS directs new projects to AWS Transform.",
    "Qué es: recopila inventario y dependencias on-premises.\nPropósito: “¿Cómo descubro dependencias antes de planificar una migración?”\nEjemplo: Identificar servidores que se comunican para definir oleadas de migración.\nRecuerda: Discovery identifica servidores y dependencias; MGN ejecuta migración. Application Discovery Service está cerrado a nuevos clientes; AWS dirige nuevos proyectos a AWS Transform."
  ],
  [
    "Amazon Kinesis Video Streams",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html",
    "O que é: ingere, armazena e processa streams de vídeo de dispositivos.\nPropósito: “Como ingiro vídeos de dispositivos para análise ou reprodução?”\nExemplo: Enviar o fluxo de uma câmera conectada a uma aplicação na nuvem.\nPara lembrar: Kinesis Data Streams transporta registros; Video Streams trata mídia temporal.",
    "What it is: ingests, stores, and processes video streams from devices.\nPurpose: “How do I ingest device video for analysis or playback?”\nExample: Send a connected camera's stream to a cloud application.\nRemember: Kinesis Data Streams transports records; Video Streams handles timed media.",
    "Qué es: ingiere y procesa streams de video de dispositivos.\nPropósito: “¿Cómo ingiero vídeo de dispositivos para análisis o reproducción?”\nEjemplo: Enviar el flujo de una cámara conectada a una aplicación en la nube.\nRecuerda: Data Streams transporta registros; Video Streams media."
  ],
  [
    "AWS Shield",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: proteção DDoS; Standard é automática, Advanced amplia detecção, suporte e proteção de custos.\nPropósito: “Como protejo a disponibilidade contra ataques de negação de serviço?”\nExemplo: Reconhecer a proteção DDoS associada aos endpoints suportados.\nPara lembrar: WAF filtra requests HTTP; Shield mitiga DDoS.",
    "What it is: DDoS protection; Standard is automatic, while Advanced adds detection, support, and cost protection.\nPurpose: “How do I protect availability against denial-of-service attacks?”\nExample: Recognize DDoS protection associated with supported endpoints.\nRemember: WAF filters HTTP requests; Shield mitigates DDoS.",
    "Qué es: protección DDoS; Standard automática y Advanced ampliada.\nPropósito: “¿Cómo protejo disponibilidad frente a denegación de servicio?”\nEjemplo: Reconocer la protección DDoS de endpoints compatibles.\nRecuerda: WAF filtra HTTP; Shield mitiga DDoS."
  ],
  [
    "AWS Artifact",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: portal de relatórios de conformidade e acordos AWS.\nPropósito: “Onde obtenho documentos de conformidade da própria AWS?”\nExemplo: Baixar um relatório de auditoria AWS solicitado pela equipe de compliance.\nPara lembrar: Artifact fornece documentos; Audit Manager coleta evidências próprias.",
    "What it is: portal for AWS compliance reports and agreements.\nPurpose: “Where do I obtain AWS compliance documents?”\nExample: Download an AWS audit report requested by the compliance team.\nRemember: Artifact provides AWS documents; Audit Manager collects your evidence.",
    "Qué es: portal de informes de compliance y acuerdos AWS.\nPropósito: “¿Dónde obtengo documentos de conformidad de AWS?”\nEjemplo: Descargar un informe de auditoría AWS solicitado por compliance.\nRecuerda: Artifact entrega documentos AWS."
  ],
  [
    "AWS CloudHSM",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: HSM dedicado sob controle do cliente para operações criptográficas.\nPropósito: “Como uso módulos criptográficos dedicados sob meu controle?”\nExemplo: Atender uma aplicação que exige interfaces criptográficas de um HSM dedicado.\nPara lembrar: KMS é mais integrado e gerenciado; CloudHSM exige administrar cluster e chaves.",
    "What it is: dedicated customer-controlled HSMs for cryptographic operations.\nPurpose: “How do I use dedicated cryptographic modules under my control?”\nExample: Support an application requiring dedicated-HSM cryptographic interfaces.\nRemember: KMS is more managed and integrated; CloudHSM requires cluster/key administration.",
    "Qué es: HSM dedicado controlado por el cliente.\nPropósito: “¿Cómo uso módulos criptográficos dedicados bajo mi control?”\nEjemplo: Atender una aplicación que exige interfaces de un HSM dedicado.\nRecuerda: KMS es más administrado; CloudHSM exige operar el cluster."
  ],
  [
    "AWS Directory Service",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: Microsoft Active Directory gerenciado ou conectores para diretórios existentes.\nPropósito: “Como integro workloads AWS a um diretório corporativo Microsoft?”\nExemplo: Associar servidores Windows a um domínio Active Directory.\nPara lembrar: Cognito gerencia usuários de aplicações; Directory Service atende identidades corporativas AD.",
    "What it is: managed Microsoft Active Directory or connectors to existing directories.\nPurpose: “How do I integrate AWS workloads with a corporate Microsoft directory?”\nExample: Join Windows servers to an Active Directory domain.\nRemember: Cognito manages application users; Directory Service serves corporate AD identities.",
    "Qué es: Microsoft Active Directory administrado o conectores.\nPropósito: “¿Cómo integro workloads AWS con un directorio corporativo Microsoft?”\nEjemplo: Unir servidores Windows a un dominio Active Directory.\nRecuerda: Cognito gestiona usuarios de apps; Directory Service identidades AD."
  ],
  [
    "AWS Backup",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: políticas centralizadas de backup, retenção e cópia entre contas/Regions.\nPropósito: “Como centralizo políticas de backup de vários serviços?”\nExemplo: Aplicar retenção e cópia de backups a recursos selecionados da organização.\nPara lembrar: snapshots nativos são por serviço; AWS Backup centraliza políticas.",
    "What it is: centralized backup, retention, and cross-account/Region copy policies.\nPurpose: “How do I centralize backup policies across services?”\nExample: Apply backup retention and copying to selected organization resources.\nRemember: native snapshots are service-specific; AWS Backup centralizes policy.",
    "Qué es: políticas centralizadas de backup y retención.\nPropósito: “¿Cómo centralizo políticas de backup de varios servicios?”\nEjemplo: Aplicar retención y copia de backups a recursos seleccionados de la organización.\nRecuerda: snapshots son por servicio; AWS Backup centraliza."
  ],
  [
    "Amazon FSx",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: família de sistemas de arquivos gerenciados. Escolha pela compatibilidade da aplicação.\nPropósito: “Como escolho um sistema de arquivos especializado sem administrá-lo do zero?”\nExemplo: Escolher Windows File Server para SMB ou Lustre para processamento paralelo.\nPara lembrar: Escolha pelo protocolo e pelo workload: Windows/SMB, Lustre/processamento paralelo, ONTAP/recursos NetApp ou OpenZFS/NFS. EFS é uma alternativa elástica para arquivos Linux compartilhados.",
    "What it is: managed file-system family chosen for application compatibility.\nPurpose: “How do I choose a specialized managed filesystem?”\nExample: Choose Windows File Server for SMB or Lustre for parallel processing.\nRemember: Choose by protocol and workload: Windows/SMB, Lustre/parallel processing, ONTAP/NetApp features, or OpenZFS/NFS. EFS is an elastic alternative for shared Linux files.",
    "Qué es: familia de sistemas de archivos administrados elegidos por compatibilidad.\nPropósito: “¿Cómo elijo un sistema de archivos especializado administrado?”\nEjemplo: Elegir Windows File Server para SMB o Lustre para procesamiento paralelo.\nRecuerda: Elige según protocolo y carga: Windows/SMB, Lustre/procesamiento paralelo, ONTAP/funciones NetApp u OpenZFS/NFS. EFS es una alternativa elástica para archivos Linux compartidos."
  ],
  [
    "Amazon S3 Glacier storage classes",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: classes de archive de baixo custo com diferentes tempos de retrieval.\nPropósito: “Como arquivo dados considerando custo e prazo de recuperação?”\nExemplo: Separar arquivos que exigem acesso imediato daqueles que podem aguardar restauração.\nPara lembrar: Glacier Instant Retrieval atende acesso imediato; Deep Archive é o mais lento e barato.",
    "What it is: low-cost archive classes with different retrieval times.\nPurpose: “How do I archive data based on cost and retrieval time?”\nExample: Separate files needing immediate access from those that can wait for restore.\nRemember: Glacier Instant Retrieval is immediate; Deep Archive is slowest and cheapest.",
    "Qué es: classes de archive económicas con tiempos de retrieval distintos.\nPropósito: “¿Cómo archivo datos según costo y tiempo de recuperación?”\nEjemplo: Separar archivos de acceso inmediato de los que pueden esperar restauración.\nRecuerda: Instant Retrieval es inmediato; Deep Archive más lento y barato."
  ],
  [
    "AWS Storage Gateway",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: conecta aplicações on-premises a storage AWS por interfaces file, volume ou tape.\nPropósito: “Como continuo usando interfaces locais com armazenamento na AWS?”\nExemplo: Uma aplicação de backup grava em uma interface de fita virtual integrada à nuvem.\nPara lembrar: DataSync move datasets; Storage Gateway apresenta storage híbrido persistente.",
    "What it is: connects on-premises applications to AWS storage through file, volume, or tape interfaces.\nPurpose: “How do I keep local interfaces while using AWS storage?”\nExample: A backup application writes to a cloud-integrated virtual tape interface.\nRemember: DataSync moves datasets; Storage Gateway presents persistent hybrid storage.",
    "Qué es: conecta aplicaciones on-premises a storage AWS por file, volume o tape.\nPropósito: “¿Cómo mantengo interfaces locales usando almacenamiento AWS?”\nEjemplo: Una aplicación de backup escribe en una interfaz de cinta virtual conectada a la nube.\nRecuerda: DataSync mueve datos; Storage Gateway presenta storage persistente."
  ],
  [
    "AWS Client VPN",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: VPN gerenciada para usuários individuais acessarem VPC e redes conectadas.\nPropósito: “Como um funcionário remoto acessa a rede privada?”\nExemplo: Conectar o notebook de um administrador autorizado à VPC por VPN.\nPara lembrar: Site-to-Site VPN conecta redes inteiras; Client VPN conecta dispositivos.",
    "What it is: managed VPN for individual users to access VPCs and connected networks.\nPurpose: “How does a remote employee access a private network?”\nExample: Connect an authorized administrator's laptop to a VPC through VPN.\nRemember: Site-to-Site VPN connects networks; Client VPN connects devices.",
    "Qué es: VPN administrada para usuarios individuales.\nPropósito: “¿Cómo accede un empleado remoto a una red privada?”\nEjemplo: Conectar el portátil de un administrador autorizado a la VPC por VPN.\nRecuerda: Site-to-Site conecta redes; Client VPN dispositivos."
  ],
  [
    "AWS Direct Connect",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: conexão de rede dedicada e privada entre cliente e AWS.\nPropósito: “Como conecto minha rede à AWS por um circuito dedicado?”\nExemplo: Levar tráfego híbrido contínuo por uma conexão de capacidade planejada.\nPara lembrar: VPN usa internet e pode servir de backup; Direct Connect não é criptografado por padrão.",
    "What it is: dedicated private network connection between a customer and AWS.\nPurpose: “How do I connect my network to AWS over a dedicated circuit?”\nExample: Carry sustained hybrid traffic over a planned-capacity connection.\nRemember: VPN uses the internet and can back it up; Direct Connect is not encrypted by default.",
    "Qué es: conexión dedicada y privada entre cliente y AWS.\nPropósito: “¿Cómo conecto mi red con AWS mediante un circuito dedicado?”\nEjemplo: Transportar tráfico híbrido continuo por una conexión de capacidad planificada.\nRecuerda: VPN usa internet; Direct Connect no cifra por defecto."
  ],
  [
    "Elastic Load Balancing",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
    "O que é: distribui tráfego entre destinos saudáveis, como instâncias e containers.\nPropósito: “Como distribuo acessos entre os servidores saudáveis?”\nExemplo: Entregar requisições de uma loja às instâncias disponíveis em várias AZs.\nPara lembrar: ALB entende HTTP e rotas da aplicação; NLB trabalha com conexões de rede; GWLB distribui inspeção entre appliances. Health checks evitam destinos não saudáveis. ELB distribui; Auto Scaling cria ou remove capacidade.",
    "What it is: distributes traffic among healthy targets such as instances and containers.\nPurpose: “How do I distribute traffic across healthy servers?”\nExample: Send store requests to available instances across AZs.\nRemember: ALB understands HTTP and application routes; NLB handles network connections; GWLB distributes inspection across appliances. Health checks avoid unhealthy targets. ELB distributes traffic; Auto Scaling changes capacity.",
    "Qué es: distribuye tráfico entre destinos saludables, como instancias y containers.\nPropósito: “¿Cómo distribuyo tráfico entre servidores saludables?”\nEjemplo: Enviar solicitudes de una tienda a instancias disponibles en varias AZs.\nRecuerda: ALB entiende HTTP y rutas; NLB maneja conexiones de red; GWLB distribuye inspección entre appliances. Health checks evitan destinos no saludables. ELB distribuye; Auto Scaling cambia capacidad."
  ],
  [
    "AWS Global Accelerator",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: IPs anycast estáticos e backbone AWS para acelerar aplicações regionais.\nPropósito: “Como melhoro o caminho de conexões globais sem depender de cache?”\nExemplo: Usar IPs de entrada estáticos para uma aplicação TCP distribuída em Regiões.\nPara lembrar: CloudFront faz cache HTTP no edge; Global Accelerator encaminha conexões.",
    "What it is: static anycast IPs and the AWS backbone to accelerate Regional applications.\nPurpose: “How do I improve global connection paths without relying on caching?”\nExample: Use static entry IPs for a TCP application across Regions.\nRemember: CloudFront caches HTTP at the edge; Global Accelerator routes connections.",
    "Qué es: IP anycast estáticas y backbone AWS para acelerar aplicaciones.\nPropósito: “¿Cómo mejoro conexiones globales sin depender de caché?”\nEjemplo: Usar IPs de entrada estáticas para una aplicación TCP entre Regiones.\nRecuerda: CloudFront cachea HTTP; Global Accelerator enruta conexiones."
  ],
  [
    "AWS PrivateLink",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: acesso privado a serviços por interface endpoints sem internet, peering ou transit routing.\nPropósito: “Como acesso um serviço privado sem abrir conectividade geral entre redes?”\nExemplo: Consumir uma API de outra VPC por um interface endpoint.\nPara lembrar: VPC peering conecta redes; PrivateLink expõe um serviço específico.",
    "What it is: private service access through interface endpoints without internet, peering, or transit routing.\nPurpose: “How do I access a private service without connecting entire networks?”\nExample: Consume another VPC's API through an interface endpoint.\nRemember: VPC peering connects networks; PrivateLink exposes one service.",
    "Qué es: acceso privado a servicios mediante interface endpoints.\nPropósito: “¿Cómo accedo a un servicio privado sin conectar redes completas?”\nEjemplo: Consumir una API de otra VPC por un interface endpoint.\nRecuerda: peering conecta redes; PrivateLink expone un servicio."
  ],
  [
    "AWS Site-to-Site VPN",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: túneis IPsec entre customer gateway e AWS.\nPropósito: “Como conecto minha rede local à AWS com túneis criptografados?”\nExemplo: Criar conectividade híbrida por internet ou um caminho de backup.\nPara lembrar: Direct Connect é circuito dedicado; VPN atravessa internet.",
    "What it is: IPsec tunnels between a customer gateway and AWS.\nPurpose: “How do I connect on-premises networks to AWS through encrypted tunnels?”\nExample: Create hybrid connectivity over the internet or a backup path.\nRemember: Direct Connect is dedicated; VPN crosses the internet.",
    "Qué es: túneles IPsec entre customer gateway y AWS.\nPropósito: “¿Cómo conecto mi red local con AWS por túneles cifrados?”\nEjemplo: Crear conectividad híbrida por internet o una ruta de respaldo.\nRecuerda: Direct Connect es dedicado; VPN usa internet."
  ],
  [
    "AWS Transit Gateway",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html",
    "O que é: hub regional para conectar muitas VPCs e redes on-premises.\nPropósito: “Como conecto muitas redes sem uma malha de conexões individuais?”\nExemplo: Concentrar VPCs e redes locais em um hub de roteamento.\nPara lembrar: VPC peering é não transitivo e cresce em malha.",
    "What it is: Regional hub connecting many VPCs and on-premises networks.\nPurpose: “How do I connect many networks without a mesh of individual links?”\nExample: Connect VPCs and on-premises networks through a routing hub.\nRemember: VPC peering is non-transitive and grows as a mesh.",
    "Qué es: hub regional para conectar VPC y redes on-premises.\nPropósito: “¿Cómo conecto muchas redes sin una malla de enlaces individuales?”\nEjemplo: Concentrar VPCs y redes locales en un hub de enrutamiento.\nRecuerda: VPC peering no es transitivo."
  ],
  [
    "Amazon VPC",
    "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    "O que é: rede virtual onde você organiza endereços, subnets, rotas e acesso. Uma subnet pertence a uma AZ.\nPropósito: “Como organizo a rede privada dos meus recursos AWS?”\nExemplo: Separar servidores web e banco em subnets com rotas e controles adequados.\nPara lembrar: Cada subnet pertence a uma AZ. Rotas definem caminhos; Security Groups protegem recursos e Network ACLs filtram a subnet. Internet Gateway permite conectividade pública; NAT permite saída IPv4 privada; endpoints dão acesso privado a serviços compatíveis.",
    "What it is: virtual networking with addresses, subnets, routes, and access controls. A subnet belongs to one AZ.\nPurpose: “How do I organize private networking for AWS resources?”\nExample: Separate web servers and databases into subnets with appropriate routes and controls.\nRemember: Each subnet belongs to one AZ. Routes define paths; Security Groups protect resources and Network ACLs filter subnets. Internet Gateways enable public connectivity; NAT enables private IPv4 egress; endpoints provide private access to supported services.",
    "Qué es: red virtual con direcciones, subnets, rutas y controles. Cada subnet pertenece a una AZ.\nPropósito: “¿Cómo organizo la red privada de mis recursos AWS?”\nEjemplo: Separar servidores web y bases en subnets con rutas y controles adecuados.\nRecuerda: Cada subnet pertenece a una AZ. Rutas definen caminos; Security Groups protegen recursos y Network ACLs filtran subnets. Internet Gateway permite conectividad pública; NAT, salida IPv4 privada; endpoints, acceso privado a servicios compatibles."
  ],
  [
    "AWS Identity and Access Management (IAM)",
    "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    "O que é: define quem pode fazer o quê em quais recursos AWS.\nPropósito: “Como defino quem pode fazer o quê nos recursos AWS?”\nExemplo: Dar a uma role de EC2 apenas permissão de leitura em um bucket específico.\nPara lembrar: Users representam identidades; groups reúnem usuários; roles fornecem credenciais temporárias. Policies definem ações, recursos e condições. Um explicit Deny aplicável vence Allow. Prefira menor privilégio, MFA e roles em vez de chaves fixas.",
    "What it is: defines who may perform which actions on AWS resources.\nPurpose: “How do I define who can do what on AWS resources?”\nExample: Give an EC2 role read-only permission on a specific bucket.\nRemember: Users represent identities; groups collect users; roles provide temporary credentials. Policies define actions, resources, and conditions. An applicable explicit Deny overrides Allow. Favor least privilege, MFA, and roles over static keys.",
    "Qué es: define quién puede hacer qué sobre recursos AWS.\nPropósito: “¿Cómo defino quién puede hacer qué en recursos AWS?”\nEjemplo: Dar a una role EC2 solo permiso de lectura en un bucket concreto.\nRecuerda: Users representan identidades; groups reúnen usuarios; roles dan credenciales temporales. Policies definen acciones, recursos y condiciones. Un explicit Deny aplicable vence Allow. Prefiere mínimo privilegio, MFA y roles sobre claves fijas."
  ],
  [
    "AWS IAM Identity Center",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: workforce SSO centralizado para contas AWS e aplicações.\nPropósito: “Como minha equipe entra em várias contas AWS com acesso centralizado?”\nExemplo: Um funcionário faz login corporativo e assume o acesso atribuído a cada conta.\nPara lembrar: IAM users são por conta; Identity Center centraliza workforce.",
    "What it is: centralized workforce SSO for AWS accounts and applications.\nPurpose: “How does my team sign in to multiple AWS accounts centrally?”\nExample: An employee uses corporate sign-in and assigned access for each account.\nRemember: IAM users are account-local; Identity Center centralizes workforce access.",
    "Qué es: workforce SSO centralizado para cuentas y aplicaciones.\nPropósito: “¿Cómo accede mi equipo a varias cuentas AWS de forma centralizada?”\nEjemplo: Un empleado usa login corporativo y acceso asignado a cada cuenta.\nRecuerda: IAM users son por cuenta; Identity Center centraliza."
  ],
  [
    "Amazon Cognito",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: autenticação, diretórios e federação para usuários de aplicações.\nPropósito: “Como adiciono cadastro e login para clientes da minha aplicação?”\nExemplo: Permitir que usuários de um aplicativo móvel entrem com identidades federadas.\nPara lembrar: IAM não deve armazenar milhões de clientes finais.",
    "What it is: authentication, user directories, and federation for application users.\nPurpose: “How do I add customer registration and sign-in to an application?”\nExample: Let mobile-app users sign in with federated identities.\nRemember: IAM should not store millions of end customers.",
    "Qué es: autenticación y federación para usuarios de aplicaciones.\nPropósito: “¿Cómo añado registro y login para clientes de mi aplicación?”\nEjemplo: Permitir que usuarios de una app móvil entren con identidades federadas.\nRecuerda: IAM no almacena millones de clientes finales."
  ],
  [
    "AWS Key Management Service (AWS KMS)",
    "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html",
    "O que é: AWS KMS (Key Management Service) é o serviço gerenciado para criar e controlar chaves de criptografia.\nPropósito: responde a “Como protejo meus dados e controlo quem pode descriptografá-los?”. Integra-se a serviços como S3, EBS e RDS; o uso das chaves pode ser auditado com CloudTrail.\nExemplo: proteger um volume EBS com uma chave cujo uso é permitido apenas às identidades autorizadas.\nPara lembrar: KMS gerencia a chave; Secrets Manager guarda a senha ou o token da aplicação.",
    "What it is: AWS KMS (Key Management Service) is a managed service for creating and controlling encryption keys.\nPurpose: answers “How do I protect my data and control who can decrypt it?”. It integrates with services such as S3, EBS, and RDS; key usage can be audited with CloudTrail.\nExample: protect an EBS volume with a key that only authorized identities can use.\nRemember: KMS manages the key; Secrets Manager stores the application password or token.",
    "Qué es: AWS KMS (Key Management Service) es el servicio administrado para crear y controlar claves de cifrado.\nPropósito: responde “¿Cómo protejo mis datos y controlo quién puede descifrarlos?”. Se integra con S3, EBS y RDS; CloudTrail permite auditar el uso de las claves.\nEjemplo: proteger un volumen EBS con una clave que solo pueden usar identidades autorizadas.\nRecuerda: KMS administra la clave; Secrets Manager guarda la contraseña o el token de la aplicación."
  ],
  [
    "AWS Secrets Manager",
    "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
    "O que é: um cofre gerenciado para senhas de banco de dados, chaves de API e outros segredos usados por aplicações.\nPropósito: responde a “Onde guardo com segurança as credenciais de que minha aplicação precisa?”. A aplicação busca o segredo quando necessário, em vez de deixá-lo escrito no código.\nExemplo: guardar uma senha do RDS e configurar rotação automática. A aplicação precisa estar preparada para buscar a credencial atualizada.\nPara lembrar: Secrets Manager guarda o segredo e usa KMS para criptografá-lo; KMS gerencia a chave que o protege.",
    "What it is: a managed vault for database passwords, API keys, and other application secrets.\nPurpose: answers “Where do I securely store the credentials my application needs?”. The application retrieves the secret when needed instead of hard-coding it.\nExample: store an RDS password and configure automatic rotation. The application must be prepared to retrieve the updated credential.\nRemember: Secrets Manager stores the secret and uses KMS to encrypt it; KMS manages the key that protects it.",
    "Qué es: una caja fuerte administrada para contraseñas de bases de datos, claves de API y otros secretos de aplicaciones.\nPropósito: responde “¿Dónde guardo con seguridad las credenciales que necesita mi aplicación?”. La aplicación recupera el secreto cuando lo necesita en lugar de escribirlo en el código.\nEjemplo: guardar una contraseña de RDS y configurar rotación automática. La aplicación debe poder recuperar la credencial actualizada.\nRecuerda: Secrets Manager guarda el secreto y usa KMS para cifrarlo; KMS administra la clave que lo protege."
  ],
  [
    "AWS Certificate Manager",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: provisiona e renova certificados TLS integrados a serviços AWS.\nPropósito: “Como obtenho e gerencio certificados para HTTPS?”\nExemplo: Associar um certificado gerenciado a um ALB para oferecer HTTPS.\nPara lembrar: ACM Private CA emite certificados privados; ACM público emite certificados públicos.",
    "What it is: provisions and renews TLS certificates integrated with AWS services.\nPurpose: “How do I obtain and manage HTTPS certificates?”\nExample: Associate a managed certificate with an ALB to offer HTTPS.\nRemember: ACM Private CA issues private certificates; public ACM issues public certificates.",
    "Qué es: aprovisiona y renueva certificados TLS.\nPropósito: “¿Cómo obtengo y gestiono certificados HTTPS?”\nEjemplo: Asociar un certificado administrado a un ALB para ofrecer HTTPS.\nRecuerda: ACM Private CA emite certificados privados."
  ],
  [
    "AWS Network Firewall",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: firewall stateful gerenciado e inspeção de tráfego VPC.\nPropósito: “Como inspeciono tráfego de rede da VPC com um firewall gerenciado?”\nExemplo: Encaminhar tráfego de saída por regras de inspeção e filtragem.\nPara lembrar: WAF protege HTTP L7; Network Firewall inspeciona tráfego de rede.",
    "What it is: managed stateful firewall and VPC traffic inspection.\nPurpose: “How do I inspect VPC network traffic with a managed firewall?”\nExample: Route outbound traffic through inspection and filtering rules.\nRemember: WAF protects HTTP L7; Network Firewall inspects network traffic.",
    "Qué es: firewall stateful e inspección de tráfico VPC.\nPropósito: “¿Cómo inspecciono tráfico VPC con un firewall administrado?”\nEjemplo: Enrutar tráfico saliente por reglas de inspección y filtrado.\nRecuerda: WAF protege HTTP; Network Firewall inspecciona red."
  ],
  [
    "AWS Resource Access Manager",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    "O que é: compartilha recursos compatíveis entre contas, normalmente na mesma Organization.\nPropósito: “Como várias contas usam um recurso compatível sem duplicá-lo?”\nExemplo: Compartilhar subnets de uma VPC com contas da organização.\nPara lembrar: não copia o recurso; concede uso compartilhado.",
    "What it is: shares supported resources across accounts, usually within an Organization.\nPurpose: “How can several accounts use a supported resource without duplicating it?”\nExample: Share VPC subnets with organization accounts.\nRemember: it does not copy resources; it grants shared use.",
    "Qué es: comparte recursos compatibles entre cuentas.\nPropósito: “¿Cómo usan varias cuentas un recurso compatible sin duplicarlo?”\nEjemplo: Compartir subnets de una VPC con cuentas de la organización.\nRecuerda: no copia; concede uso compartido."
  ],
  [
    "AWS CloudFormation",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: provisiona infraestrutura declarativa e repetível com stacks.\nPropósito: “Como recrio infraestrutura de forma consistente e versionada?”\nExemplo: Definir uma VPC e uma aplicação em um template e implantá-las como stack.\nPara lembrar: Systems Manager opera recursos; CloudFormation cria e atualiza a infraestrutura.",
    "What it is: provisions repeatable declarative infrastructure through stacks.\nPurpose: “How do I recreate consistent, versioned infrastructure?”\nExample: Define a VPC and application in a template and deploy them as a stack.\nRemember: Systems Manager operates resources; CloudFormation creates and updates infrastructure.",
    "Qué es: aprovisiona infraestructura declarativa y repetible con stacks.\nPropósito: “¿Cómo recreo infraestructura consistente y versionada?”\nEjemplo: Definir VPC y aplicación en un template y desplegarlas como stack.\nRecuerda: Systems Manager opera recursos; CloudFormation los crea."
  ],
  [
    "Amazon CloudWatch",
    "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
    "O que é: observabilidade da infraestrutura e das aplicações.\nPropósito: “Como acompanho o funcionamento e detecto problemas operacionais?”\nExemplo: Um alarme de CPU dispara uma notificação quando sua condição é atendida.\nPara lembrar: Métricas medem comportamento; logs registram eventos; alarmes avaliam condições e acionam respostas. Dados internos do sistema podem exigir agente. CloudWatch monitora a operação; CloudTrail audita chamadas de API.",
    "What it is: infrastructure and application observability.\nPurpose: “How do I monitor operation and detect operational problems?”\nExample: A CPU alarm sends a notification when its condition is met.\nRemember: Metrics measure behavior; logs record events; alarms evaluate conditions and trigger responses. OS-level details may need an agent. CloudWatch monitors operation; CloudTrail audits API calls.",
    "Qué es: observabilidad de infraestructura y aplicaciones.\nPropósito: “¿Cómo vigilo el funcionamiento y detecto problemas operativos?”\nEjemplo: Una alarma de CPU envía una notificación cuando se cumple su condición.\nRecuerda: Métricas miden comportamiento; logs registran eventos; alarmas evalúan condiciones y activan respuestas. Datos internos pueden requerir agente. CloudWatch vigila operación; CloudTrail audita llamadas API."
  ],
  [
    "AWS Organizations",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: governa múltiplas contas, consolidated billing, OUs e SCPs.\nPropósito: “Como governo várias contas AWS com políticas comuns?”\nExemplo: Organizar contas por equipe e limitar ações com SCPs.\nPara lembrar: SCP limita permissões máximas, mas não concede acesso.",
    "What it is: governs multiple accounts with consolidated billing, OUs, and SCPs.\nPurpose: “How do I govern several AWS accounts with common policies?”\nExample: Organize team accounts and constrain actions with SCPs.\nRemember: an SCP limits maximum permissions but grants none.",
    "Qué es: gobierna múltiples cuentas con billing consolidado, OU y SCP.\nPropósito: “¿Cómo gobierno varias cuentas AWS con políticas comunes?”\nEjemplo: Organizar cuentas por equipo y limitar acciones con SCPs.\nRecuerda: una SCP limita permisos, pero no concede acceso."
  ],
  [
    "AWS Control Tower",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: configura e governa uma landing zone multi-account com controles.\nPropósito: “Como estabeleço uma base governada para várias contas?”\nExemplo: Criar uma landing zone e disponibilizar criação padronizada de contas.\nPara lembrar: Organizations é a base; Control Tower orquestra a landing zone.",
    "What it is: sets up and governs a multi-account landing zone with controls.\nPurpose: “How do I establish a governed multi-account foundation?”\nExample: Create a landing zone and standardized account provisioning.\nRemember: Organizations is the foundation; Control Tower orchestrates the landing zone.",
    "Qué es: configura una landing zone multi-account con controles.\nPropósito: “¿Cómo establezco una base gobernada para varias cuentas?”\nEjemplo: Crear una landing zone y aprovisionamiento estandarizado de cuentas.\nRecuerda: Organizations es la base; Control Tower la orquesta."
  ],
  [
    "AWS Systems Manager",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: inventário, patching, automação, Session Manager e parâmetros para recursos.\nPropósito: “Como administro servidores sem executar tudo manualmente em cada um?”\nExemplo: Aplicar patches ou abrir uma sessão autorizada sem expor uma porta SSH.\nPara lembrar: CloudFormation provisiona; Systems Manager administra durante a operação.",
    "What it is: inventory, patching, automation, Session Manager, and parameters for resources.\nPurpose: “How do I administer servers without manual work on each one?”\nExample: Apply patches or open an authorized session without exposing SSH.\nRemember: CloudFormation provisions; Systems Manager operates.",
    "Qué es: inventario, patching, automatización y Session Manager.\nPropósito: “¿Cómo administro servidores sin trabajo manual en cada uno?”\nEjemplo: Aplicar parches o abrir una sesión autorizada sin exponer SSH.\nRecuerda: CloudFormation aprovisiona; Systems Manager opera."
  ],
  [
    "AWS Compute Optimizer",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: recomenda rightsizing com base em métricas e padrões de uso.\nPropósito: “Como descubro recursos com tamanho inadequado para o uso real?”\nExemplo: Avaliar uma recomendação de instância menor baseada nas métricas coletadas.\nPara lembrar: Cost Explorer mostra custo; Compute Optimizer recomenda configuração técnica.",
    "What it is: recommends rightsizing from metrics and usage patterns.\nPurpose: “How do I find resources poorly sized for actual usage?”\nExample: Assess a smaller-instance recommendation based on collected metrics.\nRemember: Cost Explorer shows cost; Compute Optimizer recommends technical sizing.",
    "Qué es: recomienda rightsizing según métricas y uso.\nPropósito: “¿Cómo detecto recursos mal dimensionados para el uso real?”\nEjemplo: Evaluar una recomendación de instancia menor basada en métricas recogidas.\nRecuerda: Cost Explorer muestra costo; Compute Optimizer recomienda tamaño."
  ],
  [
    "AWS Service Catalog",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/management-governance.html",
    "O que é: distribui produtos de infraestrutura aprovados e governados.\nPropósito: “Como ofereço infraestrutura aprovada para uso pelas equipes?”\nExemplo: Permitir que desenvolvedores provisionem apenas produtos padronizados.\nPara lembrar: CloudFormation define templates; Service Catalog os oferece como produtos controlados.",
    "What it is: distributes approved and governed infrastructure products.\nPurpose: “How do I offer approved infrastructure to teams?”\nExample: Let developers provision only standardized products.\nRemember: CloudFormation defines templates; Service Catalog offers controlled products.",
    "Qué es: distribuye productos de infraestructura aprobados.\nPropósito: “¿Cómo ofrezco infraestructura aprobada a los equipos?”\nEjemplo: Permitir que desarrolladores aprovisionen solo productos estandarizados.\nRecuerda: CloudFormation define templates; Service Catalog los publica."
  ],
  [
    "AWS DataSync",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/migration-services.html",
    "O que é: transfere arquivos em alta velocidade entre on-premises, edge e storage AWS.\nPropósito: “Como transfiro arquivos para storage AWS de forma gerenciada?”\nExemplo: Copiar um compartilhamento NFS local para EFS em uma migração.\nPara lembrar: Storage Gateway mantém acesso híbrido; DataSync move dados.",
    "What it is: high-speed file transfer between on premises, edge, and AWS storage.\nPurpose: “How do I transfer files to AWS storage through a managed service?”\nExample: Copy an on-premises NFS share to EFS during migration.\nRemember: Storage Gateway maintains hybrid access; DataSync moves data.",
    "Qué es: transfiere archivos rápidamente entre on-premises y storage AWS.\nPropósito: “¿Cómo transfiero archivos a storage AWS de forma administrada?”\nEjemplo: Copiar un recurso NFS local a EFS durante una migración.\nRecuerda: Storage Gateway mantiene acceso híbrido; DataSync mueve datos."
  ],
  [
    "AWS Database Migration Service",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/migration-services.html",
    "O que é: migra e replica bancos com downtime mínimo, homogêneos ou heterogêneos.\nPropósito: “Como movo dados de um banco enquanto reduzo a parada da migração?”\nExemplo: Copiar dados e replicar alterações até o momento da troca para o novo banco.\nPara lembrar: SCT converte schema; DMS move os dados.",
    "What it is: migrates and replicates homogeneous or heterogeneous databases with minimal downtime.\nPurpose: “How do I move database data while reducing migration downtime?”\nExample: Copy data and replicate changes until switching to the new database.\nRemember: SCT converts schemas; DMS moves data.",
    "Qué es: migra y replica bases con downtime mínimo.\nPropósito: “¿Cómo muevo datos de una base reduciendo la parada de migración?”\nEjemplo: Copiar datos y replicar cambios hasta cambiar a la nueva base.\nRecuerda: SCT convierte schema; DMS mueve datos."
  ],
  [
    "AWS Application Migration Service",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/migration-services.html",
    "O que é: faz lift-and-shift de servidores para EC2 por replicação contínua em block level.\nPropósito: “Como migro servidores inteiros para EC2 com poucas mudanças?”\nExemplo: Replicar um servidor local e fazer o cutover para a instância de destino.\nPara lembrar: DMS migra bancos; MGN migra servidores completos.",
    "What it is: lift-and-shift servers to EC2 using continuous block-level replication.\nPurpose: “How do I migrate entire servers to EC2 with few changes?”\nExample: Replicate an on-premises server and cut over to the target instance.\nRemember: DMS migrates databases; MGN migrates complete servers.",
    "Qué es: lift-and-shift de servidores a EC2 con replicación block-level.\nPropósito: “¿Cómo migro servidores completos a EC2 con pocos cambios?”\nEjemplo: Replicar un servidor local y hacer cutover a la instancia de destino.\nRecuerda: DMS migra bases; MGN servidores completos."
  ],
  [
    "AWS Snow Family",
    "https://docs.aws.amazon.com/snowball/latest/developer-guide/snowball-edge-availability-change.html",
    "O que é: dispositivos físicos para transferência offline e edge computing em locais desconectados.\nPropósito: “Como reconheço a transferência física de grandes volumes de dados?”\nExemplo: Entender uma migração planejada com dispositivo físico por falta de banda suficiente.\nPara lembrar: Snow representa transferência física, diferente do DataSync online. A família está fechada a novos clientes; para projetos novos, a AWS indica Data Transfer Terminal ou parceiros para transferência física.",
    "What it is: physical devices for offline transfer and edge computing in disconnected locations.\nPurpose: “How do I recognize physical transfer of large datasets?”\nExample: Understand a device-based migration planned around insufficient network bandwidth.\nRemember: Snow represents physical transfer, unlike online DataSync. The family is closed to new customers; AWS points new physical-transfer projects to Data Transfer Terminal or partners.",
    "Qué es: dispositivos físicos para transferencia offline y edge computing.\nPropósito: “¿Cómo reconozco transferencia física de grandes volúmenes?”\nEjemplo: Entender una migración con dispositivo físico por falta de ancho de banda.\nRecuerda: Snow representa transferencia física, a diferencia de DataSync online. La familia está cerrada a nuevos clientes; AWS indica Data Transfer Terminal o socios para nuevas transferencias físicas."
  ],
  [
    "AWS Transfer Family",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/migration-services.html",
    "O que é: endpoints gerenciados SFTP, FTPS, FTP e AS2 usando S3/EFS.\nPropósito: “Como recebo arquivos de parceiros usando protocolos tradicionais?”\nExemplo: Permitir uploads SFTP para dados armazenados no S3.\nPara lembrar: DataSync faz transferência acelerada; Transfer Family expõe protocolos.",
    "What it is: managed SFTP, FTPS, FTP, and AS2 endpoints backed by S3/EFS.\nPurpose: “How do I receive partner files through traditional protocols?”\nExample: Allow SFTP uploads for data stored in S3.\nRemember: DataSync accelerates transfer; Transfer Family exposes protocols.",
    "Qué es: endpoints SFTP, FTPS, FTP y AS2 con S3/EFS.\nPropósito: “¿Cómo recibo archivos de socios mediante protocolos tradicionales?”\nEjemplo: Permitir cargas SFTP para datos guardados en S3.\nRecuerda: DataSync acelera; Transfer Family expone protocolos."
  ],
  [
    "Amazon S3 Standard",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: objetos acessados frequentemente, com acesso imediato e redundância entre AZs.\nPropósito: “Qual classe uso para objetos acessados com frequência?”\nExemplo: Guardar imagens consultadas diariamente por uma aplicação.\nPara lembrar: Prioriza acesso frequente e resiliência entre AZs. Não confunda uma classe de armazenamento com Versioning ou backup: são decisões de proteção diferentes.",
    "What it is: frequently accessed objects with immediate retrieval and redundancy across AZs.\nPurpose: “Which class fits frequently accessed objects?”\nExample: Store images read daily by an application.\nRemember: Favors frequent access and cross-AZ resilience. A storage class is not Versioning or backup; those are separate protection decisions.",
    "Qué es: objetos frecuentes con acceso inmediato y redundancia entre AZs.\nPropósito: “¿Qué clase uso para objetos consultados con frecuencia?”\nEjemplo: Guardar imágenes leídas a diario por una aplicación.\nRecuerda: Prioriza acceso frecuente y resiliencia entre AZs. Una clase no es Versioning ni backup; son decisiones de protección distintas."
  ],
  [
    "Amazon S3 Intelligent-Tiering",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: ajustar automaticamente a camada de armazenamento conforme o acesso.\nPropósito: “Como ajusto o custo quando não sei a frequência de acesso aos objetos?”\nExemplo: Armazenar arquivos cujo uso varia e deixar o serviço ajustar as camadas de acesso.\nPara lembrar: Automatiza mudanças de camada de acesso, não transforma objetos em banco de dados. Compare monitoramento, recuperação e opções de arquivamento com o padrão de acesso.",
    "What it is: automatically adjusts storage access tiers according to usage.\nPurpose: “How do I optimize cost when object access is unpredictable?”\nExample: Store files with changing usage and let the service adjust access tiers.\nRemember: Automates access-tier changes, not database behavior. Compare monitoring, retrieval, and archive options against access patterns.",
    "Qué es: ajusta automáticamente niveles de almacenamiento según el acceso.\nPropósito: “¿Cómo optimizo costo si el acceso a objetos es imprevisible?”\nEjemplo: Guardar archivos de uso variable y dejar al servicio ajustar niveles de acceso.\nRecuerda: Automatiza cambios de nivel de acceso, no funciones de base de datos. Compara monitoreo, recuperación y archivo con el patrón de uso."
  ],
  [
    "Amazon S3 One Zone-IA",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: objetos pouco acessados, com recuperação imediata em uma única AZ.\nPropósito: “Como economizo em dados pouco acessados que consigo recriar?”\nExemplo: Guardar uma cópia secundária regenerável sem exigir redundância entre AZs nessa cópia.\nPara lembrar: A economia vem com armazenamento em uma única AZ. Use para dados recriáveis; Standard-IA oferece redundância entre AZs. Recuperação imediata não significa recuperação gratuita.",
    "What it is: infrequently accessed objects with immediate retrieval in one AZ.\nPurpose: “How do I save on infrequently accessed, reproducible data?”\nExample: Store a regenerable secondary copy without requiring cross-AZ redundancy for that copy.\nRemember: Savings come with storage in one AZ. Use for reproducible data; Standard-IA provides cross-AZ redundancy. Immediate retrieval is not free retrieval.",
    "Qué es: objetos poco usados con recuperación inmediata en una AZ.\nPropósito: “¿Cómo ahorro en datos poco usados que puedo recrear?”\nEjemplo: Guardar una copia secundaria regenerable sin exigir redundancia entre AZs para esa copia.\nRecuerda: El ahorro implica almacenamiento en una AZ. Úsalo para datos recreables; Standard-IA ofrece redundancia entre AZs. Recuperación inmediata no significa gratuita."
  ],
  [
    "Amazon S3 Glacier Instant Retrieval",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: arquivar objetos raramente consultados mantendo recuperação imediata.\nPropósito: “Como arquivo dados raramente acessados que precisam abrir imediatamente?”\nExemplo: Manter imagens médicas históricas que exigem consulta sem restauração prévia.\nPara lembrar: Acesso imediato distingue Instant Retrieval das classes com restauração. Avalie custos de recuperação e permanência mínima; o nome Glacier não implica sempre esperar horas.",
    "What it is: archives rarely accessed objects while retaining immediate retrieval.\nPurpose: “How do I archive rarely accessed data requiring immediate retrieval?”\nExample: Keep historical medical images accessible without a restore step.\nRemember: Immediate access distinguishes Instant Retrieval from restore-based classes. Consider retrieval costs and minimum duration; Glacier does not always mean waiting hours.",
    "Qué es: archiva objetos raramente consultados con recuperación inmediata.\nPropósito: “¿Cómo archivo datos poco usados que deben abrir inmediatamente?”\nEjemplo: Guardar imágenes médicas históricas accesibles sin restauración previa.\nRecuerda: El acceso inmediato distingue Instant Retrieval de clases con restauración. Considera costo de recuperación y duración mínima; Glacier no siempre implica esperar horas."
  ],
  [
    "Amazon S3 Glacier Flexible Retrieval",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: arquivamento com recuperação mediante restauração.\nPropósito: “Como arquivo dados que podem esperar pela recuperação?”\nExemplo: Guardar backups antigos cuja recuperação pode aguardar uma restauração.\nPara lembrar: Exige restauração antes do acesso; o tempo depende da modalidade escolhida. Instant Retrieval atende acesso imediato; Deep Archive prioriza arquivo de prazo maior.",
    "What it is: archive storage requiring restoration for retrieval.\nPurpose: “How do I archive data that can wait for retrieval?”\nExample: Store older backups whose recovery can wait for a restore.\nRemember: Requires restore before access; timing depends on the selected retrieval option. Instant Retrieval supports immediate access; Deep Archive favors longer-term archival.",
    "Qué es: almacenamiento de archivo con restauración para recuperar datos.\nPropósito: “¿Cómo archivo datos que pueden esperar su recuperación?”\nEjemplo: Guardar backups antiguos cuya recuperación puede esperar una restauración.\nRecuerda: Exige restauración antes del acceso; el tiempo depende de la modalidad elegida. Instant Retrieval da acceso inmediato; Deep Archive prioriza archivo prolongado."
  ],
  [
    "Amazon S3 Glacier Deep Archive",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    "O que é: arquivamento de longo prazo com baixo custo de armazenamento.\nPropósito: “Como guardo arquivos por longo prazo quando a recuperação não é urgente?”\nExemplo: Reter documentos históricos que podem aguardar horas antes de serem consultados.\nPara lembrar: O menor custo de guardar não significa menor custo de recuperar. Planeje restauração e retenção; não escolha para arquivos que precisam ficar disponíveis imediatamente.",
    "What it is: long-term archival with low storage cost.\nPurpose: “How do I retain long-term archives when retrieval is not urgent?”\nExample: Retain historical documents that can wait hours before access.\nRemember: Lower storage cost does not mean lower retrieval cost. Plan restore and retention; do not choose it for immediately available files.",
    "Qué es: archivo de largo plazo con bajo costo de almacenamiento.\nPropósito: “¿Cómo guardo archivos a largo plazo sin recuperación urgente?”\nEjemplo: Conservar documentos históricos que pueden esperar horas antes de consultarlos.\nRecuerda: Menor costo de guardar no significa menor costo de recuperar. Planifica restauración y retención; no lo elijas para acceso inmediato."
  ],
  [
    "Amazon EC2 — General purpose (família M)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 que equilibra processamento, memória e rede.\nPropósito: “Como escolho uma máquina quando a aplicação precisa de equilíbrio?”\nExemplo: Hospedar uma aplicação web sem gargalo dominante de CPU ou memória.\nPara lembrar: Família M é exemplo de equilíbrio. Se um recurso domina o gargalo, avalie uma família especializada; não decore gerações para reconhecer o propósito.",
    "What it is: An EC2 instance category balancing processing, memory, and networking.\nPurpose: “How do I choose balanced compute?”\nExample: Host a web application without a dominant CPU or memory bottleneck.\nRemember: M is an example of balanced compute. If one resource dominates the bottleneck, consider a specialized family; recognize purpose rather than generations.",
    "Qué es: Categoría de instancias EC2 que equilibra procesamiento, memoria y red.\nPropósito: “¿Cómo elijo cómputo equilibrado?”\nEjemplo: Alojar una aplicación web sin un límite dominante de CPU o memoria.\nRecuerda: M ejemplifica equilibrio. Si un recurso domina el límite, compara una familia especializada; reconoce el propósito, no memorices generaciones."
  ],
  [
    "Amazon EC2 — Compute optimized (família C)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 que prioriza capacidade de CPU.\nPropósito: “Como escolho uma máquina quando falta capacidade de processamento?”\nExemplo: Executar cálculos em lote que ocupam intensamente a CPU.\nPara lembrar: Família C prioriza CPU; aumentar memória não resolve uma aplicação limitada por processamento. Escolha pelo perfil da carga e valide com métricas.",
    "What it is: An EC2 instance category prioritizing CPU capacity.\nPurpose: “How do I choose compute for a CPU bottleneck?”\nExample: Run batch calculations that heavily use the CPU.\nRemember: C prioritizes CPU; more memory does not solve a compute bottleneck. Choose by workload profile and validate with metrics.",
    "Qué es: Categoría de instancias EC2 que prioriza capacidad CPU.\nPropósito: “¿Cómo elijo cómputo cuando falta procesamiento?”\nEjemplo: Ejecutar cálculos por lotes que usan intensamente la CPU.\nRecuerda: C prioriza CPU; más memoria no resuelve un límite de procesamiento. Elige según carga y valida con métricas."
  ],
  [
    "Amazon EC2 — Memory optimized (famílias R e X)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 com foco em grande capacidade de memória RAM.\nPropósito: “Como escolho uma máquina quando os dados precisam caber na memória?”\nExemplo: Executar análises que mantêm um grande conjunto de dados em RAM.\nPara lembrar: R e X são exemplos de foco em memória. Compare com Compute optimized para CPU e Storage optimized para I/O local.",
    "What it is: An EC2 instance category focused on large RAM capacity.\nPurpose: “How do I choose compute when data must fit in memory?”\nExample: Run analytics keeping a large dataset in RAM.\nRemember: R and X are examples of memory-focused families. Compare Compute optimized for CPU and Storage optimized for local I/O.",
    "Qué es: Categoría de instancias EC2 centrada en gran capacidad de memoria RAM.\nPropósito: “¿Cómo elijo cómputo cuando los datos deben caber en memoria?”\nEjemplo: Ejecutar análisis que mantienen muchos datos en RAM.\nRecuerda: R y X ejemplifican foco en memoria. Compara Compute optimized para CPU y Storage optimized para I/O local."
  ],
  [
    "Amazon EC2 — Storage optimized (famílias I e D)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 otimizada para capacidade e desempenho de armazenamento local.\nPropósito: “Como escolho uma máquina para acesso intenso a dados locais?”\nExemplo: Executar processamento que exige alta taxa de operações de disco local.\nPara lembrar: I e D são exemplos de foco em armazenamento local. Dados em Instance Store podem se perder com o ciclo de vida ou falha da máquina: planeje persistência e replicação.",
    "What it is: An EC2 instance category optimized for local-storage capacity and performance.\nPurpose: “How do I choose compute for intensive local data access?”\nExample: Run processing requiring high local-disk operation rates.\nRemember: I and D are local-storage-focused examples. Instance Store data can be lost through instance lifecycle events or failures: plan persistence and replication.",
    "Qué es: Categoría de instancias EC2 optimizada para capacidad y rendimiento de almacenamiento local.\nPropósito: “¿Cómo elijo cómputo para acceso intensivo a datos locales?”\nEjemplo: Ejecutar procesamiento que exige muchas operaciones de disco local.\nRecuerda: I y D ejemplifican foco en almacenamiento local. Datos Instance Store pueden perderse por ciclo de vida o fallo de la máquina: planifica persistencia y replicación."
  ],
  [
    "Amazon EC2 — Accelerated computing (famílias P e G)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 que oferece aceleradores, como GPUs, para tarefas especializadas.\nPropósito: “Como executo tarefas que se beneficiam de GPU ou outros aceleradores?”\nExemplo: Treinar um modelo de machine learning adequado à aceleração por GPU.\nPara lembrar: P e G exemplificam famílias aceleradas. Nem toda aplicação se beneficia de GPU; ela precisa usar o acelerador. Memória, CPU e aceleração são necessidades diferentes.",
    "What it is: An EC2 instance category offering accelerators such as GPUs for specialized workloads.\nPurpose: “How do I run workloads benefiting from GPUs or other accelerators?”\nExample: Train a machine-learning model suited to GPU acceleration.\nRemember: P and G exemplify accelerated families. Not every application benefits from GPUs; software must use the accelerator. Memory, CPU, and acceleration are different needs.",
    "Qué es: Categoría de instancias EC2 con aceleradores como GPU para tareas especializadas.\nPropósito: “¿Cómo ejecuto tareas que aprovechan GPU u otros aceleradores?”\nEjemplo: Entrenar un modelo de machine learning adecuado para GPU.\nRecuerda: P y G ejemplifican familias aceleradas. No toda aplicación aprovecha GPU; debe usar el acelerador. Memoria, CPU y aceleración son necesidades diferentes."
  ],
  [
    "Amazon EC2 — Burstable (família T)",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 com capacidade básica de CPU e possibilidade de picos pelo modelo de créditos.\nPropósito: “Como atendo uma carga pequena com picos ocasionais de CPU?”\nExemplo: Hospedar uma aplicação interna normalmente ociosa com breves períodos ativos.\nPara lembrar: Família T usa um modelo de créditos de CPU. Picos ocasionais diferem de CPU alta sustentada; avalie modo de créditos, desempenho e custo para o padrão real.",
    "What it is: An EC2 instance category with baseline CPU capacity and bursts through a credit model.\nPurpose: “How do I serve a small workload with occasional CPU bursts?”\nExample: Host a mostly idle internal application with brief active periods.\nRemember: T uses a CPU-credit model. Occasional bursts differ from sustained high CPU; evaluate credit mode, performance, and cost for actual usage.",
    "Qué es: Categoría de instancias EC2 con CPU base y picos mediante créditos.\nPropósito: “¿Cómo atiendo una carga pequeña con picos ocasionales de CPU?”\nEjemplo: Alojar una aplicación interna poco activa con breves períodos intensos.\nRecuerda: T usa un modelo de créditos CPU. Picos ocasionales difieren de CPU alta sostenida; evalúa modo de créditos, rendimiento y costo según uso real."
  ],
  [
    "Amazon EC2 — HPC optimized",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html",
    "O que é: Categoria de instâncias EC2 voltada a computação científica e técnica de alto desempenho.\nPropósito: “Como escolho computação para cálculos científicos paralelos?”\nExemplo: Executar uma simulação de engenharia com processos que se comunicam intensamente.\nPara lembrar: HPC prioriza computação científica paralela; não é sinônimo de GPU. Avalie CPU, comunicação entre processos e armazenamento conforme o tipo de simulação.",
    "What it is: An EC2 instance category for high-performance scientific and technical computing.\nPurpose: “How do I choose compute for parallel scientific calculations?”\nExample: Run an engineering simulation with tightly communicating processes.\nRemember: HPC focuses on parallel scientific computing; it is not synonymous with GPUs. Evaluate CPU, interprocess communication, and storage for the simulation.",
    "Qué es: Categoría de instancias EC2 para cómputo científico y técnico de alto rendimiento.\nPropósito: “¿Cómo elijo cómputo para cálculos científicos paralelos?”\nEjemplo: Ejecutar una simulación de ingeniería con procesos que se comunican intensamente.\nRecuerda: HPC prioriza cómputo científico paralelo; no significa GPU. Evalúa CPU, comunicación entre procesos y almacenamiento según la simulación."
  ],
  [
    "Amazon FSx for Windows File Server",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: arquivos compartilhados via SMB, integrados ao Active Directory.\nPropósito: “Como compartilho arquivos com aplicações Windows e Active Directory?”\nExemplo: Migrar um compartilhamento SMB corporativo mantendo permissões Windows.\nPara lembrar: Associe Windows a SMB e Active Directory. EFS usa NFS; Lustre prioriza computação paralela. Protocolo e permissões da aplicação orientam a escolha.",
    "What it is: SMB file shares integrated with Active Directory.\nPurpose: “How do I share files with Windows applications and Active Directory?”\nExample: Migrate a corporate SMB share while retaining Windows permissions.\nRemember: Associate Windows with SMB and Active Directory. EFS uses NFS; Lustre focuses on parallel computing. Application protocols and permissions guide selection.",
    "Qué es: archivos compartidos por SMB integrados con Active Directory.\nPropósito: “¿Cómo comparto archivos con aplicaciones Windows y Active Directory?”\nEjemplo: Migrar un recurso SMB corporativo conservando permisos Windows.\nRecuerda: Asocia Windows con SMB y Active Directory. EFS usa NFS; Lustre prioriza cómputo paralelo. Protocolos y permisos orientan la elección."
  ],
  [
    "Amazon FSx for Lustre",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: sistema de arquivos paralelo de alto desempenho, com integração ao S3.\nPropósito: “Como vários processos acessam arquivos rapidamente em computação intensiva?”\nExemplo: Processar um dataset do S3 em um cluster de simulação ou machine learning.\nPara lembrar: Associe Lustre a arquivos paralelos e alto throughput, com integração S3. S3 continua sendo armazenamento de objetos; Lustre oferece a interface de arquivos para o processamento.",
    "What it is: high-performance parallel file system integrated with S3.\nPurpose: “How do many processes access files quickly in intensive computing?”\nExample: Process an S3 dataset in a simulation or machine-learning cluster.\nRemember: Associate Lustre with parallel files and high throughput, with S3 integration. S3 remains object storage; Lustre provides the processing filesystem interface.",
    "Qué es: sistema de archivos paralelo de alto rendimiento integrado con S3.\nPropósito: “¿Cómo acceden muchos procesos rápidamente a archivos en cómputo intensivo?”\nEjemplo: Procesar un dataset S3 en un cluster de simulación o machine learning.\nRecuerda: Asocia Lustre con archivos paralelos y alto throughput, integrado con S3. S3 sigue guardando objetos; Lustre ofrece la interfaz de archivos para procesarlos."
  ],
  [
    "Amazon FSx for NetApp ONTAP",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: armazenamento gerenciado com os recursos e protocolos do NetApp ONTAP.\nPropósito: “Como preservo recursos de armazenamento NetApp em uma migração?”\nExemplo: Mover dados de um ambiente ONTAP mantendo protocolos e recursos compatíveis.\nPara lembrar: Reconheça recursos NetApp e protocolos como NFS, SMB e iSCSI. Não é apenas um compartilhamento Windows; compare os requisitos de migração e compatibilidade.",
    "What it is: managed storage with NetApp ONTAP features and protocols.\nPurpose: “How do I preserve NetApp storage features during migration?”\nExample: Move ONTAP data while retaining supported protocols and features.\nRemember: Recognize NetApp features and protocols such as NFS, SMB, and iSCSI. It is not just a Windows share; compare migration and compatibility requirements.",
    "Qué es: almacenamiento administrado con recursos y protocolos NetApp ONTAP.\nPropósito: “¿Cómo conservo funciones de almacenamiento NetApp al migrar?”\nEjemplo: Mover datos ONTAP conservando protocolos y funciones compatibles.\nRecuerda: Reconoce funciones NetApp y protocolos NFS, SMB e iSCSI. No es solo un recurso Windows; compara requisitos de migración y compatibilidad."
  ],
  [
    "Amazon FSx for OpenZFS",
    "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html",
    "O que é: arquivos compartilhados via NFS com tecnologia OpenZFS.\nPropósito: “Como uso compartilhamentos NFS com recursos do OpenZFS?”\nExemplo: Migrar uma aplicação Linux que depende de um sistema de arquivos ZFS.\nPara lembrar: Associe OpenZFS a arquivos NFS e recursos ZFS, como snapshots e clones. Windows File Server atende SMB; Lustre prioriza processamento paralelo.",
    "What it is: NFS file shares using OpenZFS technology.\nPurpose: “How do I use NFS shares with OpenZFS features?”\nExample: Migrate a Linux application relying on a ZFS filesystem.\nRemember: Associate OpenZFS with NFS files and ZFS features such as snapshots and clones. Windows File Server serves SMB; Lustre prioritizes parallel processing.",
    "Qué es: archivos compartidos por NFS con tecnología OpenZFS.\nPropósito: “¿Cómo uso recursos compartidos NFS con funciones OpenZFS?”\nEjemplo: Migrar una aplicación Linux que depende de un sistema de archivos ZFS.\nRecuerda: Asocia OpenZFS con archivos NFS y funciones ZFS como snapshots y clones. Windows File Server ofrece SMB; Lustre prioriza procesamiento paralelo."
  ],
  [
    "Application Load Balancer (ALB)",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
    "O que é: Balanceador de carga que entende requisições HTTP/HTTPS e as distribui conforme regras da aplicação.\nPropósito: “Como envio requisições web para o backend correto?”\nExemplo: Encaminhar /api para um grupo de destinos e /imagens para outro.\nPara lembrar: Camada de aplicação: entende HTTP, host e caminho. Para TCP/UDP ou requisitos de IP estático, compare NLB. O ALB distribui acessos; não aumenta sozinho a quantidade de servidores.",
    "What it is: A load balancer that understands HTTP/HTTPS requests and distributes them using application rules.\nPurpose: “How do I send web requests to the right backend?”\nExample: Route /api to one target group and /images to another.\nRemember: Application layer: understands HTTP, hosts, and paths. For TCP/UDP or static IP requirements, compare NLB. ALB distributes requests; it does not create servers.",
    "Qué es: Balanceador que entiende solicitudes HTTP/HTTPS y las distribuye según reglas de aplicación.\nPropósito: “¿Cómo envío solicitudes web al backend correcto?”\nEjemplo: Enrutar /api a un grupo de destinos e /imagenes a otro.\nRecuerda: Capa de aplicación: entiende HTTP, host y ruta. Para TCP/UDP o IP estática, compara NLB. ALB distribuye accesos; no crea servidores."
  ],
  [
    "Network Load Balancer (NLB)",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
    "O que é: Balanceador de carga para conexões de rede, como TCP e UDP, com IPs estáticos por AZ.\nPropósito: “Como distribuo conexões de rede com requisitos como IP estático?”\nExemplo: Distribuir conexões TCP entre servidores de uma aplicação.\nPara lembrar: Camada de transporte: trabalha com conexões, não com regras por URL. ALB decide por host/caminho; NLB atende necessidades de rede e IP estático por AZ.",
    "What it is: A load balancer for network connections such as TCP and UDP, with static IPs per AZ.\nPurpose: “How do I distribute network connections with requirements such as static IPs?”\nExample: Distribute TCP connections across application servers.\nRemember: Transport layer: handles connections, not URL rules. ALB routes by host/path; NLB addresses networking and static-IP-per-AZ needs.",
    "Qué es: Balanceador para conexiones de red como TCP y UDP, con IPs estáticas por AZ.\nPropósito: “¿Cómo distribuyo conexiones con requisitos como IP estática?”\nEjemplo: Distribuir conexiones TCP entre servidores de una aplicación.\nRecuerda: Capa de transporte: maneja conexiones, no reglas URL. ALB decide por host/ruta; NLB atiende requisitos de red e IP estática por AZ."
  ],
  [
    "Gateway Load Balancer (GWLB)",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
    "O que é: Balanceador de carga para encaminhar tráfego a appliances virtuais de inspeção de rede.\nPropósito: “Como distribuo tráfego entre equipamentos virtuais de inspeção?”\nExemplo: Escalar um conjunto de firewalls virtuais no caminho do tráfego.\nPara lembrar: GWLB distribui tráfego para inspeção; quem aplica a função de firewall são os appliances. ALB/NLB distribuem tráfego para backends de aplicações.",
    "What it is: A load balancer forwarding traffic to virtual network-inspection appliances.\nPurpose: “How do I distribute traffic across virtual inspection appliances?”\nExample: Scale a fleet of virtual firewalls in the traffic path.\nRemember: GWLB distributes traffic for inspection; appliances perform the firewall function. ALB/NLB distribute traffic to application backends.",
    "Qué es: Balanceador que envía tráfico a appliances virtuales de inspección de red.\nPropósito: “¿Cómo distribuyo tráfico entre appliances virtuales de inspección?”\nEjemplo: Escalar un grupo de firewalls virtuales en la ruta del tráfico.\nRecuerda: GWLB distribuye tráfico para inspección; los appliances ejecutan el firewall. ALB/NLB distribuyen tráfico hacia backends de aplicaciones."
  ],
  [
    "Amazon EBS — General Purpose SSD (gp2/gp3)",
    "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html",
    "O que é: armazenamento de bloco SSD para uso geral.\nPropósito: “Qual disco escolho para uso geral da instância?”\nExemplo: Manter o volume de inicialização e arquivos de uma aplicação comum.\nPara lembrar: SSD de uso geral é o ponto de partida para muitas cargas. IOPS mede operações por segundo; throughput mede volume transferido por segundo. Compare ambos com o perfil da aplicação.",
    "What it is: general-purpose SSD block storage.\nPurpose: “Which disk fits general instance usage?”\nExample: Store a boot volume and ordinary application files.\nRemember: General-purpose SSD is a starting point for many workloads. IOPS measures operations per second; throughput measures data transferred per second. Match both to the workload.",
    "Qué es: almacenamiento de bloques SSD de uso general.\nPropósito: “¿Qué disco elijo para uso general de una instancia?”\nEjemplo: Guardar el volumen de arranque y archivos de una aplicación común.\nRecuerda: SSD general es punto de partida para muchas cargas. IOPS mide operaciones por segundo; throughput, datos transferidos por segundo. Compara ambos con la aplicación."
  ],
  [
    "Amazon EBS — Provisioned IOPS SSD (io1/io2)",
    "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html",
    "O que é: armazenamento de bloco com alto desempenho de I/O consistente.\nPropósito: “Qual disco atende muitas operações de entrada e saída com desempenho planejado?”\nExemplo: Hospedar arquivos de um banco transacional sensível à latência de disco.\nPara lembrar: Associe Provisioned IOPS a muitas operações pequenas e desempenho planejado. Para uso comum, compare gp3; para grandes transferências sequenciais, compare HDD.",
    "What it is: block storage with consistently high I/O performance.\nPurpose: “Which disk supports many I/O operations with planned performance?”\nExample: Host transactional database files sensitive to disk latency.\nRemember: Associate Provisioned IOPS with many small operations and planned performance. Compare gp3 for ordinary use and HDD for large sequential transfers.",
    "Qué es: almacenamiento de bloques con alto rendimiento de I/O consistente.\nPropósito: “¿Qué disco soporta muchas operaciones de entrada y salida con rendimiento planificado?”\nEjemplo: Alojar archivos de una base transaccional sensible a latencia de disco.\nRecuerda: Asocia Provisioned IOPS con muchas operaciones pequeñas y rendimiento planificado. Compara gp3 para uso común y HDD para transferencias secuenciales grandes."
  ],
  [
    "Amazon EBS — Throughput Optimized HDD (st1)",
    "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html",
    "O que é: disco HDD voltado a transferência sequencial de grandes volumes.\nPropósito: “Qual disco atende leitura sequencial de grandes volumes?”\nExemplo: Processar grandes arquivos de logs com foco em throughput, não em boot.\nPara lembrar: HDD prioriza throughput sequencial, não pequenas operações aleatórias. Não serve como volume de boot; para inicialização use uma opção SSD compatível.",
    "What it is: HDD storage optimized for large sequential transfers.\nPurpose: “Which disk fits large sequential reads?”\nExample: Process large log files with a throughput focus, not as a boot disk.\nRemember: HDD prioritizes sequential throughput, not small random operations. It cannot be a boot volume; use a supported SSD option for boot.",
    "Qué es: disco HDD para grandes transferencias secuenciales.\nPropósito: “¿Qué disco sirve para lectura secuencial de grandes volúmenes?”\nEjemplo: Procesar archivos grandes de logs priorizando throughput, no arranque.\nRecuerda: HDD prioriza throughput secuencial, no operaciones aleatorias pequeñas. No es volumen de arranque; usa una opción SSD compatible."
  ],
  [
    "Amazon EBS — Cold HDD (sc1)",
    "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html",
    "O que é: disco HDD de baixo custo para dados pouco acessados.\nPropósito: “Qual disco atende dados frios acessados sequencialmente?”\nExemplo: Guardar grandes conjuntos de dados locais pouco consultados e recriáveis.\nPara lembrar: Escolha pelo acesso pouco frequente e sequencial. Não é volume de boot nem substitui backup. st1 prioriza mais throughput; SSD atende operações aleatórias frequentes.",
    "What it is: low-cost HDD storage for infrequently accessed data.\nPurpose: “Which disk fits cold data accessed sequentially?”\nExample: Store large, infrequently read and reproducible local datasets.\nRemember: Choose for infrequent sequential access. It is not a boot volume or a backup replacement. st1 prioritizes higher throughput; SSD serves frequent random operations.",
    "Qué es: disco HDD de bajo costo para datos poco usados.\nPropósito: “¿Qué disco sirve para datos fríos de acceso secuencial?”\nEjemplo: Guardar grandes conjuntos locales poco consultados y recreables.\nRecuerda: Elige por acceso poco frecuente y secuencial. No es volumen de arranque ni sustituye backup. st1 prioriza más throughput; SSD atiende operaciones aleatorias frecuentes."
  ],
  [
    "Amazon Aurora MySQL-Compatible",
    "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html",
    "O que é: banco relacional gerenciado compatível com MySQL na arquitetura Aurora.\nPropósito: “Como uso a arquitetura Aurora com uma aplicação MySQL compatível?”\nExemplo: Migrar um banco MySQL após testar consultas, extensões e comportamento.\nPara lembrar: Compatível não significa idêntico em todas as extensões e versões. Writer e readers continuam com papéis distintos; Aurora PostgreSQL atende a outra família de compatibilidade.",
    "What it is: managed MySQL-compatible relational database using Aurora architecture.\nPurpose: “How do I use Aurora with a compatible MySQL application?”\nExample: Migrate MySQL after testing queries, extensions, and behavior.\nRemember: Compatible does not mean identical across extensions and versions. Writer and readers retain distinct roles; Aurora PostgreSQL serves a different compatibility family.",
    "Qué es: base relacional administrada compatible con MySQL en arquitectura Aurora.\nPropósito: “¿Cómo uso Aurora con una aplicación MySQL compatible?”\nEjemplo: Migrar MySQL tras probar consultas, extensiones y comportamiento.\nRecuerda: Compatible no significa idéntico en todas las extensiones y versiones. Writer y readers tienen papeles distintos; Aurora PostgreSQL ofrece otra compatibilidad."
  ],
  [
    "Amazon Aurora PostgreSQL-Compatible",
    "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html",
    "O que é: banco relacional gerenciado compatível com PostgreSQL na arquitetura Aurora.\nPropósito: “Como uso a arquitetura Aurora com uma aplicação PostgreSQL compatível?”\nExemplo: Migrar uma aplicação PostgreSQL após validar suas extensões.\nPara lembrar: Valide extensões e recursos usados antes de migrar. É a engine compatível com PostgreSQL; Serverless ou provisionado é outra decisão, sobre capacidade de processamento.",
    "What it is: managed PostgreSQL-compatible relational database using Aurora architecture.\nPurpose: “How do I use Aurora with a compatible PostgreSQL application?”\nExample: Migrate PostgreSQL after validating its extensions.\nRemember: Validate extensions and features before migration. This is the PostgreSQL-compatible engine; Serverless versus provisioned is a separate compute-capacity decision.",
    "Qué es: base relacional administrada compatible con PostgreSQL en arquitectura Aurora.\nPropósito: “¿Cómo uso Aurora con una aplicación PostgreSQL compatible?”\nEjemplo: Migrar PostgreSQL tras validar sus extensiones.\nRecuerda: Valida extensiones y funciones antes de migrar. Esta es la engine compatible con PostgreSQL; Serverless o provisionado es otra decisión sobre capacidad."
  ],
  [
    "Amazon ElastiCache — Valkey / Redis OSS",
    "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html",
    "O que é: armazenamento em memória para cache e estruturas de dados.\nPropósito: “Como uso estruturas em memória para acesso muito rápido?”\nExemplo: Manter um ranking de jogo com atualizações frequentes.\nPara lembrar: Estruturas como listas, conjuntos e rankings diferenciam essa opção de cache simples. Recursos como replicação dependem da configuração. Não confunda cache com a única fonte durável de dados.",
    "What it is: in-memory storage for caching and data structures.\nPurpose: “How do I use in-memory structures for very fast access?”\nExample: Maintain a frequently updated game leaderboard.\nRemember: Structures such as lists, sets, and rankings distinguish this from basic caching. Replication depends on configuration. Do not confuse caching with the sole durable source of truth.",
    "Qué es: almacenamiento en memoria para caché y estructuras de datos.\nPropósito: “¿Cómo uso estructuras en memoria para acceso muy rápido?”\nEjemplo: Mantener un ranking de juego actualizado frecuentemente.\nRecuerda: Listas, conjuntos y rankings lo distinguen de caché básica. La replicación depende de configuración. No confundas caché con la única fuente duradera de datos."
  ],
  [
    "Amazon ElastiCache — Memcached",
    "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html",
    "O que é: cache simples de chave e valor em memória.\nPropósito: “Como armazeno resultados temporários em um cache simples distribuído?”\nExemplo: Guardar resultados de consultas repetidas que podem ser recalculados.\nPara lembrar: Foco em chave-valor temporário e distribuído. Dados devem poder ser refeitos; não trate como banco persistente. Para estruturas mais ricas e replicação, compare Valkey/Redis OSS.",
    "What it is: simple in-memory key-value caching.\nPurpose: “How do I store temporary results in a simple distributed cache?”\nExample: Cache repeated-query results that can be recomputed.\nRemember: Focuses on temporary distributed key-value caching. Data must be rebuildable; do not treat it as a persistent database. Compare Valkey/Redis OSS for richer structures and replication.",
    "Qué es: caché simple de clave y valor en memoria.\nPropósito: “¿Cómo guardo resultados temporales en una caché simple distribuida?”\nEjemplo: Guardar resultados de consultas repetidas que se pueden recalcular.\nRecuerda: Se centra en clave-valor temporal y distribuido. Los datos deben poder reconstruirse; no lo trates como base persistente. Compara Valkey/Redis OSS para estructuras y replicación."
  ],
  [
    "Amazon Kinesis Data Streams",
    "https://docs.aws.amazon.com/streams/latest/dev/introduction.html",
    "O que é: Serviço gerenciado que recebe, retém e disponibiliza um fluxo contínuo de eventos.\nPropósito: “Como disponibilizo um fluxo de eventos para consumidores independentes?”\nExemplo: Um consumidor calcula métricas e outro detecta anomalias no mesmo fluxo.\nPara lembrar: Consumidores leem e podem reprocessar eventos durante a retenção. A ordem é por shard, não global. SQS distribui trabalho; Firehose entrega dados a destinos com menos código de entrega.",
    "What it is: A managed service ingesting, retaining, and exposing a continuous event stream.\nPurpose: “How do I expose an event stream to independent consumers?”\nExample: One consumer computes metrics while another detects anomalies on the same stream.\nRemember: Consumers read and can replay retained events. Ordering is per shard, not global. SQS distributes work; Firehose delivers to destinations with less delivery code.",
    "Qué es: Servicio administrado que recibe, retiene y expone un flujo continuo de eventos.\nPropósito: “¿Cómo expongo un flujo de eventos a consumidores independientes?”\nEjemplo: Un consumidor calcula métricas y otro detecta anomalías en el mismo flujo.\nRecuerda: Consumidores leen y pueden reprocesar eventos retenidos. El orden es por shard, no global. SQS reparte trabajo; Firehose entrega a destinos con menos código."
  ],
  [
    "Amazon Data Firehose",
    "https://docs.aws.amazon.com/streams/latest/dev/introduction.html",
    "O que é: Serviço de entrega gerenciada de dados de streaming a destinos como S3.\nPropósito: “Como entrego streaming a um destino sem criar meu próprio consumidor de entrega?”\nExemplo: Enviar logs continuamente para S3 usando entrega gerenciada.\nPara lembrar: É entrega gerenciada, com buffering; não prometa processamento instantâneo de cada evento. Data Streams serve consumidores que leem e reprocessam um fluxo; Firehose simplifica a entrega ao destino.",
    "What it is: A managed streaming-data delivery service for destinations such as S3.\nPurpose: “How do I deliver streaming data without writing a delivery consumer?”\nExample: Continuously deliver logs to S3 through managed delivery.\nRemember: Provides managed, buffered delivery; do not promise instant per-event processing. Data Streams serves readers and replay; Firehose simplifies destination delivery.",
    "Qué es: Servicio de entrega administrada de streaming a destinos como S3.\nPropósito: “¿Cómo entrego streaming sin crear un consumidor de entrega propio?”\nEjemplo: Enviar logs continuamente a S3 mediante entrega administrada.\nRecuerda: Ofrece entrega administrada con buffering; no prometas proceso instantáneo por evento. Data Streams permite lectura y reproceso; Firehose simplifica entrega al destino."
  ]
];
  const summaries=new Map(rows.map(([name,source,pt,en,es])=>[name,{source,pt,en,es}]));
  const parents={'Amazon S3 Standard-IA':'Amazon S3','Amazon S3 Glacier storage classes':'Amazon S3','Amazon Aurora Serverless':'Amazon Aurora'};
  window.applyServiceRecallSummaries=cards=>cards.map(card=>{
    if(card.optional)return card;
    const summary=summaries.get(card.q),localized={...card.localized};
    if(summary)for(const language of ['pt','en','es'])localized[language]={...localized[language],a:summary[language]};
    return {...card,service:card.service||parents[card.q]||card.q,localized,source:summary?.source||card.source,summaryReviewed:Boolean(summary)};
  });
  window.SERVICE_RECALL_SUMMARY_NAMES=[...summaries.keys()];
})();
