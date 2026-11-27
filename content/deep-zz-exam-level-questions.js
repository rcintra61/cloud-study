(() => {
  const modules = window.COURSE_DATA.modules;

  const add = (moduleId, item) => {
    const module = modules.find((entry) => entry.id === moduleId);
    if (!module) throw new Error(`Módulo ${moduleId} não encontrado para o banco calibrado.`);
    const options = item.choices.map((choice) => choice[0]);
    const rationales = item.choices.map((choice, index) => `${index === item.answer ? "Correta" : "Incorreta"}. ${choice[1]}`);
    module.quiz.push({
      q: item.stem,
      options,
      answer: item.answer,
      explanation: rationales[item.answer],
      rationales,
      coverage: item.coverage,
      difficulty: "Nível banco SAA-C03",
      examLevel: true,
      providedBank: Boolean(item.providedBank),
      sourceQuestion: item.sourceQuestion || "",
      source: item.providedBank
        ? "Cenário do banco fornecido pelo aluno, reescrito e atualizado"
        : "Questão autoral calibrada pelo formato do banco fornecido",
      freshnessNote: item.freshnessNote || ""
    });
  };

  const questions = {
    "01": {
      coverage: "Leitura de requisitos e qualificadores",
      stem: "Uma empresa precisa substituir uma aplicação monolítica, mas o enunciado informa apenas que a solução deve tolerar a falha de uma Availability Zone, reduzir tarefas operacionais e manter sessões de usuário. Antes de escolher serviços, qual abordagem de prova produz a decisão mais defensável?",
      answer: 1,
      choices: [
        ["Selecionar os serviços com mais recursos e depois justificar cada componente.", "A quantidade de recursos não prova aderência e costuma introduzir custo e operação não solicitados."],
        ["Converter cada frase em requisito verificável, identificar os qualificadores e eliminar opções que violem qualquer requisito obrigatório.", "Esse método separa requisitos de contexto e faz o qualificador desempatar apenas entre soluções tecnicamente válidas."],
        ["Escolher sempre a alternativa serverless porque ela reduz operação.", "Serverless pode reduzir operação, mas não é uma regra absoluta nem substitui a validação de estado, latência e compatibilidade."],
        ["Ignorar os detalhes atuais e escolher a arquitetura com maior disponibilidade teórica.", "Disponibilidade sem considerar estado, custo e restrições pode resolver outro problema e não o cenário apresentado."]
      ]
    },
    "02": {
      coverage: "Regiões, AZs e escopo de falha",
      stem: "Uma aplicação atende clientes exclusivamente no Brasil e exige continuidade quando um datacenter inteiro falhar, latência baixa e nenhuma complexidade de replicação entre regiões. Qual implantação atende ao requisito com o menor esforço operacional?",
      answer: 2,
      choices: [
        ["Uma instância grande em uma única AZ com snapshots frequentes.", "Snapshots ajudam recuperação, mas não mantêm o serviço disponível durante a falha da AZ."],
        ["Instâncias em duas regiões ativas com banco gravável nas duas regiões.", "Duas regiões elevam complexidade de dados e operação sem que o cenário exija falha regional."],
        ["Camada de aplicação distribuída em pelo menos duas AZs da mesma região, atrás de balanceador, com dados Multi-AZ.", "AZs são domínios de falha distintos dentro da região e satisfazem a continuidade pedida sem replicação inter-regional."],
        ["Duas sub-redes na mesma AZ e um segundo balanceador nessa AZ.", "Sub-redes não transformam uma única AZ em múltiplos domínios de falha física."]
      ]
    },
    "03": {
      coverage: "Well-Architected e trade-offs",
      stem: "Uma equipe quer elevar a disponibilidade de uma API de 99,9% para 99,99%, mas não possui SLO, orçamento de erro nem dados de demanda. O arquiteto precisa aplicar o Well-Architected Framework sem superdimensionar. Qual é a melhor primeira ação?",
      answer: 0,
      choices: [
        ["Definir requisitos mensuráveis, modos de falha e impacto de negócio antes de selecionar o nível de redundância.", "O framework orienta decisões baseadas em requisitos e trade-offs; sem metas mensuráveis não há como justificar custo e complexidade."],
        ["Duplicar todos os componentes em outra região imediatamente.", "Multi-Region pode ser adequado, mas é prematuro sem RTO, RPO e risco regional definidos."],
        ["Comprar Savings Plans para toda a capacidade prevista.", "Compromisso de preço não define arquitetura nem resolve a ausência de objetivos de confiabilidade."],
        ["Ativar somente AWS Trusted Advisor e seguir todas as recomendações automaticamente.", "Recomendações auxiliam, mas não substituem requisitos de negócio nem análise de trade-offs."]
      ]
    },
    "04": {
      coverage: "Avaliação de políticas IAM",
      stem: "Um desenvolvedor recebe Allow para s3:GetObject por uma policy de identidade. O bucket também permite a ação, porém uma SCP da organização nega s3:* fora de eu-west-1. A requisição é feita em us-east-1. Qual será o resultado e por quê?",
      answer: 3,
      choices: [
        ["Permitida, porque duas políticas concedem a mesma ação.", "Allows não superam uma negação explícita aplicável em outra camada de autorização."],
        ["Permitida, porque SCPs afetam apenas o usuário root.", "SCPs definem o limite de permissões das contas-membro e não se restringem ao root."],
        ["Negada apenas se o bucket estiver em uma conta diferente.", "A negação da SCP depende da condição regional descrita, não da propriedade do bucket."],
        ["Negada, porque uma negação explícita aplicável prevalece sobre os Allows.", "A avaliação efetiva exige Allow e ausência de explicit deny; a SCP limita as permissões da conta em us-east-1."]
      ]
    },
    "05": {
      coverage: "iam:PassRole e permission boundaries",
      stem: "Uma plataforma permite que desenvolvedores criem funções Lambda, mas eles não podem obter privilégios administrativos. Cada função precisa usar apenas roles aprovadas pela equipe de segurança. Qual controle trata diretamente o risco de escalada ao associar a role?",
      answer: 1,
      choices: [
        ["Conceder iam:* e registrar as alterações no CloudTrail.", "Auditoria detecta eventos, mas não impede que uma role privilegiada seja passada à função."],
        ["Restringir iam:PassRole às roles aprovadas e exigir permission boundary nas roles criadas.", "PassRole controla quais identidades podem ser associadas ao serviço e a boundary limita o teto das permissões delegadas."],
        ["Adicionar somente MFA à conta dos desenvolvedores.", "MFA protege autenticação, mas não limita quais roles o principal autenticado pode passar."],
        ["Usar uma security group sem saída nas funções.", "Security groups controlam rede e não governam a delegação de permissões IAM."]
      ]
    },
    "06": {
      coverage: "Organizations e acesso restrito à organização",
      stem: "Uma empresa possui dezenas de contas no AWS Organizations. Um bucket central de relatórios deve aceitar leitura apenas por principals pertencentes à organização, inclusive novas contas futuras, com o menor trabalho de manutenção. Qual solução é mais apropriada?",
      answer: 2,
      choices: [
        ["Criar um usuário IAM no bucket e compartilhar as access keys com todas as contas.", "Credenciais compartilhadas quebram rastreabilidade, rotação e menor privilégio."],
        ["Adicionar manualmente o ID de cada conta à bucket policy sempre que uma conta for criada.", "Funciona, mas cria manutenção contínua e risco de omissão em ambientes dinâmicos."],
        ["Usar uma bucket policy com condição aws:PrincipalOrgID igual ao ID da organização.", "A chave de condição restringe principals à organização e inclui novas contas sem listar cada ID individualmente."],
        ["Tornar o bucket público e exigir nomes de objetos imprevisíveis.", "Obscuridade não é autorização e expõe os relatórios fora da organização."]
      ]
    },
    "07": {
      coverage: "Workforce e customer identity",
      stem: "Funcionários acessam várias contas AWS usando o diretório corporativo, enquanto milhões de clientes entram em um aplicativo móvel com login social. A empresa quer serviços gerenciados e separação correta dos dois públicos. Qual combinação atende melhor?",
      answer: 0,
      choices: [
        ["IAM Identity Center para a força de trabalho e Amazon Cognito para os clientes do aplicativo.", "Identity Center centraliza acesso humano a contas e aplicações corporativas; Cognito atende identidade de consumidores e federação social."],
        ["Cognito para funcionários e usuários IAM individuais para todos os clientes.", "Essa combinação inverte os casos de uso e usuários IAM não são apropriados para milhões de consumidores."],
        ["AWS Directory Service para clientes e access keys permanentes para funcionários.", "Credenciais permanentes aumentam risco e diretório corporativo não substitui CIAM para login social em massa."],
        ["Uma única role IAM pública assumida por funcionários e clientes.", "Uma role pública não preserva identidade, autorização por público nem isolamento de privilégios."]
      ]
    },
    "08": {
      coverage: "KMS e acesso entre contas",
      stem: "Uma função Lambda da conta B precisa descriptografar objetos S3 da conta A protegidos por uma customer managed KMS key da conta A. A role possui Allow para kms:Decrypt, mas a operação continua negada. O que falta normalmente?",
      answer: 3,
      choices: [
        ["Alterar o alias da chave para incluir o ID da conta B.", "Aliases são referências amigáveis e não concedem autorização entre contas."],
        ["Copiar o material da chave KMS para a conta B.", "KMS não exige nem recomenda exportar material de chave para esse padrão de acesso."],
        ["Adicionar uma ACL pública ao objeto S3.", "Permissão no objeto não concede uso da chave e ainda criaria exposição indevida."],
        ["Autorizar a conta ou role B na key policy da chave e manter a permissão IAM correspondente na conta B.", "Acesso cross-account a uma chave gerenciada pelo cliente requer confiança na key policy e autorização no principal consumidor." ]
      ]
    },
    "09": {
      coverage: "Secrets Manager e rotação",
      stem: "Uma aplicação em ECS usa credenciais de um banco RDS. A política exige rotação automática, criptografia e auditoria, sem armazenar senha na imagem nem escrever um rotacionador completo. Qual desenho reduz mais o esforço operacional?",
      answer: 1,
      choices: [
        ["Guardar a senha em variável de ambiente fixa na task definition.", "A senha permanece estática e pode aparecer em configuração, revisões e processos de implantação."],
        ["Armazenar no AWS Secrets Manager, habilitar rotação compatível e conceder leitura apenas à task role.", "Secrets Manager oferece ciclo de vida de segredo, integração de rotação e acesso auditável por identidade."],
        ["Salvar a senha em um objeto S3 criptografado e agendar uma cópia mensal.", "S3 pode armazenar dados com segurança, mas não oferece o fluxo específico de rotação de credenciais pedido."],
        ["Gravar a senha em User Data de uma instância intermediária.", "User Data não é cofre de segredos e adiciona um componente operacional desnecessário."]
      ]
    },
    "10": {
      coverage: "Seleção de serviços de segurança",
      stem: "Uma empresa precisa descobrir buckets S3 que contêm dados pessoais, detectar comportamento suspeito em contas e workloads e consolidar findings de múltiplos serviços em uma visão central. Qual combinação corresponde a cada necessidade?",
      answer: 2,
      choices: [
        ["Inspector, Config e CloudTrail Lake.", "Inspector procura vulnerabilidades de software em workloads. Config registra configurações e avalia conformidade. CloudTrail Lake permite consultar eventos de atividade/API. São úteis para vulnerabilidades, configuração e auditoria, mas não descobrem dados pessoais nos objetos S3 nem substituem a detecção de ameaças do GuardDuty."],
        ["WAF, Shield Advanced e Firewall Manager.", "WAF filtra requisições HTTP(S), como SQL injection; Shield Advanced protege contra DDoS; Firewall Manager distribui políticas de proteção entre contas. Essa combinação protege o tráfego e padroniza regras, mas não classifica dados pessoais nos objetos S3 nem funciona como o agregador de findings pedido."],
        ["Macie para dados sensíveis, GuardDuty para ameaças e Security Hub para agregação de findings.", "Macie descobre e classifica dados sensíveis, como dados pessoais, em objetos S3. GuardDuty detecta atividades suspeitas e ameaças nas fontes monitoradas. Security Hub reúne findings de serviços integrados e a visão de postura de segurança. Os três requisitos pedem três papéis: descobrir dados, detectar ameaças e centralizar os achados."],
        ["Detective para os três requisitos.", "Detective ajuda a investigar um incidente: correlaciona entidades e eventos para entender o que aconteceu e o alcance da atividade suspeita. Ele aprofunda a investigação de findings, mas não substitui Macie na descoberta de dados pessoais nem Security Hub na centralização solicitada. Lembre: detectar é dar o alerta; investigar é entender o alerta."]
      ]
    },
    "11": {
      coverage: "Roteamento em VPC",
      stem: "Uma instância em subnet privada precisa alcançar uma appliance de inspeção em outra subnet. A equipe adicionou uma rota mais específica para a ENI da appliance, mas o tráfego de encaminhamento é descartado pela instância appliance. Qual ajuste é necessário?",
      answer: 0,
      choices: [
        ["Desabilitar source/destination check na instância que encaminha o tráfego.", "Instâncias que atuam como appliance ou roteador precisam aceitar tráfego cujo endereço de origem ou destino não seja o próprio."],
        ["Ativar DNS hostnames na VPC.", "Resolução DNS não altera a validação de encaminhamento feita pela interface EC2."],
        ["Mover as duas instâncias para a mesma subnet.", "Isso contorna o caminho, mas não corrige o requisito de usar a appliance de inspeção."],
        ["Associar uma internet gateway à route table privada.", "Internet gateway não corrige source/destination check e pode criar um caminho externo indevido."]
      ]
    },
    "12": {
      coverage: "Security groups e NACLs",
      stem: "Servidores web em subnets públicas aceitam HTTPS, mas as respostas aos clientes são bloqueadas depois que uma NACL customizada passou a permitir apenas entrada TCP 443. Os security groups são stateful e estão corretos. Qual mudança resolve o problema?",
      answer: 3,
      choices: [
        ["Adicionar uma regra de entrada ICMP no security group.", "ICMP não libera as portas usadas pelas respostas TCP e o security group já rastreia estado."],
        ["Remover a rota local da route table.", "A rota local é necessária à comunicação interna e não explica a assimetria da NACL."],
        ["Permitir somente saída TCP 443 na NACL.", "A resposta do servidor tem origem 443, mas destino em porta efêmera do cliente; liberar apenas destino 443 é insuficiente."],
        ["Permitir na direção apropriada o intervalo de portas efêmeras usado pelo tráfego de retorno.", "NACLs são stateless e exigem regras explícitas para ida e volta, inclusive portas efêmeras."]
      ]
    },
    "13": {
      coverage: "Acesso privado ao S3",
      stem: "Instâncias EC2 em subnets privadas acessam somente Amazon S3 na mesma região. A política proíbe internet pública e a equipe quer eliminar custo por hora e processamento de um NAT Gateway para esse tráfego. Qual solução atende melhor?",
      answer: 1,
      choices: [
        ["Criar uma internet gateway e fornecer endereços IPv4 públicos às instâncias.", "Isso viola o requisito de não usar internet pública e expõe recursos desnecessariamente."],
        ["Criar um gateway VPC endpoint para S3 e associá-lo às route tables das subnets privadas.", "O gateway endpoint oferece rota privada ao S3, sem NAT Gateway e sem cobrança horária do endpoint."],
        ["Criar um interface endpoint para qualquer serviço e remover todas as rotas locais.", "Endpoints são específicos por serviço e remover a rota local quebraria a VPC; para S3, o gateway endpoint é o ajuste econômico típico."],
        ["Implantar um NAT Gateway por instância.", "Além de manter o caminho público, multiplica custo e operação sem necessidade."]
      ]
    },
    "14": {
      coverage: "PrivateLink, peering e Transit Gateway",
      stem: "Um provedor SaaS precisa expor uma API privada em sua VPC para centenas de VPCs de clientes, inclusive com blocos CIDR sobrepostos. Os clientes não devem ganhar conectividade transitiva à rede do provedor. Qual arquitetura é mais adequada?",
      answer: 2,
      choices: [
        ["Criar VPC peering com cada cliente e propagar todas as rotas.", "Peering exige roteamento entre CIDRs não sobrepostos e aumenta a administração em grande escala."],
        ["Conectar todas as VPCs a um único Transit Gateway compartilhado.", "Transit Gateway cria conectividade roteada mais ampla e não é o modelo ideal de publicação unilateral de um serviço SaaS."],
        ["Publicar o serviço com Network Load Balancer e AWS PrivateLink endpoint service.", "PrivateLink expõe o serviço por interface endpoints, funciona com CIDRs sobrepostos e não concede acesso à VPC inteira."],
        ["Usar uma internet gateway com allowlist de endereços privados.", "Endereços privados não são roteados pela internet e a solução deixaria de ser estritamente privada."]
      ]
    },
    "15": {
      coverage: "Conectividade híbrida resiliente",
      stem: "Uma fábrica exige conexão privada previsível com uma VPC e não pode ficar sem acesso caso um único circuito físico falhe. O tráfego diário é constante, mas a implantação do circuito leva semanas. Qual desenho combina continuidade imediata e resiliência final?",
      answer: 0,
      choices: [
        ["Usar Site-to-Site VPN inicialmente e implantar conexões Direct Connect redundantes em locais distintos, mantendo VPN como contingência.", "VPN entrega conectividade rápida; DX redundante reduz dependência da internet e circuitos em locais distintos tratam falha física."],
        ["Usar uma única conexão Direct Connect sem VPN porque ela é dedicada.", "Um único circuito ainda é ponto único de falha e não atende ao período antes da ativação."],
        ["Usar VPC peering entre o datacenter e a VPC.", "VPC peering conecta VPCs, não redes on-premises diretamente."],
        ["Usar apenas NAT Gateway em duas AZs.", "NAT Gateway fornece saída de VPC e não estabelece conectividade privada com o datacenter."]
      ]
    },
    "16": {
      coverage: "EC2, placement e metadata",
      stem: "Um cluster HPC em EC2 troca grandes volumes de dados entre nós e precisa da menor latência de rede possível. A tolerância à falha de uma AZ será tratada por recomputação, e a equipe também quer reduzir risco de SSRF contra credenciais. Qual configuração é a melhor?",
      answer: 1,
      choices: [
        ["Spread placement group em três regiões e IMDSv1 habilitado.", "Spread reduz falhas correlacionadas, mas não otimiza a proximidade de rede; IMDSv1 amplia risco de requisições indevidas."],
        ["Cluster placement group na mesma AZ, tipos com rede adequada e exigência de IMDSv2.", "Cluster placement prioriza baixa latência e alta vazão entre nós; IMDSv2 usa sessão/token para endurecer acesso à metadata."],
        ["Dedicated Hosts em subnets aleatórias e credenciais no User Data.", "Hosts dedicados tratam licenciamento/isolamento, não garantem topologia de cluster, e User Data não é cofre de credenciais."],
        ["Partition placement group e uma Elastic IP por nó.", "Partition isola grupos de racks para workloads distribuídos, enquanto Elastic IP não melhora o tráfego privado entre nós."]
      ]
    },
    "17": {
      coverage: "EBS e desempenho de armazenamento",
      stem: "Um banco em EC2 requer 18.000 IOPS consistentes, baixa latência e capacidade de ajustar IOPS independentemente do tamanho. A equipe precisa de snapshots incrementais para recuperação. Qual volume é o melhor ponto de partida?",
      answer: 3,
      choices: [
        ["sc1, porque throughput cold HDD oferece o menor custo.", "sc1 é orientado a dados frios sequenciais e não entrega IOPS consistentes de banco transacional."],
        ["st1, porque throughput é equivalente a IOPS aleatórias.", "st1 favorece grandes acessos sequenciais e não é adequado a acesso aleatório intenso nem boot."],
        ["Instance store, porque snapshots EBS protegem automaticamente seus dados.", "Instance store é efêmero e não possui snapshots EBS nativos; a persistência teria de ser tratada pela aplicação."],
        ["io2 Provisioned IOPS SSD, dimensionado para IOPS e throughput requeridos.", "io2 atende workloads críticos que exigem IOPS provisionadas e persistência EBS com snapshots incrementais." ]
      ]
    },
    "18": {
      coverage: "Modelos de compra EC2",
      stem: "Uma empresa possui carga-base Linux estável por três anos, executada em diferentes famílias e regiões, e também jobs de renderização tolerantes a interrupção. Ela quer economizar sem comprometer a carga-base. Qual combinação oferece melhor aderência?",
      answer: 2,
      choices: [
        ["Spot Instances para toda a carga-base e On-Demand para renderização.", "Isso coloca a parte não tolerante em capacidade interrompível e perde economia onde Spot é mais adequado."],
        ["Dedicated Hosts para ambas as cargas, sem requisito de licenciamento.", "Hosts dedicados aumentam custo e não respondem ao perfil variável ou interrompível."],
        ["Compute Savings Plans para a carga-base e Spot Instances diversificadas para os jobs tolerantes.", "Compute Savings Plans dão flexibilidade de compute ao compromisso estável; Spot reduz custo de trabalhos recuperáveis."],
        ["Reserved Instances zonais para todos os jobs em qualquer região.", "Reservas zonais são menos flexíveis e não transformam jobs variáveis em compromisso adequado."]
      ]
    },
    "19": {
      coverage: "Auto Scaling orientado por demanda",
      stem: "Workers EC2 consomem uma fila SQS cuja profundidade varia intensamente. O tempo de processamento por mensagem é estável, e a empresa quer manter o backlog por instância próximo de um alvo, evitando capacidade ociosa. Qual política de scaling é mais adequada?",
      answer: 1,
      choices: [
        ["Scheduled scaling fixo a cada hora, independentemente da fila.", "Agendamento serve a padrões previsíveis; não reage bem a rajadas irregulares de mensagens."],
        ["Target tracking sobre uma métrica de backlog por instância calculada a partir da fila e da capacidade em serviço.", "A métrica relaciona trabalho pendente e workers disponíveis, permitindo ajustar capacidade ao objetivo operacional."],
        ["Step scaling baseado apenas em CPU média do banco de dados.", "A CPU do banco é indireta e pode não representar o trabalho acumulado pelos consumidores."],
        ["Manter sempre a capacidade máxima para eliminar qualquer atraso.", "Pode reduzir atraso, mas viola o requisito de evitar capacidade ociosa e não usa elasticidade."]
      ]
    },
    "20": {
      coverage: "Escolha entre ALB e NLB",
      stem: "Uma aplicação precisa rotear HTTPS por hostname e caminho para vários serviços em ECS, integrar autenticação OIDC e executar health checks HTTP. Outra opção exige IPs estáticos, mas isso não é requisito. Qual balanceador deve ser escolhido?",
      answer: 2,
      choices: [
        ["Gateway Load Balancer, porque ele interpreta caminhos HTTP.", "GWLB insere appliances virtuais transparentes e não fornece roteamento L7 por path/host."],
        ["Network Load Balancer, porque todo tráfego HTTPS exige camada 4.", "NLB atende TCP/TLS e alto desempenho, mas não é a escolha para regras L7 e autenticação OIDC."],
        ["Application Load Balancer com listeners HTTPS e regras por host/path.", "ALB oferece roteamento de camada 7, integração OIDC e health checks adequados aos serviços HTTP."],
        ["Classic Load Balancer por ser compatível com qualquer protocolo moderno.", "CLB é geração anterior e não oferece o conjunto de roteamento avançado solicitado."]
      ]
    },
    "21": {
      coverage: "Arquitetura web Multi-AZ",
      stem: "Uma aplicação web stateful em uma única EC2 deve sobreviver à falha de uma AZ e escalar horizontalmente. Sessões não podem desaparecer quando uma instância é substituída. Qual redesenho é mais resiliente e operacionalmente simples?",
      answer: 0,
      choices: [
        ["ALB e Auto Scaling em múltiplas AZs, aplicação stateless e sessões em armazenamento compartilhado apropriado.", "Retirar sessão da instância permite substituição e distribuição entre AZs sem afinidade frágil."],
        ["Uma instância maior com Elastic IP e sessões em disco local.", "Verticalização mantém pontos únicos de falha e prende estado ao host."],
        ["Duas instâncias na mesma AZ com DNS round-robin e sessões locais.", "A mesma AZ continua sendo domínio único de falha e sessões divergem entre hosts."],
        ["CloudFront diante da única instância, sem mudar o estado.", "Cache pode absorver conteúdo, mas não elimina o ponto único nem preserva sessões dinâmicas."]
      ]
    },
    "22": {
      coverage: "Classes e padrões de acesso S3",
      stem: "Uma empresa grava milhões de objetos S3 cujo padrão de acesso é imprevisível. Alguns permanecem quentes e outros deixam de ser lidos rapidamente. Ela quer otimização automática sem criar regras por prefixo e aceita a pequena cobrança de monitoramento. Qual classe usar?",
      answer: 3,
      choices: [
        ["S3 One Zone-IA para todos os objetos.", "One Zone-IA reduz resiliência de zona e não move automaticamente objetos conforme o acesso."],
        ["S3 Glacier Deep Archive imediatamente.", "Deep Archive tem recuperação assíncrona e não serve a objetos que podem continuar quentes."],
        ["S3 Standard com lifecycle fixo após um dia.", "Uma idade fixa não representa um padrão imprevisível e pode arquivar objetos ainda ativos."],
        ["S3 Intelligent-Tiering.", "A classe monitora acesso e move objetos entre tiers compatíveis, sendo indicada quando o padrão é desconhecido ou mutável."]
      ]
    },
    "23": {
      coverage: "Object Lock e replicação S3",
      stem: "Registros regulatórios em S3 não podem ser apagados ou sobrescritos por sete anos, nem mesmo por administradores, e uma cópia deve existir em outra região. Qual combinação atende à imutabilidade forte e à recuperação regional?",
      answer: 1,
      choices: [
        ["Versioning e lifecycle para expirar versões após 30 dias.", "Versioning ajuda recuperação, mas expiração contradiz retenção e não impede exclusão administrativa por si só."],
        ["S3 Object Lock em compliance mode com retenção adequada, versioning e Cross-Region Replication configurada.", "Compliance mode impede redução da retenção e a replicação mantém cópia regional quando configurada com os requisitos de Object Lock."],
        ["MFA Delete sem versioning e cópia manual mensal.", "MFA Delete depende de versioning e cópia mensal não satisfaz proteção e continuidade automatizadas."],
        ["Bucket policy com Deny temporário, sem retenção WORM.", "Políticas podem ser alteradas por autoridades suficientes e não equivalem ao controle de retenção compliance."]
      ]
    },
    "24": {
      coverage: "EFS para compartilhamento Multi-AZ",
      stem: "Duas instâncias Linux em AZs diferentes salvam documentos em volumes EBS separados. Usuários conectados alternadamente a cada instância veem apenas parte dos arquivos. O aplicativo exige semântica de arquivo POSIX compartilhado. Qual mudança resolve a causa?",
      answer: 2,
      choices: [
        ["Criar snapshots EBS a cada minuto e restaurá-los alternadamente.", "Snapshots não fornecem sistema de arquivos simultaneamente montado nem sincronização em tempo real."],
        ["Anexar o mesmo volume gp3 às duas instâncias em AZs distintas.", "EBS é recurso zonal e esse padrão não fornece compartilhamento Multi-AZ de sistema de arquivos."],
        ["Migrar os documentos para Amazon EFS e montar o sistema de arquivos nas duas instâncias.", "EFS oferece NFS compartilhado e regional para clientes Linux em várias AZs."],
        ["Ativar sticky sessions no load balancer e manter dois discos independentes.", "Afinidade mascara parte do sintoma, mas não cria uma fonte comum nem tolera substituição do servidor."]
      ]
    },
    "25": {
      coverage: "RDS Multi-AZ, read replicas e Proxy",
      stem: "Um banco RDS sofre excesso de conexões curtas de funções Lambda e também precisa de failover automático na mesma região. A carga de leitura não é o gargalo. Qual combinação atende diretamente aos dois requisitos?",
      answer: 0,
      choices: [
        ["RDS Multi-AZ para disponibilidade e RDS Proxy para agrupar e reutilizar conexões.", "Multi-AZ trata failover; Proxy reduz tempestades de conexão e melhora reutilização pelas funções."],
        ["Read replica para failover síncrono e ElastiCache para conexões.", "Read replicas são principalmente escala de leitura e podem ter lag; cache não gerencia pool de conexões ao RDS."],
        ["Multi-AZ apenas, pois ele elimina qualquer limite de conexão.", "Multi-AZ melhora disponibilidade, mas não resolve sozinho muitas conexões simultâneas e curtas."],
        ["Snapshot diário e uma instância RDS maior.", "Snapshot não fornece failover automático e verticalização pode apenas adiar a exaustão de conexões."]
      ]
    },
    "26": {
      coverage: "Aurora Global Database",
      stem: "Uma aplicação Aurora atende usuários globais. Leituras devem ter baixa latência em regiões secundárias e, em desastre regional, a empresa aceita promover uma região secundária; gravações normais permanecem na região primária. Qual recurso é mais apropriado?",
      answer: 3,
      choices: [
        ["Aurora Serverless v2 em uma única AZ.", "Serverless ajusta capacidade, mas não cria leituras multirregionais nem recuperação regional."],
        ["RDS Proxy em cada país sem réplicas de banco.", "Proxy gerencia conexões e não replica os dados para leitura regional."],
        ["Snapshots copiados semanalmente para outra região.", "Cópias periódicas têm RPO/RTO maiores e não fornecem leituras locais contínuas."],
        ["Aurora Global Database com clusters secundários de leitura e procedimento testado de switchover/failover.", "O recurso replica entre regiões com baixa latência e permite promover um cluster secundário em contingência." ]
      ]
    },
    "27": {
      coverage: "DynamoDB e desenho de chave",
      stem: "Uma tabela DynamoDB registra eventos de dispositivos. A chave de partição atual usa apenas a data, causando throttling em dias de pico. Consultas precisam recuperar eventos por dispositivo e intervalo de tempo. Qual remodelagem distribui melhor a carga?",
      answer: 1,
      choices: [
        ["Usar uma única partition key constante e aumentar somente o tamanho dos itens.", "Uma chave constante concentra todas as gravações na mesma partição lógica e piora o hot key."],
        ["Usar deviceId como partition key e timestamp como sort key, adicionando sharding controlado se poucos dispositivos forem extremamente quentes.", "A chave alinha acesso e cardinalidade; sharding pode distribuir casos excepcionais preservando consultas conhecidas."],
        ["Remover a chave de partição e consultar todos os itens com Scan.", "DynamoDB exige chave primária e Scan aumenta consumo sem resolver distribuição de escrita."],
        ["Criar um LSI com a mesma partition key baseada na data.", "LSI compartilha a chave de partição da tabela e não corrige a concentração fundamental."]
      ]
    },
    "28": {
      coverage: "ElastiCache Redis e Memcached",
      stem: "Uma aplicação precisa de cache compartilhado com replicação Multi-AZ, failover automático e estruturas de dados como sorted sets para ranking. Persistência e alta disponibilidade são relevantes. Qual mecanismo atende melhor?",
      answer: 2,
      choices: [
        ["Memcached em um único nó porque possui failover automático persistente.", "Memcached é simples e multithread, mas não oferece replicação persistente e failover como Redis/Valkey."],
        ["DAX, independentemente do banco de origem.", "DAX é cache compatível especificamente com DynamoDB e não é um cache genérico com sorted sets."],
        ["ElastiCache for Redis/Valkey com replication group Multi-AZ e automatic failover.", "Esse mecanismo oferece estruturas ricas, réplicas e failover gerenciado para o requisito descrito."],
        ["CloudFront com origin failover para comandos de ranking.", "CloudFront é cache HTTP de borda e não executa estruturas mutáveis de dados em memória."]
      ]
    },
    "29": {
      coverage: "Seleção de bancos especializados",
      stem: "Uma plataforma de fraude precisa consultar rapidamente relações com vários saltos entre contas, dispositivos, endereços e transações, alterando os vínculos com frequência. A equipe quer evitar modelar joins complexos manualmente. Qual banco gerenciado é mais adequado?",
      answer: 0,
      choices: [
        ["Amazon Neptune.", "Neptune é orientado a grafos e otimiza travessias e consultas de relacionamentos conectados."],
        ["Amazon Timestream, porque qualquer transação possui timestamp.", "Timestream otimiza séries temporais, não travessias de grafos com múltiplos relacionamentos."],
        ["Amazon QLDB apenas para fazer joins de grafo.", "QLDB foca histórico criptograficamente verificável de transações, não é a escolha geral para travessias complexas."],
        ["Amazon OpenSearch Service como banco relacional primário.", "OpenSearch favorece busca e análise, mas não oferece a semântica de grafo solicitada como fonte transacional." ]
      ]
    },
    "30": {
      coverage: "Lambda concurrency e proteção de dependências",
      stem: "Uma função Lambda lê eventos em rajadas e grava em um banco legado que aceita no máximo 100 conexões simultâneas. A empresa quer impedir que essa função esgote o banco sem limitar outras funções da conta. Qual controle é mais direto?",
      answer: 3,
      choices: [
        ["Aumentar o timeout da função para 15 minutos.", "Timeout maior pode manter conexões por mais tempo e não limita paralelismo."],
        ["Aumentar a memória até que o banco aceite mais conexões.", "Memória altera recursos da função, não a capacidade máxima da dependência."],
        ["Reduzir a concurrency não reservada de toda a conta.", "Isso pode prejudicar funções não relacionadas e não isola o consumidor problemático."],
        ["Configurar reserved concurrency na função e, quando aplicável, usar RDS Proxy ou uma fila para amortecer rajadas.", "Reserved concurrency impõe teto por função; proxy/fila reduzem pressão de conexão e desacoplam a taxa de chegada." ]
      ]
    },
    "31": {
      coverage: "API Gateway, autorização e tipos de API",
      stem: "Uma API REST pública precisa validar tokens OIDC, aplicar usage plans e API keys a parceiros, transformar payloads e oferecer cache de respostas. A empresa aceita o conjunto de recursos mais completo mesmo com custo maior que HTTP APIs. Qual opção usar?",
      answer: 1,
      choices: [
        ["API Gateway HTTP API porque possui todos os recursos de REST API sem diferenças.", "HTTP APIs são mais simples e econômicas, mas não cobrem igualmente usage plans, transformação e cache solicitados."],
        ["API Gateway REST API com authorizer apropriado, usage plan e cache configurados.", "REST API oferece o conjunto avançado pedido, incluindo quotas/chaves, transformação e caching."],
        ["Network Load Balancer com regras de usage plan.", "NLB opera em camada 4 e não implementa autorização OIDC, transformação ou plano de uso de API."],
        ["S3 static website com URLs pré-assinadas para qualquer método.", "Website S3 não substitui uma API REST gerenciada com políticas, métodos e transformação."]
      ]
    },
    "32": {
      coverage: "SQS FIFO e ordenação",
      stem: "Pedidos de um comércio eletrônico chegam pelo API Gateway. Cada pedido deve ser processado exatamente na ordem em que foi aceito para o mesmo cliente, com desacoplamento e deduplicação, e o processamento pode ser assíncrono. Qual integração é a mais adequada?",
      answer: 2,
      choices: [
        ["Enviar diretamente para várias funções Lambda assíncronas sem fila.", "Invocações paralelas não garantem ordem por cliente e dificultam controlar rajadas."],
        ["Usar SQS Standard com prioridade baseada no timestamp do corpo.", "Standard oferece entrega pelo menos uma vez e ordem best-effort; timestamp no corpo não impõe sequenciamento."],
        ["Publicar em uma fila SQS FIFO com MessageGroupId por cliente e consumidor Lambda idempotente.", "FIFO preserva ordem dentro do grupo e oferece deduplicação; agrupar por cliente permite paralelismo entre clientes."],
        ["Gravar em SNS Standard e exigir que assinantes reordenem globalmente.", "SNS Standard não é fila ordenada e transfere complexidade desnecessária a todos os consumidores."]
      ]
    },
    "33": {
      coverage: "Fan-out SNS para SQS",
      stem: "Uma plataforma publica cada evento para dezenas de sistemas independentes. Cada consumidor precisa de seu próprio backlog, política de retry e ritmo, e as rajadas podem atingir 100 mil eventos por segundo. Qual padrão desacopla melhor os consumidores?",
      answer: 0,
      choices: [
        ["Publicar em um tópico SNS e assinar uma fila SQS separada para cada consumidor.", "SNS realiza fan-out e cada fila preserva isolamento, buffering e retries independentes."],
        ["Usar uma única fila SQS compartilhada por todos os sistemas.", "Consumidores concorrentes retiram mensagens uns dos outros; cada evento não chegaria a todos."],
        ["Criar uma função Lambda monolítica que chama todos os sistemas em sequência.", "Acopla falhas e latência, além de dificultar retry e escala independentes."],
        ["Usar EBS Multi-Attach como barramento de mensagens.", "EBS é armazenamento em bloco e não fornece pub/sub nem semântica de fila."]
      ]
    },
    "34": {
      coverage: "EventBridge, Pipes e Scheduler",
      stem: "Eventos de pedidos em um bus EventBridge devem ser filtrados, enriquecidos por uma função e entregues a uma Step Functions state machine, sem escrever código de polling ou integração. Qual recurso reduz mais o código de conexão?",
      answer: 3,
      choices: [
        ["EventBridge Scheduler com uma agenda fixa por pedido.", "Scheduler inicia ações por tempo; não é o pipeline de eventos com filtro e enriquecimento descrito."],
        ["CloudWatch Logs subscription filter para todos os eventos.", "Logs não substituem o bus nem a integração declarativa entre fonte e destino."],
        ["SNS sem filtros e uma EC2 que consulta mensagens continuamente.", "A EC2 reintroduz polling e operação, e SNS sozinho não fornece o enriquecimento solicitado."],
        ["EventBridge Pipes configurado com fonte, filtro, enriquecimento e destino.", "Pipes conecta os componentes declarativamente e oferece exatamente as etapas do fluxo descrito." ]
      ]
    },
    "35": {
      coverage: "Step Functions Standard e callbacks",
      stem: "Um fluxo de aprovação de crédito pode durar vários dias, precisa pausar até uma decisão humana, manter histórico auditável e executar cada etapa de maneira durável. Qual desenho atende melhor?",
      answer: 1,
      choices: [
        ["Express Workflow síncrono com loop de espera por vários dias.", "Express é voltado a alto volume e curta duração, não ao histórico durável e espera humana prolongada."],
        ["Standard Workflow usando callback com task token para aguardar a aprovação externa.", "Standard suporta longa duração, histórico e padrão de callback sem manter compute executando durante a espera."],
        ["Uma função Lambda executando sleep até o analista responder.", "Lambda tem duração limitada e pagar por espera ativa é frágil e desnecessário."],
        ["Uma regra EventBridge que dispara todas as etapas simultaneamente.", "Disparo paralelo não representa dependências, espera humana nem estado auditável do workflow."]
      ]
    },
    "36": {
      coverage: "ECS Fargate e roles",
      stem: "Uma equipe quer executar containers sem administrar instâncias. A aplicação deve ler objetos S3, enquanto o agente do ECS precisa baixar a imagem do ECR e publicar logs. Qual configuração separa corretamente infraestrutura e permissões da aplicação?",
      answer: 2,
      choices: [
        ["ECS em EC2 com uma access key administrativa dentro da imagem.", "Credenciais fixas e amplas violam menor privilégio e o requisito de não administrar hosts."],
        ["Fargate com apenas a execution role concedendo acesso de aplicação ao S3.", "A execution role é usada pelo agente/plataforma; o código deve receber permissões pela task role."],
        ["ECS on Fargate, execution role para ECR/logs e task role com o acesso mínimo ao S3.", "Fargate remove gestão de hosts e as duas roles separam ações da plataforma das ações do container."],
        ["EKS autogerenciado com credenciais do usuário root em Kubernetes Secrets.", "Adiciona operação e usa credenciais inadequadas, sem a separação de responsabilidades requerida."]
      ]
    },
    "37": {
      coverage: "Route 53 routing policies",
      stem: "Uma aplicação ativa em us-east-1 deve usar eu-west-1 somente quando o endpoint primário ficar indisponível. O DNS precisa verificar a saúde do primário e não distribuir tráfego à região secundária em operação normal. Qual política usar?",
      answer: 0,
      choices: [
        ["Route 53 failover routing com registros primary/secondary e health check no primário.", "Failover routing mantém o secundário em espera e muda a resposta quando a saúde do primário falha."],
        ["Weighted routing 50/50 sem health checks.", "Weighted distribuiria tráfego normalmente para as duas regiões e não trata saúde."],
        ["Latency routing apontando sempre para a menor latência.", "Latency routing pode enviar usuários ao secundário mesmo quando o primário está saudável."],
        ["Geolocation routing por continente.", "Geolocation escolhe por localização do usuário, não pelo papel ativo/passivo e saúde."]
      ]
    },
    "38": {
      coverage: "CloudFront, OAC e Global Accelerator",
      stem: "Um site entrega objetos privados do S3 globalmente. Usuários jamais devem acessar o bucket diretamente, e o conteúdo deve ser cacheado nos edge locations. Qual configuração atende com menor operação?",
      answer: 1,
      choices: [
        ["S3 website público e allowlist dos IPs atuais dos clientes.", "Website endpoint exige exposição pública e IPs de clientes não são um controle escalável de origem."],
        ["CloudFront com Origin Access Control e bucket policy permitindo somente a distribuição.", "OAC autentica o acesso à origem privada enquanto CloudFront distribui e armazena conteúdo em cache."],
        ["Global Accelerator apontando diretamente para o bucket S3.", "Global Accelerator acelera endpoints de rede, mas não é CDN/cache nem usa S3 como endpoint dessa forma."],
        ["NAT Gateway diante do bucket com cache local.", "NAT não protege uma origem S3 nem fornece distribuição global de conteúdo."]
      ]
    },
    "39": {
      coverage: "MGN e DMS",
      stem: "Uma empresa migrará 200 servidores virtuais quase sem alterar os sistemas e, separadamente, moverá um banco Oracle para Aurora PostgreSQL com pouco downtime e conversão de schema. Qual combinação corresponde às duas necessidades?",
      answer: 2,
      choices: [
        ["DataSync para servidores e Snow Family para converter o schema.", "DataSync move arquivos; dispositivos físicos não replicam servidores nem convertem banco."],
        ["Application Discovery Service para executar as duas migrações.", "Discovery coleta inventário e dependências, mas não realiza a migração das cargas."],
        ["Application Migration Service para rehost dos servidores; SCT e DMS para schema e dados do banco.", "MGN faz lift-and-shift; SCT auxilia conversão heterogênea e DMS replica dados com CDC."],
        ["Transfer Family para VMs e Storage Gateway para o Oracle.", "Esses serviços atendem protocolos/armazenamento híbrido, não os mecanismos de migração pedidos."]
      ]
    },
    "40": {
      coverage: "DataSync e Storage Gateway",
      stem: "Um NAS on-premises continua ativo durante a migração. A empresa precisa copiar dezenas de terabytes via rede para S3, preservar metadados, executar transferências incrementais agendadas e verificar integridade, sem desenvolver scripts. Qual serviço usar?",
      answer: 3,
      choices: [
        ["S3 Transfer Acceleration em cada servidor de arquivos.", "Acceleration otimiza uploads S3 pela rede global, mas não orquestra NFS/SMB incremental e validação como tarefa gerenciada."],
        ["File Gateway como ferramenta temporária de migração em lote obrigatória.", "File Gateway oferece acesso híbrido contínuo; não é o melhor mecanismo específico para transferência incremental em massa."],
        ["Database Migration Service com CDC nos arquivos.", "DMS replica bancos e não trata árvores de arquivos NFS/SMB."],
        ["AWS DataSync com agente, location de origem e location S3 de destino.", "DataSync automatiza cópia online, agenda, metadados e verificação para origens NFS/SMB compatíveis." ]
      ]
    },
    "41": {
      coverage: "Athena e análise serverless",
      stem: "Logs JSON já chegam ao S3. Analistas fazem consultas SQL esporádicas e toleram segundos de latência. A empresa não quer carregar os dados em cluster nem administrar servidores. Qual arquitetura é a mais simples e econômica?",
      answer: 0,
      choices: [
        ["Definir o schema no Glue Data Catalog e consultar os objetos com Amazon Athena, preferencialmente em formato colunar e particionado.", "Athena consulta S3 sob demanda; catálogo, particionamento e Parquet reduzem dados examinados e custo."],
        ["Manter um cluster Redshift provisionado ocioso e importar todos os logs antes de cada consulta.", "Pode analisar dados, mas adiciona carga e capacidade contínua sem necessidade para uso esporádico."],
        ["Copiar os logs para EBS e consultar com scripts em uma EC2 permanente.", "Introduz servidor, cópias e gestão que o requisito procura evitar."],
        ["Usar CloudFront Functions para executar SQL nos objetos.", "CloudFront Functions processa requisições no edge e não é engine SQL para data lake."]
      ]
    },
    "42": {
      coverage: "CloudWatch, CloudTrail e Config",
      stem: "Após um incidente, a equipe precisa saber quem alterou uma security group, verificar se a configuração ficou fora da política e correlacionar a mudança com aumento de erros da aplicação. Quais fontes atendem, respectivamente, a essas perguntas?",
      answer: 1,
      choices: [
        ["X-Ray, Trusted Advisor e Budgets.", "X-Ray rastreia requisições, enquanto Advisor e Budgets não fornecem autoria e histórico de configuração completos."],
        ["CloudTrail para a chamada de API, AWS Config para histórico/compliance e CloudWatch para métricas/logs/alarmes.", "A combinação separa auditoria de ações, estado dos recursos e telemetria operacional."],
        ["GuardDuty para todas as alterações, sem outras fontes.", "GuardDuty gera findings de ameaça e não substitui trilha de API, configuração e métricas."],
        ["VPC Flow Logs para descobrir o usuário IAM e o diff da regra.", "Flow Logs mostram fluxos de rede, não a identidade que mudou a configuração nem seu histórico detalhado."]
      ]
    },
    "43": {
      coverage: "CloudFormation change sets e drift",
      stem: "Uma stack crítica é gerenciada por CloudFormation. Antes de uma atualização, a equipe quer visualizar substituições de recursos e também descobrir mudanças manuais feitas desde o último deploy. Qual procedimento é correto?",
      answer: 2,
      choices: [
        ["Executar a atualização diretamente e consultar apenas o billing depois.", "Isso não antecipa substituições nem detecta divergência de configuração."],
        ["Usar somente CloudTrail, pois ele reconstrói automaticamente o template atual.", "CloudTrail registra APIs, mas não gera um change set nem reconcilia drift com o template."],
        ["Executar drift detection e revisar um change set antes de aplicar a atualização.", "Drift detection identifica diferenças externas e change set mostra o impacto planejado do novo template."],
        ["Excluir a stack conservando todos os recursos e recriá-la sem revisão.", "A ação é disruptiva e ainda não oferece avaliação segura das diferenças."]
      ]
    },
    "44": {
      coverage: "Estratégias de disaster recovery",
      stem: "Um sistema possui RTO de 30 minutos e RPO de poucos minutos. Manter toda a aplicação ativa em duas regiões é caro demais, mas somente backups não atingem o RTO. Qual estratégia regional é o melhor equilíbrio?",
      answer: 3,
      choices: [
        ["Backup and restore com reconstrução manual não testada.", "Normalmente tem RTO maior e não atende poucos minutos de RPO sem mecanismos adicionais."],
        ["Multi-site active/active para qualquer componente.", "Atenderia RTO, mas viola explicitamente a restrição de custo e aumenta complexidade."],
        ["Nenhuma região secundária; apenas Multi-AZ na primária.", "Multi-AZ não cobre indisponibilidade regional exigida pelo cenário."],
        ["Warm standby dimensionado abaixo da produção, com dados replicados e automação testada para escalar e redirecionar.", "Warm standby mantém núcleo funcional e reduz RTO/RPO com custo menor que active/active." ]
      ]
    },
    "45": {
      coverage: "Otimização de custos arquitetural",
      stem: "O relatório de custos mostra alto gasto com NAT Gateway causado por instâncias privadas que transferem terabytes para S3 e DynamoDB na mesma região. A segurança exige caminhos privados. Qual mudança reduz diretamente processamento do NAT?",
      answer: 0,
      choices: [
        ["Adicionar gateway endpoints para S3 e DynamoDB às route tables apropriadas.", "O tráfego passa pelos endpoints privados e deixa de atravessar o NAT Gateway para esses serviços."],
        ["Comprar Compute Savings Plans para o NAT Gateway.", "Savings Plans cobrem compute elegível e não removem cobrança de processamento do NAT."],
        ["Migrar as instâncias para Dedicated Hosts.", "Modelo de host não altera o caminho de rede aos serviços nem reduz a cobrança de processamento do NAT Gateway."],
        ["Enviar o tráfego por outra região para obter preço menor.", "Isso acrescenta transferência inter-regional, latência e não elimina a arquitetura inadequada."]
      ]
    },
    "46": {
      coverage: "Padrão web serverless",
      stem: "Uma startup lança uma aplicação web global com frontend estático, API com tráfego imprevisível e dados chave-valor. Ela quer alta disponibilidade, escala automática e quase nenhuma administração de servidores. Qual conjunto é mais adequado?",
      answer: 1,
      choices: [
        ["S3 público, uma EC2 única e banco instalado na mesma instância.", "Cria exposição e pontos únicos de falha, além de administração de sistema e banco."],
        ["S3 privado com CloudFront/OAC, API Gateway, Lambda e DynamoDB.", "O conjunto fornece entrega global e serviços gerenciados/serverless que escalam com demanda."],
        ["EBS, Direct Connect e RDS Custom obrigatoriamente.", "Esses serviços não correspondem ao frontend global e introduzem operação sem requisito híbrido ou customização."],
        ["Uma frota fixa de EC2 em uma única AZ atrás de DNS.", "Capacidade fixa e domínio único de falha não atendem elasticidade e disponibilidade."]
      ]
    },
    "47": {
      coverage: "Padrão híbrido de arquivos",
      stem: "Usuários on-premises precisam continuar acessando arquivos por SMB com baixa latência local. Os objetos devem ser armazenados duravelmente no S3 e o cache local pode conter os arquivos recentes. Qual solução integrada atende melhor?",
      answer: 2,
      choices: [
        ["DataSync como servidor SMB permanente para usuários.", "DataSync move dados em tarefas, mas não publica um compartilhamento de arquivos contínuo aos usuários."],
        ["S3 Transfer Acceleration montado como unidade SMB.", "Acceleration melhora transferência ao endpoint S3 e não implementa protocolo SMB nem cache local."],
        ["Amazon S3 File Gateway com cache dimensionado e compartilhamento SMB.", "File Gateway apresenta SMB local, mantém cache e armazena os arquivos como objetos S3."],
        ["EBS Multi-Attach conectado diretamente ao datacenter.", "EBS não é serviço SMB on-premises nem armazenamento de objetos híbrido."]
      ]
    },
    "48": {
      coverage: "Arquitetura segura em camadas",
      stem: "Uma aplicação pública sofre SQL injection e tentativas de acesso direto ao origin. O origin é um ALB em subnets públicas; somente tráfego vindo da distribuição deve alcançá-lo. Qual desenho adiciona os controles mais adequados?",
      answer: 3,
      choices: [
        ["Abrir o ALB para 0.0.0.0/0 e depender apenas de código da aplicação.", "Isso mantém bypass do edge e não adiciona proteção gerenciada contra padrões web maliciosos."],
        ["Usar apenas uma NACL que procure strings SQL no payload.", "NACL não inspeciona camada 7 nem entende padrões de SQL injection."],
        ["Colocar credenciais administrativas em um header conhecido pelo cliente.", "Segredo exposto ao cliente não é controle confiável e amplia impacto de vazamento."],
        ["CloudFront com AWS WAF e restrição no origin para aceitar somente o caminho autenticado/permitido pela distribuição.", "WAF inspeciona requisições web e a restrição do origin impede contorno direto do controle de borda." ]
      ]
    },
    "49": {
      coverage: "Seleção integrada de compute, storage e database",
      stem: "Um sistema de mídia executa transcodificação interrompível, guarda originais duráveis, publica metadados chave-valor em alta escala e precisa notificar vários consumidores. Qual arquitetura minimiza custo sem acoplar componentes?",
      answer: 0,
      choices: [
        ["S3 para originais, jobs em Spot com fila SQS, DynamoDB para metadados e SNS/SQS para fan-out.", "Cada componente atende ao padrão de acesso, tolerância a interrupção e desacoplamento descritos."],
        ["EFS One Zone para originais e uma instância On-Demand monolítica com banco local.", "Reduz resiliência, não usa elasticidade e concentra processamento e dados."],
        ["Glacier Deep Archive como origem direta de cada transcodificação urgente.", "Recuperação de arquivo é assíncrona e inadequada ao caminho ativo dos jobs."],
        ["Uma fila SQS única consumida competitivamente por todos os notificadores.", "Consumidores competitivos não fazem cada evento chegar a todos os destinos."]
      ]
    },
    "50": {
      coverage: "Resiliência, desempenho e custo",
      stem: "Uma API tem demanda diurna previsível e picos inesperados. O banco relacional é o principal gargalo de leitura, enquanto gravações permanecem moderadas. A solução deve sobreviver a uma AZ e reduzir custo ocioso. Qual plano é mais equilibrado?",
      answer: 1,
      choices: [
        ["Uma instância EC2 e um banco Single-AZ dimensionados para o pico máximo.", "Mantém ponto único, capacidade ociosa e não separa leitura de escrita."],
        ["Auto Scaling Multi-AZ atrás de ALB, RDS Multi-AZ, read replicas para leitura e cache onde a consistência permitir.", "Combina failover, elasticidade e descarga do gargalo de leitura com controles distintos."],
        ["Somente aumentar IOPS do banco sem observar consultas.", "Pode não resolver CPU/conexões/leitura e não trata disponibilidade ou elasticidade da aplicação."],
        ["Active/active global obrigatório para um requisito apenas zonal.", "Pode funcionar, mas adiciona custo e consistência multirregional não exigidos."]
      ]
    },
    "51": {
      coverage: "Estratégia para múltiplas respostas",
      stem: "Uma questão pede duas respostas para tornar uma aplicação Multi-AZ e stateless. Quatro alternativas contêm melhorias reais, mas apenas duas são necessárias ao requisito. Como o candidato deve avaliar as combinações sem escolher por palavras-chave isoladas?",
      answer: 2,
      choices: [
        ["Marcar todas as melhorias tecnicamente verdadeiras.", "A prova exige a quantidade indicada e melhorias fora do escopo podem não resolver o requisito decisivo."],
        ["Escolher as duas alternativas com nomes de serviços mais novos.", "Novidade não estabelece necessidade, compatibilidade ou melhor custo operacional."],
        ["Testar cada opção contra todos os requisitos e depois verificar se as duas escolhidas formam juntas uma arquitetura suficiente, sem lacunas.", "Em múltiplas respostas, cada item deve ser válido e o conjunto precisa satisfazer o cenário completo."],
        ["Escolher uma opção de segurança e outra de custo em qualquer cenário.", "Os domínios não determinam automaticamente a resposta; os requisitos do enunciado determinam."]
      ]
    },
    "52": {
      coverage: "Simulado misto: ingestão resiliente",
      stem: "Sensores enviam eventos em rajadas. O endpoint deve responder rapidamente, processar cada evento ao menos uma vez, isolar falhas dos workers e mover mensagens que falham repetidamente para análise. Qual desenho atende com menor operação?",
      answer: 3,
      choices: [
        ["API chama cada worker de forma síncrona e repete indefinidamente.", "Acopla a latência ao processamento e pode causar tempestade de retries."],
        ["Eventos são gravados apenas em memória de uma EC2 com Auto Scaling.", "Memória local não é buffer durável e pode perder eventos na substituição."],
        ["SNS entrega a um único endpoint HTTP sem política de retenção.", "Não fornece o backlog durável e o isolamento de falhas solicitado."],
        ["API desacopla em SQS Standard, workers idempotentes escalam pela fila e uma DLQ recebe falhas após maxReceiveCount.", "A fila absorve rajadas, entrega ao menos uma vez e a DLQ separa mensagens problemáticas para diagnóstico." ]
      ]
    },
    "53": {
      coverage: "Simulado misto: recuperação regional",
      stem: "Uma loja global usa frontend estático, API stateless e banco relacional. O negócio exige recuperação regional testável, RPO de minutos e quer evitar active/active por custo. Qual proposta forma um plano coerente de warm standby?",
      answer: 0,
      choices: [
        ["Replicar conteúdo e dados para a região secundária, manter capacidade mínima implantada por IaC e automatizar escala e mudança de tráfego com testes periódicos.", "O plano combina dados atuais, infraestrutura pronta, automação e validação do procedimento dentro do padrão warm standby."],
        ["Guardar apenas o template de infraestrutura, sem copiar dados.", "IaC acelera reconstrução, mas não atende RPO de minutos sem replicação de dados."],
        ["Usar duas AZs apenas na região primária e chamar isso de DR regional.", "Multi-AZ trata falha zonal, não indisponibilidade da região inteira."],
        ["Executar active/active completo mesmo contra a restrição de custo.", "Pode reduzir RTO, mas ignora o qualificador econômico e não é a melhor resposta do cenário."]
      ]
    }
  };

  Object.entries(questions).forEach(([moduleId, question]) => add(moduleId, question));

  const providedBankQuestions = [
    ["22", {
      coverage: "S3 Transfer Acceleration e multipart upload",
      sourceQuestion: "PDF Part1 Q1",
      providedBank: true,
      stem: "Uma empresa opera sites globais que produzem aproximadamente 500 GB por dia em cada local. Todos têm internet rápida e precisam enviar os dados ao mesmo bucket S3 central o mais depressa possível, com pouca administração e melhor uso de banda. Qual solução é a mais indicada?",
      answer: 1,
      choices: [
        ["Criar um bucket por site e usar Cross-Region Replication em cadeia até o bucket central.", "A replicação exige buckets intermediários, versioning e administração adicional; não é o caminho direto de ingestão pedido."],
        ["Habilitar S3 Transfer Acceleration no bucket central e usar multipart upload nos envios.", "Acceleration usa a rede global da AWS a partir do edge e multipart paraleliza partes, combinação adequada para uploads globais grandes."],
        ["Enviar tudo a volumes EBS e criar snapshots copiados para a região do bucket.", "EBS é armazenamento em bloco zonal e introduz compute, snapshots e etapas desnecessárias."],
        ["Provisionar uma conexão Direct Connect dedicada em cada site exclusivamente para um upload diário.", "Pode oferecer caminho dedicado, mas tem implantação e operação muito maiores e não é a alternativa de menor esforço para sites já bem conectados."]
      ]
    }],
    ["41", {
      coverage: "Consulta ad hoc de logs no S3",
      sourceQuestion: "PDF Part1 Q2",
      providedBank: true,
      stem: "Uma empresa armazena logs JSON de aplicações em um bucket S3. Consultas simples são feitas somente quando ocorre um incidente. A equipe quer obter resultados rapidamente, sem transformar o pipeline existente nem administrar infraestrutura permanente. Qual solução atende melhor?",
      answer: 0,
      choices: [
        ["Consultar os objetos diretamente com Amazon Athena, definindo o schema necessário no catálogo.", "Athena executa SQL sob demanda sobre S3 e evita importar os dados para um serviço persistente."],
        ["Carregar todos os logs continuamente em um cluster OpenSearch superdimensionado.", "OpenSearch pode analisar logs, mas cria ingestão e capacidade contínuas não justificadas por consultas ocasionais simples."],
        ["Migrar os objetos para EFS e executar grep em uma frota EC2.", "Essa mudança adiciona servidores e cópias e abandona a consulta serverless sobre a fonte existente."],
        ["Restaurar os logs para RDS antes de cada incidente.", "Banco relacional e processo de carga geram mais operação e latência do que consulta direta no data lake."]
      ]
    }],
    ["06", {
      coverage: "Bucket policy com aws:PrincipalOrgID",
      sourceQuestion: "PDF Part1 Q3",
      providedBank: true,
      stem: "Relatórios em um bucket S3 central devem ser lidos por usuários e roles de qualquer conta atual ou futura de uma organização AWS, mas nunca por principals externos. A equipe quer evitar a manutenção de uma lista de IDs de conta. Qual controle deve usar?",
      answer: 3,
      choices: [
        ["Uma ACL que concede READ ao grupo AllUsers.", "AllUsers torna o conteúdo público e não reconhece a fronteira da organização."],
        ["Um usuário IAM central cujas chaves são distribuídas às contas-membro.", "Credenciais compartilhadas eliminam atribuição individual e criam alto risco operacional."],
        ["Uma bucket policy atualizada manualmente com cada role criada nas contas.", "Pode restringir o acesso, mas não cumpre o requisito de baixa manutenção para contas futuras."],
        ["Uma bucket policy com condição aws:PrincipalOrgID correspondente à organização.", "A chave global limita o principal à organização e acompanha novas contas sem enumerá-las." ]
      ]
    }],
    ["13", {
      coverage: "S3 gateway endpoint sem internet",
      sourceQuestion: "PDF Part1 Q4",
      providedBank: true,
      stem: "Uma aplicação EC2 em subnets privadas deve acessar um bucket S3 sem internet gateway, NAT Gateway, proxy público ou endereços IP públicos. A empresa também procura uma opção altamente disponível e sem appliances para administrar. Qual solução atende?",
      answer: 2,
      choices: [
        ["Associar uma Elastic IP a cada instância somente durante os uploads.", "Elastic IP exige caminho de internet e contradiz explicitamente a conectividade privada."],
        ["Criar uma NAT instance em uma única AZ com regra para S3.", "Mantém internet/NAT, adiciona appliance e cria possível ponto único de falha."],
        ["Criar um gateway VPC endpoint para S3 e associá-lo às route tables necessárias.", "O endpoint fornece caminho privado ao S3 por rotas gerenciadas, sem NAT ou servidor intermediário."],
        ["Estabelecer VPC peering diretamente com a VPC interna do serviço S3.", "Clientes não criam peering com a VPC do serviço; endpoints são a integração suportada."]
      ]
    }],
    ["24", {
      coverage: "Sistema de arquivos compartilhado entre AZs",
      sourceQuestion: "PDF Part1 Q5",
      providedBank: true,
      stem: "Duas instâncias EC2 em AZs distintas recebem tráfego do mesmo site e salvam documentos em volumes EBS locais. Dependendo da instância escolhida, o usuário enxerga apenas metade dos documentos. A aplicação exige um filesystem Linux compartilhado. Qual correção é a mais apropriada?",
      answer: 1,
      choices: [
        ["Copiar snapshots EBS entre as AZs após cada requisição.", "Snapshots são assíncronos e não oferecem namespace compartilhado nem consistência de acesso simultâneo."],
        ["Migrar os documentos para Amazon EFS e montar o filesystem nas duas instâncias.", "EFS fornece NFS regional compartilhado e permite que ambas as instâncias vejam o mesmo conjunto de arquivos."],
        ["Fixar cada usuário para sempre em uma instância por cookie do ALB.", "Afinidade não unifica dados, falha quando a instância é substituída e não corrige a arquitetura stateful."],
        ["Usar EBS Multi-Attach entre AZs.", "Volumes EBS são zonais e Multi-Attach não cria compartilhamento cross-AZ nesse padrão."]
      ]
    }],
    ["40", {
      coverage: "Transferência física de grande volume",
      sourceQuestion: "PDF Part1 Q6",
      providedBank: true,
      freshnessNote: "O cenário original usa Snowball Edge. A AWS informa que o serviço não está disponível para novos clientes; esta versão deixa explícita a elegibilidade existente. Para projetos atuais, valide as opções vigentes de transferência offline na documentação AWS.",
      stem: "Uma empresa que já é cliente elegível do AWS Snowball Edge precisa migrar 70 TB de um servidor NFS on-premises para S3 o mais rapidamente possível. A conexão disponível não comporta o volume dentro da janela e deve consumir o mínimo de banda. Qual plano atende melhor?",
      answer: 0,
      choices: [
        ["Solicitar dispositivos Snowball Edge, copiar os dados localmente e devolvê-los para importação no S3.", "Para cliente elegível, a transferência física evita o gargalo da WAN e move dezenas de terabytes com pouco consumo de banda."],
        ["Usar DataSync somente pela conexão atual, sem alterar a janela.", "DataSync otimiza a transferência online, mas não elimina a limitação física de banda declarada."],
        ["Habilitar S3 Transfer Acceleration e esperar que ele aumente a capacidade do link local.", "Acceleration melhora o caminho após a entrada na rede AWS, mas não cria banda no acesso do site."],
        ["Criar um File Gateway e manter os 70 TB somente no cache local.", "File Gateway é acesso híbrido contínuo; o cache não substitui a migração integral nem remove a necessidade de upload."]
      ]
    }],
    ["33", {
      coverage: "Fan-out durável com SNS e SQS",
      sourceQuestion: "PDF Part1 Q7",
      providedBank: true,
      stem: "Uma aplicação deve entregar cada mensagem a dezenas de serviços downstream independentes. O volume pode atingir 100 mil mensagens por segundo e cada serviço precisa processar, repetir e escalar no próprio ritmo. Qual arquitetura fornece fan-out e desacoplamento?",
      answer: 2,
      choices: [
        ["Uma única fila SQS com todos os serviços como consumidores concorrentes.", "Cada mensagem será recebida por um dos consumidores, não por todos os sistemas que precisam da cópia."],
        ["Uma chamada HTTP síncrona em série para cada serviço.", "Falha ou lentidão de um destino bloqueia o produtor e amplia acoplamento durante rajadas."],
        ["Um tópico SNS com uma fila SQS dedicada por serviço assinante.", "SNS replica cada publicação e SQS dá buffer, retry e escala independente a cada consumidor."],
        ["Uma tabela RDS consultada por polling contínuo por todos os serviços.", "Isso desloca fan-out para o banco, aumenta contenção e exige coordenação e limpeza customizadas."]
      ]
    }],
    ["19", {
      coverage: "Workers resilientes escalados por fila",
      sourceQuestion: "PDF Part1 Q8",
      providedBank: true,
      stem: "Uma aplicação distribuída possui um coordenador principal e muitos nós EC2 de processamento. A carga varia muito; tarefas não podem se perder se um nó falhar, e a capacidade deve crescer com o trabalho pendente. Qual arquitetura atende com maior resiliência?",
      answer: 3,
      choices: [
        ["O coordenador grava tarefas apenas em seu disco de instância e inicia workers por SSH.", "Disco local e coordenador único deixam tarefas e controle vulneráveis a falha do host."],
        ["Manter número fixo de workers para o pico anual.", "Evita scaling, mas cria grande ociosidade e ainda não garante entrega durável das tarefas."],
        ["Enviar UDP diretamente a cada worker sem confirmação.", "UDP direto não oferece backlog, retry nem reatribuição quando um worker falha."],
        ["Colocar tarefas em SQS e usar Auto Scaling para os workers com métrica relacionada ao backlog.", "A fila preserva trabalho, visibility timeout permite reprocessamento e o ASG ajusta capacidade à demanda." ]
      ]
    }],
    ["40", {
      coverage: "S3 File Gateway e lifecycle",
      sourceQuestion: "PDF Part1 Q9",
      providedBank: true,
      stem: "Um escritório usa SMB para arquivos grandes. Arquivos novos são acessados intensamente por poucos dias e quase nunca após sete dias. A empresa precisa ampliar a capacidade, manter baixa latência para o conjunto ativo e arquivar dados antigos com baixo custo. Qual solução é mais adequada?",
      answer: 1,
      choices: [
        ["DataSync executado uma vez, desligando o compartilhamento SMB imediatamente.", "Uma cópia pontual não preserva o acesso híbrido contínuo nem o cache para dados recentes."],
        ["S3 File Gateway com cache local e lifecycle do bucket para uma classe de arquivo compatível com o SLA de restauração.", "O gateway mantém SMB e cache dos dados ativos; lifecycle reduz custo dos objetos frios conforme retenção e recuperação exigidas."],
        ["EBS io2 conectado diretamente aos computadores do escritório.", "EBS não é um compartilhamento SMB on-premises e depende de compute em uma AZ."],
        ["S3 Standard para sempre e download integral diário para todos os usuários.", "Ignora o padrão frio, aumenta transferências e não oferece o comportamento de cache do gateway."]
      ]
    }],
    ["32", {
      coverage: "Ordenação de pedidos com SQS FIFO",
      sourceQuestion: "PDF Part1 Q10",
      providedBank: true,
      stem: "Pedidos entram por uma API e são processados de forma assíncrona por funções Lambda. Eventos referentes ao mesmo pedido precisam manter ordem, duplicatas devem ser reduzidas e picos não podem sobrecarregar os processadores. Qual integração é a melhor?",
      answer: 0,
      choices: [
        ["API Gateway envia a uma fila SQS FIFO; Lambda consome usando um MessageGroupId adequado e processamento idempotente.", "FIFO preserva a ordem dentro do grupo e deduplica dentro de sua semântica; a fila também absorve rajadas."],
        ["API Gateway invoca várias Lambdas assíncronas sem qualquer buffer.", "Concorrência direta não preserva sequência e oferece menos controle sobre a taxa entregue aos processadores."],
        ["Usar SQS Standard e ordenar apenas pelo horário de chegada ao consumidor.", "Standard pode entregar fora de ordem e novamente; timestamp local não impõe ordenação do broker."],
        ["Gravar cada pedido em EFS e executar polling de diretório.", "Filesystem e polling adicionam coordenação customizada e não oferecem a semântica de fila FIFO gerenciada."]
      ]
    }]
  ];

  providedBankQuestions.forEach(([moduleId, question]) => add(moduleId, question));
})();
