(() => {
  const PT = {
    '01': [
      'Antes de administrar serviços isolados, você precisa entender a lógica comum do Azure. Toda ação feita no portal, no Azure CLI, no PowerShell ou por Bicep chega ao Azure Resource Manager, que autentica a identidade, verifica a autorização e encaminha a operação ao resource provider correto. As ferramentas mudam, mas o plano de controle e o resultado esperado são os mesmos.',
      'Comece sempre localizando o recurso na hierarquia: management group, subscription, resource group e recurso. Essa sequência explica onde RBAC e Policy podem ser herdados, onde custos são agregados e qual ID deve aparecer em um comando. Região e zona de disponibilidade tratam da localização física; não são níveis dessa hierarquia administrativa.',
      'Ao longo do curso, use um método constante: identifique o objeto, o escopo, o estado atual, o estado desejado e a restrição do enunciado. Depois escolha a ferramenta e valide o estado efetivo. Esse método conecta todos os módulos e evita decorar telas do portal sem compreender o que a configuração realmente faz.'
    ],
    '02': [
      'O Microsoft Entra ID é o sistema de identidade que permite ao Azure saber quem está solicitando acesso. Um tenant representa a organização e contém usuários, grupos, aplicativos e outras identidades. A subscription confia em um tenant para autenticação, mas continua sendo uma fronteira distinta de cobrança e gerenciamento de recursos.',
      'Primeiro aprenda a diferença entre usuário interno, convidado B2B, grupo de segurança e grupo Microsoft 365. Depois observe como associação atribuída ou dinâmica altera a administração. Licença habilita recursos de um produto; não concede, por si só, autorização sobre recursos do Azure. Essa autorização será estudada no módulo de RBAC.',
      'Feche o módulo entendendo o ciclo operacional: criar ou convidar a identidade, preencher propriedades confiáveis, agrupá-la, licenciar quando necessário e oferecer recuperação de senha com SSPR. Em ambientes híbridos, password writeback é o elo que leva a nova senha de volta ao Active Directory local.'
    ],
    '03': [
      'Depois de autenticar uma identidade, o Azure precisa decidir o que ela pode fazer. O Azure RBAC responde a essa pergunta combinando três elementos: um principal, uma definição de função e um escopo. A definição lista ações; a atribuição conecta essa definição à identidade no ponto da hierarquia em que a permissão deve começar a valer.',
      'As permissões normalmente se somam e são herdadas para baixo. Por isso, conceder Reader diretamente em um recurso não reduz um Contributor herdado do resource group. Também é essencial separar funções do Entra ID, que administram objetos do diretório, de funções Azure RBAC, que administram recursos e seus planos de dados.',
      'Para diagnosticar um 403, não conceda Owner por tentativa. Identifique a operação negada, descubra se ela pertence ao plano de controle ou de dados, liste atribuições diretas e herdadas e verifique grupos, condições e deny assignments. A resposta correta costuma ser a função mais específica no menor escopo suficiente.'
    ],
    '04': [
      'Governança transforma várias subscriptions e milhares de recursos em um ambiente administrável. Management groups organizam subscriptions; resource groups reúnem recursos com ciclo de vida relacionado; tags acrescentam metadados; locks protegem contra alterações ou exclusões acidentais; Azure Policy avalia se o estado dos recursos respeita regras organizacionais.',
      'Esses controles resolvem problemas diferentes. RBAC limita quem pode agir, Policy limita quais estados são aceitos e locks bloqueiam operações do plano de controle mesmo quando o usuário possui permissão. Budgets e alertas avisam sobre gastos, mas não desligam recursos automaticamente. Quotas, por outro lado, limitam capacidade técnica e podem exigir solicitação de aumento.',
      'Ao mover ou reorganizar recursos, verifique suporte do tipo, dependências, locks, providers registrados e IDs que podem mudar. A progressão correta é definir a hierarquia, aplicar acesso e políticas no escopo adequado, acompanhar conformidade e custo e só então automatizar remediações.'
    ],
    '05': [
      'Uma storage account é a fronteira administrativa que reúne serviços como Blob, Files, Queue e Table. Antes de criar a conta, escolha região, tipo, performance, redundância e, quando necessário, hierarchical namespace. Essas decisões controlam recursos disponíveis, durabilidade, latência, custo e possibilidades futuras de migração.',
      'LRS e ZRS mantêm cópias em uma região; GRS e GZRS adicionam uma réplica assíncrona em outra região. O prefixo RA permite leitura no endpoint secundário. Replicação física protege contra falha de infraestrutura, mas não substitui versionamento, soft delete ou backup contra exclusões e sobrescritas.',
      'Object replication copia blobs de forma assíncrona entre contas para cenários específicos. Não confunda isso com redundância da própria conta nem com failover. Para cada questão, separe quatro necessidades: sobrevivência a falha, acesso de leitura ao secundário, recuperação de erro lógico e distribuição de objetos.'
    ],
    '06': [
      'Depois de criar a storage account, você precisa controlar como clientes chegam ao endpoint e como se autenticam. Acesso público, firewall, service endpoint e private endpoint tratam do caminho de rede; Entra ID com RBAC, SAS e access keys tratam da autorização. Uma configuração de rede correta não concede permissão aos dados.',
      'Prefira identidade e RBAC quando o cliente suporta OAuth. Use SAS para delegar acesso limitado por recurso, ação e tempo; uma stored access policy permite revogação centralizada de SAS de serviço. Access keys concedem poder amplo sobre a conta e exigem rotação cuidadosa, por isso raramente são a primeira escolha.',
      'No diagnóstico, teste DNS, rota e firewall antes da credencial, e depois confirme se a função contém DataActions compatíveis. Private endpoint exige resolução privada coerente; simplesmente criá-lo não impede acesso pelo endpoint público. A solução segura combina caminho privado, bloqueio público quando exigido e autorização mínima.'
    ],
    '07': [
      'Blob Storage guarda objetos não estruturados dentro de containers. Hot, Cool, Cold e Archive representam combinações diferentes entre custo de armazenamento, custo de acesso, permanência mínima e tempo de recuperação. Archive fica offline e precisa ser reidratado, portanto não atende aplicações que exigem leitura imediata.',
      'Lifecycle management automatiza transições e exclusões com base em idade e filtros. A regra reduz custo, mas é executada de forma assíncrona e não funciona como um agendamento de precisão. Antes de arquivar, relacione o tier ao RTO e considere cobranças por recuperação antecipada.',
      'Versioning preserva versões anteriores quando o blob muda; soft delete recupera blobs ou containers excluídos durante a retenção; snapshots registram pontos deliberados. Use essas proteções em conjunto conforme o tipo de erro que deve ser recuperado e aplique lifecycle também às versões antigas para controlar custo.'
    ],
    '08': [
      'Azure Files oferece compartilhamentos gerenciados, geralmente por SMB ou NFS, para aplicações que precisam de semântica de arquivos. Diferentemente de Blob Storage, ele preserva diretórios e operações familiares de file share, sendo adequado a migrações que não podem ser reescritas para uma API de objetos.',
      'No acesso SMB baseado em identidade, existem duas camadas: a função no nível do compartilhamento e as permissões de diretório e arquivo. Passar por uma delas não elimina a outra. Porta 445, DNS, protocolo, método de identidade e ACL devem ser examinados separadamente durante o diagnóstico.',
      'Snapshots e soft delete protegem o compartilhamento, enquanto Azure Backup pode organizar retenção e restauração. Para movimentar dados, Storage Explorer oferece uma interface visual e AzCopy fornece cópia ou sincronização repetível. Em sync, valide direção, filtros e exclusões antes de executar em produção.'
    ],
    '09': [
      'ARM templates e Bicep descrevem o estado desejado da infraestrutura. No JSON, parameters recebem valores, variables reduzem repetição, resources declaram objetos e outputs devolvem resultados. Bicep oferece sintaxe mais concisa, módulos e verificação de tipos, mas é convertido para o mesmo modelo ARM durante a implantação.',
      'Uma implantação declarativa deve ser reutilizável e idempotente. Parâmetros variam entre ambientes; segredos devem vir de mecanismos seguros; dependências só precisam ser explícitas quando o Resource Manager não consegue inferi-las. DependsOn em excesso torna a implantação lenta e serial.',
      'Antes de aplicar, execute validação e what-if no mesmo escopo e com os mesmos parâmetros. O modo incremental não significa que toda propriedade omitida ficará intocada, e o modo complete pode remover recursos ausentes do template. Exportar ou decompilar é apenas o início: o resultado ainda precisa ser refatorado e revisado.'
    ],
    '10': [
      'Uma virtual machine é a combinação de imagem, tamanho, discos, NIC, identidade e configuração de disponibilidade. Comece pela rede e pela região, confirme se a imagem e a família de VM existem no local escolhido e verifique quota. O tamanho determina CPU, memória, recursos temporários e limites de discos e rede.',
      'Resize pode exigir reinicialização ou deallocation. Ao desalocar, o host é liberado, o disco temporário pode perder conteúdo e um IP público dinâmico pode mudar. Escala vertical altera a capacidade de uma instância; escala horizontal, estudada no próximo módulo, altera a quantidade de instâncias.',
      'Para acesso, RDP e SSH dependem de rota, NSG, firewall do sistema operacional e serviço em execução. Bastion evita IP público; Run Command, serial console e boot diagnostics ajudam quando a conectividade normal falha. Diagnostique cada camada antes de abrir portas para a Internet.'
    ],
    '11': [
      'Disponibilidade exige mais de uma instância e a separação correta das falhas. Availability sets distribuem VMs entre fault domains e update domains dentro de uma região. Availability zones são locais físicos separados e protegem contra a perda de um datacenter, desde que a aplicação tenha instâncias e dependências em mais de uma zona.',
      'VM Scale Sets criam uma frota a partir de um modelo consistente. O balanceador distribui conexões; o autoscale muda a quantidade de instâncias usando métricas, limites e cooldown. São responsabilidades complementares, não substitutas.',
      'Projete primeiro o nível de falha que precisa ser tolerado, depois escolha set ou zones, distribua as instâncias e configure health probes. Por fim, defina scale-out e scale-in considerando tempo de inicialização e evitando oscilações. Alterar o modelo do VMSS também exige entender quando instâncias existentes serão atualizadas.'
    ],
    '12': [
      'Managed disks possuem SKU, capacidade, IOPS, throughput e opções de caching. O disco do sistema operacional e os discos de dados são persistentes; o temporary disk não é. Aumentar o managed disk no Azure não expande automaticamente a partição ou o filesystem dentro da VM.',
      'A criptografia do serviço protege discos por padrão. Customer-managed keys usam Disk Encryption Set e Key Vault; encryption at host amplia a proteção no host; Azure Disk Encryption atua dentro do sistema operacional. A questão costuma pedir que você reconheça qual camada atende ao requisito e quais identidades e permissões são necessárias.',
      'Snapshots permitem criar novos discos e fazer recuperação controlada. Movimentos entre resource groups, subscriptions ou regiões dependem do suporte de cada recurso e de suas dependências. Planeje a mudança como um conjunto: VM, NIC, discos, IP, vaults, locks, RBAC e DNS.'
    ],
    '13': [
      'Azure Container Registry guarda imagens; ACI e Container Apps executam containers. O primeiro passo é separar repositório de runtime: AcrPull autoriza a identidade do serviço a baixar a imagem, mas não cria nem dimensiona a aplicação.',
      'ACI é apropriado para execução rápida de containers ou jobs simples sem um orquestrador completo. Containers do mesmo group compartilham host, rede e ciclo de vida. Dados importantes devem ficar fora do filesystem efêmero, em volumes ou serviços externos.',
      'Container Apps acrescenta revisions, ingress e regras de escala. Revision é uma configuração imutável; replica é uma instância em execução. Use pesos de tráfego para testar versões e defina min replicas maior que zero quando o cold start não for aceitável.'
    ],
    '14': [
      'O App Service plan define a região, o sistema operacional, o tamanho e a quantidade de workers usados pelos aplicativos. Scale up muda o SKU e libera capacidade ou recursos; scale out aumenta instâncias. Aplicações e slots no mesmo plan compartilham essa capacidade.',
      'O App Service hospeda código ou containers e fornece domínio padrão. Um custom domain exige validação DNS; TLS exige certificado e binding compatíveis. VNet Integration trata a saída da aplicação para a rede; private endpoint e access restrictions controlam a entrada. Uma opção não substitui a outra.',
      'Deployment slots permitem aquecer e validar uma versão antes do swap. Configurações marcadas como slot settings permanecem no slot; as demais podem trocar. Revise connection strings, autenticação e DNS antes do swap e use o próprio mecanismo de swap para um rollback rápido quando necessário.'
    ],
    '15': [
      'Uma VNet é um espaço IP lógico dividido em subnets. Planeje CIDRs sem sobreposição com outras VNets e com redes locais, lembrando que o Azure reserva endereços em cada subnet. Serviços delegados ou gerenciados podem exigir subnets dedicadas e tamanhos mínimos.',
      'Peering conecta VNets pelo backbone do Azure, mas não cria transitividade automática. Em hub-and-spoke, gateway transit permite que spokes usem o gateway do hub, enquanto UDR e appliances controlam caminhos personalizados. O status Connected não garante fluxo se NSG, rota ou firewall bloquear.',
      'Faça o diagnóstico na ordem: endereço e NIC, effective routes, effective security rules, resolução DNS, listener e firewall do guest. Essa sequência evita alterar várias camadas ao mesmo tempo e transforma um problema genérico de “rede não funciona” em uma causa verificável.'
    ],
    '16': [
      'Network Security Groups filtram tráfego de entrada e saída por prioridade. Números menores vencem, e as regras padrão só são alcançadas depois das regras personalizadas. Se houver NSG na subnet e na NIC, o fluxo precisa ser permitido pelas duas avaliações aplicáveis.',
      'Application Security Groups agrupam NICs por função lógica, como web ou app, e tornam regras mais legíveis. Eles não substituem o NSG: são usados como origem ou destino dentro de uma regra. Service tags representam conjuntos de endereços mantidos pela Microsoft.',
      'Para resolver bloqueios, examine as effective security rules e use IP flow verify com protocolo, IPs e porta reais. Não conclua que uma regra Allow isolada é suficiente; procure uma regra de maior prioridade ou uma associação adicional que ainda negue o pacote.'
    ],
    '17': [
      'O Azure cria system routes para comunicação dentro da VNet, Internet e gateways. User-defined routes sobrescrevem caminhos específicos e apontam para próximos saltos como virtual appliance, virtual network gateway ou Internet. Uma rota pode estar correta na tabela e ainda não ser efetiva se estiver associada à subnet errada.',
      'Public IP é um recurso associado à configuração de frontend ou à NIC conforme o serviço. SKU, alocação, zona e método de saída influenciam o comportamento. Basic Public IP foi aposentado em 2025; para novas soluções, raciocine com Standard. Não confunda IP público de entrada com uma estratégia previsível de outbound; NAT Gateway e regras de saída resolvem necessidades diferentes.',
      'Use Network Watcher next hop e effective routes para descobrir o caminho escolhido. Em appliances, confirme IP forwarding no Azure e no sistema operacional. Depois valide NSGs e o listener do destino, sempre testando o protocolo e a porta realmente usados pela aplicação.'
    ],
    '18': [
      'Azure Bastion fornece RDP ou SSH por uma implantação gerenciada e permite que a VM permaneça sem IP público. Ele resolve acesso administrativo; não é um gateway genérico para tráfego de aplicações. A subnet, o SKU e as regras de rede precisam respeitar os requisitos do serviço.',
      'Service endpoint mantém o endpoint público do serviço PaaS, mas estende a identidade da subnet para que o firewall do serviço aceite aquela origem. Private endpoint cria uma NIC com IP privado na VNet e usa Private Link. Essa diferença muda rota, DNS e exposição pública.',
      'Private endpoint só funciona de forma transparente quando o nome do serviço resolve para o IP privado nos clientes corretos. Planeje private DNS zones, links de VNet e encaminhamento para redes locais. Depois decida separadamente se o acesso público será mantido ou desabilitado.'
    ],
    '19': [
      'Azure DNS hospeda zonas e record sets. Em uma zona pública, o registrador do domínio delega autoridade aos name servers do Azure. Private DNS zones são ligadas a VNets e resolvem nomes internos; o link DNS não cria conectividade entre as redes.',
      'Azure Load Balancer opera em camada 4 e distribui TCP ou UDP usando frontend, backend pool, health probe e regra. Pode ser público ou interno. Basic Load Balancer foi aposentado em 2025, portanto novas soluções devem usar Standard. A probe determina quais backends recebem novas conexões, então porta, protocolo, caminho e firewall precisam concordar.',
      'Na prova AZ-104, concentre a decisão em Azure DNS e Load Balancer. Application Gateway, Front Door e Traffic Manager ajudam a entender por contraste, mas não devem desviar o estudo: escolha Load Balancer quando o requisito é balanceamento regional de camada 4 e investigue probe, regra, NSG e backend ao diagnosticar.'
    ],
    '20': [
      'Azure Monitor recebe sinais de diferentes camadas. Metrics são séries numéricas leves, adequadas a gráficos e alertas quase em tempo real. Logs são registros ricos consultados com KQL. Activity Log mostra eventos do plano de controle da subscription; resource logs descrevem operações internas do serviço.',
      'Diagnostic settings encaminham sinais suportados para destinos como Log Analytics, Storage ou Event Hubs. Para dados do sistema operacional de VMs, Azure Monitor Agent coleta o que uma Data Collection Rule define. Criar apenas o workspace não faz os dados aparecerem.',
      'Comece uma investigação escolhendo a fonte correta, confirme se a coleta estava configurada no momento do incidente e só depois escreva a consulta. Em KQL, filtre cedo por tempo e campos, agregue quando necessário e preserve as colunas que permitem explicar o resultado.'
    ],
    '21': [
      'Uma alert rule combina escopo, sinal, condição e frequência de avaliação. O action group define notificações ou ações reutilizáveis; alert processing rules suprimem ou redirecionam o processamento sem alterar a telemetria que originou o alerta.',
      'Azure Monitor Insights oferece experiências prontas para recursos como VMs, Storage e redes, mas depende de dados e agentes corretos. Network Watcher e Connection Monitor observam conectividade e ajudam a localizar falhas de rota, NSG, DNS ou endpoint.',
      'Projete alertas a partir de um sintoma operacional, não apenas porque uma métrica existe. Ajuste janela, threshold, agregação e severidade para evitar ruído. Depois valide o caminho completo: sinal coletado, regra disparada, processing rule aplicada e action group executado.'
    ],
    '22': [
      'Azure Backup organiza políticas, recovery points e restaurações em vaults. Recovery Services vault protege cargas como VMs e Azure Files; Backup vault atende outros tipos modernos de datasource. O cofre e a carga precisam respeitar requisitos de região, identidade e rede.',
      'A policy define frequência e retenção. Consistência crash-consistent, file-system-consistent ou application-consistent muda o que pode ser recuperado com segurança. Soft delete, imutabilidade e autorização múltipla protegem o próprio backup contra exclusão maliciosa ou acidental.',
      'Backup só está comprovado depois de uma restauração testada. Diferencie restaurar arquivos, discos ou uma VM completa, acompanhe jobs e alertas e mantenha o RPO e o RTO do negócio como critério. Ferramentas antigas do material-fonte servem como contexto, mas o núcleo da prova atual é vault, policy, backup, restore e monitoramento.'
    ],
    '23': [
      'Azure Site Recovery mantém réplicas de uma carga em outro local para continuidade após desastre. Ele não substitui backup: replicação reduz tempo de retomada, enquanto backup preserva pontos históricos para recuperar exclusões, corrupção e estados anteriores.',
      'Antes de habilitar a replicação, mapeie região de destino, rede, storage, tamanho de VM, identidade, extensões e dependências. Recovery plans organizam a sequência de grupos, scripts e ações manuais para aplicações de várias camadas.',
      'Test failover valida a recuperação em uma rede isolada sem comprometer a proteção. Planned e unplanned failover atendem condições diferentes; depois é necessário reprotect antes do failback. A resposta correta considera ordem, perda de dados aceitável e estado da replicação, não apenas o botão de failover.'
    ]
  };

  const COPY = {
    en: {
      lead: summary => `This guided introduction connects the module before you study each lesson. ${summary}`,
      base: text => `Begin with the foundation: ${text}`,
      deepen: text => `Then examine the decision boundaries and operational differences: ${text}`,
      finish: text => `Finally, connect configuration to validation and troubleshooting: ${text}`
    },
    es: {
      lead: summary => `Esta introducción guiada conecta el módulo antes de estudiar cada lección. ${summary}`,
      base: text => `Comienza con la base: ${text}`,
      deepen: text => `Después examina los límites de decisión y las diferencias operativas: ${text}`,
      finish: text => `Por último, conecta la configuración con la validación y el diagnóstico: ${text}`
    }
  };

  const SOURCE_MODULES = {
    '01':[3], '02':[1], '03':[2], '04':[2], '05':[7], '06':[5,7], '07':[7], '08':[7],
    '09':[3], '10':[8], '11':[8], '12':[2,8], '13':[9], '14':[9], '15':[4,5], '16':[4],
    '17':[4,5], '18':[5,6], '19':[4,6], '20':[11], '21':[6,11], '22':[10], '23':[10]
  };

  function localizedNarrative(module, language) {
    const copy = COPY[language];
    const foundation = module.study.filter(lesson => lesson.learningStage === 'foundation');
    const mastery = module.study.filter(lesson => lesson.learningStage === 'mastery');
    const operations = module.study.filter(lesson => lesson.learningStage === 'operations');
    return [
      copy.lead(module.summary),
      copy.base(foundation.slice(0, 2).map(lesson => lesson.text).join(' ')),
      copy.deepen(mastery.slice(0, 2).map(lesson => lesson.text).join(' ')),
      copy.finish((operations[0] || mastery[2] || foundation[2]).text)
    ].filter(text => text.trim());
  }

  function apply(course, language) {
    if (!course || course.__courseNarrative) return;
    for (const module of course.modules || []) {
      module.learningNarrative = language === 'pt' && PT[module.id]
        ? PT[module.id]
        : localizedNarrative(module, language);
      module.sourceCourseModules = SOURCE_MODULES[module.id] || [];
    }
    Object.defineProperty(course, '__courseNarrative', { value:true, enumerable:false });
  }

  window.applyAz104CourseNarrative = () => {
    const translations = window.AZ104_TRANSLATIONS || {};
    for (const language of ['pt', 'en', 'es']) apply(translations[language], language);
  };
})();
