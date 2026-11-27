(() => {
  const course = window.AZ104_TRANSLATIONS?.pt;
  if (!course) return;
  const byId = Object.fromEntries(course.modules.map(module => [module.id, module]));
  const Q = (moduleId, sourceQuestion, q, options, answer, explanation, rationales, coverage, documentation) => {
    byId[moduleId].quiz.push({
      q, options, answer, explanation, rationales, coverage,
      difficulty: 'Banco AZ-104 · cenário revisado', examLevel: true,
      domain: byId[moduleId].domain, providedBank: true,
      sourceQuestion: `Banco Azure Q${sourceQuestion}`,
      source: 'Cenário reescrito a partir do banco fornecido pelo aluno e conferido conceitualmente com Microsoft Learn',
      documentation
    });
  };

  Q('02',59,'Um tenant Microsoft Entra contém usuários internos, convidados e grupos com associação atribuída e dinâmica. Um administrador precisa excluir um grupo, mas a operação está indisponível para o objeto selecionado. Antes de alterar funções administrativas, qual verificação é a mais importante?',[
    'Confirmar o tipo do grupo, a origem de autoridade e se o objeto é sincronizado ou gerenciado na nuvem.',
    'Converter todos os usuários convidados em membros internos.',
    'Atribuir Owner ao administrador no nível da subscription.',
    'Desabilitar o SSPR para impedir alterações concorrentes.'
  ],0,'Objetos sincronizados ou controlados por outro serviço podem ter operações restritas no Entra ID. O diagnóstico começa pelo tipo do objeto e pela origem de autoridade; Azure RBAC da subscription não governa objetos do diretório.',[
    'Correta. Tipo, origem e método de gerenciamento determinam onde o objeto pode ser alterado.',
    'Incorreta. Guest versus member não explica genericamente a indisponibilidade da exclusão.',
    'Incorreta. Owner é função de recursos Azure e não concede administração geral do tenant Entra.',
    'Incorreta. SSPR trata redefinição de senha, não ciclo de vida de grupos.'
  ],'Ciclo de vida e origem de autoridade de usuários e grupos','https://learn.microsoft.com/en-us/entra/fundamentals/how-to-manage-user-profile-info');

  Q('03',154,'User1 recebe Reader diretamente em uma VNet e Network Contributor por meio de um grupo no resource group que contém a VNet. Não há deny assignments. Qual é o acesso efetivo de User1 sobre a VNet?',[
    'Somente Reader, porque a atribuição mais específica substitui a herdada.',
    'Network Contributor mais as permissões de Reader, porque as concessões RBAC aplicáveis são aditivas.',
    'Nenhum acesso, porque funções diferentes no mesmo recurso entram em conflito.',
    'Owner, porque duas atribuições são combinadas em privilégio administrativo total.'
  ],1,'Azure RBAC soma permissões concedidas diretamente e por herança. Reader não reduz Network Contributor. Para limitar o usuário, a atribuição mais ampla precisa ser removida ou receber escopo/principal diferente.',[
    'Incorreta. Uma função menor não nega permissões herdadas.',
    'Correta. As actions permitidas pelas atribuições aplicáveis formam o acesso efetivo.',
    'Incorreta. A coexistência de funções não cancela acesso.',
    'Incorreta. A união contém somente operações presentes nas funções concedidas.'
  ],'Interpretação de role assignments e herança','https://learn.microsoft.com/en-us/azure/role-based-access-control/overview');

  Q('04',1,'Uma empresa mantém VMs de vários departamentos no mesmo resource group. Ela precisa identificar proprietário, centro de custo e ambiente de cada VM sem mover recursos nem alterar a aplicação. Qual solução atende melhor?',[
    'Criar um management group para cada departamento e mover as VMs.',
    'Aplicar tags padronizadas Department, CostCenter e Environment às VMs.',
    'Criar uma subscription por VM.',
    'Gravar o nome do departamento no disco do sistema operacional.'
  ],1,'Tags classificam recursos individualmente e podem ser usadas em inventário, automação e análise de custos. Management groups contêm subscriptions, não VMs, e mover recursos não é necessário para o requisito.',[
    'Incorreta. Management groups organizam subscriptions.',
    'Correta. Tags associam metadados sem alterar ciclo de vida ou localização.',
    'Incorreta. A granularidade cria sobrecarga e não é necessária.',
    'Incorreta. Configuração no guest não fornece classificação ARM confiável.'
  ],'Tags e organização de custos','https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources');

  Q('05',4,'Uma aplicação exige cópias em uma região secundária e precisa continuar realizando leituras nessa região antes de qualquer account failover. Qual opção de redundância deve ser escolhida?',[
    'LRS', 'ZRS', 'GRS', 'RA-GRS ou RA-GZRS, conforme a necessidade de resiliência zonal no primário'
  ],3,'GRS e GZRS mantêm réplica geográfica, mas somente as variantes RA expõem endpoint secundário de leitura. GZRS também distribui o primário entre zonas; a escolha final depende desse requisito adicional.',[
    'Incorreta. LRS não protege falha zonal ou regional.',
    'Incorreta. ZRS cobre zonas da região primária, sem réplica regional.',
    'Incorreta. GRS replica geograficamente, porém não habilita leitura do secundário antes do failover.',
    'Correta. Read-access é o mecanismo explícito exigido pelo cenário.'
  ],'Redundância geográfica com acesso de leitura','https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy');

  Q('06',74,'Centenas de service SAS foram distribuídas para um container. A organização precisa conseguir revogar todos esses tokens como grupo sem regenerar imediatamente a account key. Como os próximos tokens devem ser emitidos?',[
    'Como account SAS sem data de expiração.',
    'Como service SAS associadas a uma stored access policy do container.',
    'Com a account key incluída no cabeçalho da aplicação.',
    'Como URLs anônimas de Blob Storage.'
  ],1,'Stored access policy centraliza permissões e validade de service SAS vinculadas. Alterar ou remover a policy revoga o grupo de tokens. SAS ad hoc não oferece esse ponto de controle.',[
    'Incorreta. Amplia escopo e torna a exposição duradoura.',
    'Correta. A policy fornece controle de revogação central.',
    'Incorreta. A account key é segredo de alto privilégio.',
    'Incorreta. Acesso anônimo remove identidade e não atende revogação controlada.'
  ],'Stored access policy e revogação de SAS','https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy');

  Q('07',130,'Um usuário possui Contributor na storage account, mas recebe 403 ao listar blobs usando autenticação Microsoft Entra. Public network access e conectividade estão corretos. Qual mudança é a mais adequada?',[
    'Habilitar anonymous access no container.',
    'Atribuir Storage Blob Data Reader ou outra data role mínima no container necessário.',
    'Regenerar as duas access keys.',
    'Adicionar um resource lock ReadOnly à conta.'
  ],1,'Contributor concede operações do management plane, não necessariamente dataActions de Blob. Uma função de dados no menor escopo resolve a autorização sem tornar o conteúdo público.',[
    'Incorreta. Expor o container não é correção de RBAC.',
    'Correta. A função contém a dataAction de leitura.',
    'Incorreta. OAuth não depende da rotação das account keys.',
    'Incorreta. ReadOnly pode bloquear gestão e não concede leitura de blobs.'
  ],'Management plane versus data-plane RBAC de Blob','https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access');

  Q('08',205,'Uma cópia recorrente de diretórios para Azure Files precisa ser executada por script, com filtros, paralelismo, logs e possibilidade de retomada. Qual ferramenta é a melhor escolha?',[
    'AzCopy', 'Azure DNS', 'Azure Policy', 'Network Watcher'
  ],0,'AzCopy é a ferramenta de linha de comando otimizada para transferências Azure Storage e mantém logs e jobs. Storage Explorer é útil como GUI, mas não é a melhor opção para automação recorrente.',[
    'Correta. Atende automação e transferência em escala.',
    'Incorreta. DNS resolve nomes e não copia dados.',
    'Incorreta. Policy avalia configuração de recursos.',
    'Incorreta. Network Watcher diagnostica rede.'
  ],'AzCopy para movimentação automatizada','https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10');

  Q('09',13,'Um template Bicep cria VMs em vários ambientes. A senha administrativa não pode aparecer no repositório, no arquivo de parâmetros nem em outputs. Qual desenho atende ao requisito?',[
    'Usar uma variável Bicep contendo a senha em Base64.',
    'Usar parâmetro seguro alimentado por referência protegida ao Key Vault e não publicar o valor em outputs.',
    'Adicionar a senha aos tags do deployment.',
    'Gerar a senha em um output para o pipeline consumi-la.'
  ],1,'Parâmetro seguro reduz exposição no deployment, e a referência ao Key Vault evita gravar o segredo no arquivo. Base64 não é criptografia e outputs podem expor valores.',[
    'Incorreta. Base64 é codificação reversível e continua no código.',
    'Correta. O segredo permanece no cofre e não é publicado.',
    'Incorreta. Tags são visíveis e inadequadas para segredos.',
    'Incorreta. Outputs sensíveis criam vazamento.'
  ],'Segredos em ARM/Bicep e Key Vault','https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/key-vault-parameter');

  Q('10',8,'Uma VM em um availability set precisa ser redimensionada para uma SKU indisponível no cluster atual. A operação retorna allocation failure. Qual procedimento é mais provável de disponibilizar outra capacidade, aceitando downtime?',[
    'Desalocar todas as VMs do availability set, redimensionar a VM necessária e iniciar novamente o conjunto.',
    'Adicionar uma NSG à NIC da VM.',
    'Criar uma tag com o nome da SKU.',
    'Reiniciar somente o serviço da aplicação dentro do guest.'
  ],0,'VMs de um availability set podem precisar ser desalocadas juntas para que a plataforma encontre capacidade compatível. O procedimento deve considerar downtime, temporary disks e endereços dinâmicos.',[
    'Correta. A desalocação permite nova alocação do conjunto em capacidade compatível.',
    'Incorreta. NSG não influencia SKU ou cluster.',
    'Incorreta. Tag não altera compute.',
    'Incorreta. Reinício do processo não muda a alocação física.'
  ],'Resize, desalocação e availability set','https://learn.microsoft.com/en-us/azure/virtual-machines/resize-vm');

  Q('11',190,'Duas instâncias de uma aplicação precisam reduzir indisponibilidade durante manutenção planejada e falha de hardware dentro da região. A solução usa Availability Set. O que precisa ser verdadeiro para o benefício existir?',[
    'As duas VMs devem participar do set desde a criação e a aplicação deve distribuir tráfego entre instâncias.',
    'Uma única VM deve receber dois public IPs.',
    'As VMs devem estar em subscriptions diferentes.',
    'O Availability Set deve armazenar uma cópia do banco da aplicação.'
  ],0,'Availability Set distribui VMs entre fault/update domains; ele não replica aplicação nem balanceia tráfego. São necessárias múltiplas instâncias e distribuição de requisições.',[
    'Correta. Usa o mecanismo nos dois lados: placement e aplicação multi-instância.',
    'Incorreta. Dois IPs não criam redundância de compute.',
    'Incorreta. Subscription não é domínio físico de disponibilidade.',
    'Incorreta. Availability Set não é storage ou banco.'
  ],'Fault domains e update domains','https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview');

  Q('12',247,'Compliance exige customer-managed key para managed disks e proteção do temporary disk e cache no host. Qual combinação atende às duas camadas?',[
    'Disk Encryption Set com CMK e encryption at host em VM/SKU compatível.',
    'Somente TLS 1.2 na aplicação.',
    'Storage Blob Data Reader no disco.',
    'Snapshot incremental e public IP Standard.'
  ],0,'Disk Encryption Set associa CMK à criptografia server-side dos managed disks. Encryption at host estende proteção a cache e temporary disk no host em cenários suportados.',[
    'Correta. Cada mecanismo cobre uma camada exigida.',
    'Incorreta. TLS protege dados em trânsito.',
    'Incorreta. Função de Blob não configura criptografia de managed disk.',
    'Incorreta. Snapshot e IP não atendem propriedade ou camada da chave.'
  ],'CMK para discos e encryption at host','https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption');

  Q('13',270,'Uma aplicação containerizada simples precisa executar como serviço gerenciado, receber ingress HTTP, manter revisões e dividir 10% do tráfego para uma nova versão. Qual serviço corresponde ao mecanismo?',[
    'Azure Container Instances com restart policy Never.',
    'Azure Container Apps em multiple revision mode com pesos de tráfego.',
    'Azure Container Registry sem runtime.',
    'Uma storage account com static website.'
  ],1,'Container Apps oferece revisions, ingress e traffic splitting. ACI executa container groups, mas não oferece o mesmo modelo de revisões e distribuição de tráfego.',[
    'Incorreta. ACI é apropriado a execução simples, não canary por revisions.',
    'Correta. Multiple revisions e pesos implementam o canary.',
    'Incorreta. ACR armazena imagens e não as publica como aplicação.',
    'Incorreta. Static website não executa o container.'
  ],'Container Apps revisions e traffic splitting','https://learn.microsoft.com/en-us/azure/container-apps/revisions');

  Q('14',295,'A opção de criar deployment slot não aparece para uma web app em um App Service Plan de camada sem suporte. O que deve ser feito antes de criar o slot?',[
    'Escalar o App Service Plan para uma camada que suporte deployment slots.',
    'Criar uma segunda subscription.',
    'Adicionar um NSG ao resource group.',
    'Converter a aplicação em Azure DNS zone.'
  ],0,'Deployment slots dependem da camada do App Service Plan. O scale up altera capacidades do plano; mudanças de subscription, NSG ou DNS não habilitam o recurso.',[
    'Correta. O recurso é condicionado à SKU do plano.',
    'Incorreta. Subscription adicional não altera o tier.',
    'Incorreta. NSG não habilita slots.',
    'Incorreta. DNS é serviço diferente.'
  ],'App Service deployment slots e tiers','https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots');

  Q('15',48,'SpokeA e SpokeC possuem peering somente com HubB. Sem NVA, gateway transit ou peering direto, uma VM de SpokeA consegue alcançar uma VM de SpokeC usando apenas esses peerings?',[
    'Sim, porque peering é transitivo por padrão.',
    'Não, porque VNet peering não fornece transitividade entre spokes.',
    'Sim, desde que as duas VMs tenham a mesma tag.',
    'Não, porque VNets pareadas sempre precisam de public IP.'
  ],1,'Peering conecta diretamente os dois pares configurados. Hub-spoke precisa de roteamento explícito por appliance/gateway ou peering direto para comunicação spoke-to-spoke.',[
    'Incorreta. A não transitividade é propriedade central.',
    'Correta. Não há relação de roteamento A↔C no desenho fornecido.',
    'Incorreta. Tags não criam rota.',
    'Incorreta. Peering usa endereços privados.'
  ],'Não transitividade do VNet peering','https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview');

  Q('16',558,'Uma NIC possui NSG com Allow TCP 443, mas a subnet possui NSG com Deny TCP 443 de prioridade efetiva. Qual será o resultado para uma nova conexão de entrada?',[
    'Permitida, porque a NIC é mais específica.',
    'Negada, porque o fluxo precisa ser permitido pelos NSGs aplicáveis da subnet e da NIC.',
    'Permitida, porque NSGs são stateless.',
    'Negada somente se a VM não tiver managed identity.'
  ],1,'NSGs em subnet e NIC são combinados; um Allow em uma camada não supera Deny na outra. As regras são stateful, mas isso afeta o retorno de fluxo estabelecido, não cria precedência da NIC.',[
    'Incorreta. Especificidade da associação não cancela Deny aplicável.',
    'Correta. Os dois níveis precisam permitir a tupla.',
    'Incorreta. NSGs são stateful.',
    'Incorreta. Managed identity não participa da filtragem de pacotes.'
  ],'NSG em subnet e NIC','https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works');

  Q('17',407,'Todas as subnets de workload devem enviar tráfego de Internet para uma NVA de inspeção. Qual configuração é essencial nas route tables dessas subnets?',[
    'Uma rota 0.0.0.0/0 com next hop Virtual appliance apontando para o IP privado da NVA.',
    'Uma regra NSG de entrada usando a tag Storage.',
    'Um CNAME para o public IP da NVA.',
    'Uma role assignment Reader para cada VM.'
  ],0,'A UDR padrão substitui a system route para Internet e entrega o fluxo à appliance. A NVA também precisa de IP forwarding e roteamento no guest, mas esses requisitos não são expressos por NSG, DNS ou RBAC.',[
    'Correta. Define o next hop de egress para todos os destinos não mais específicos.',
    'Incorreta. NSG filtra; não escolhe next hop.',
    'Incorreta. DNS não modifica tabela de rotas.',
    'Incorreta. RBAC controla administração, não encaminhamento.'
  ],'UDR padrão e virtual appliance','https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview');

  Q('18',60,'Uma aplicação on-premises conectada por VPN precisa acessar Blob Storage exclusivamente por endereço privado. Qual solução atende rede e resolução de nomes?',[
    'Service endpoint na subnet on-premises.',
    'Private endpoint para o subrecurso blob e resolução híbrida da private DNS zone correspondente.',
    'Public endpoint com anonymous access.',
    'Somente uma service tag Storage no NSG.'
  ],1,'Private Endpoint fornece NIC/IP privado para o subrecurso. O cliente híbrido precisa resolver o FQDN para esse endereço por forwarding ou Azure DNS Private Resolver. Service endpoint representa subnets Azure, não clientes locais.',[
    'Incorreta. Service endpoint não é configurado em rede on-premises.',
    'Correta. Atende caminho privado e DNS.',
    'Incorreta. Expõe dados e usa caminho público.',
    'Incorreta. Service tag representa prefixos em regra; não cria endpoint.'
  ],'Private Endpoint e DNS híbrido','https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns');

  Q('19',109,'Uma public Azure DNS zone foi criada e contém registros corretos, mas a Internet continua consultando o provedor DNS antigo. Qual ação falta?',[
    'Delegar o domínio na zona pai para os name servers atribuídos à Azure DNS zone.',
    'Adicionar a service tag AzureLoadBalancer.',
    'Criar uma managed identity para cada registro.',
    'Habilitar autoregistration em uma VNet.'
  ],0,'A zona só se torna autoritativa quando o domínio pai publica os NS fornecidos pelo Azure. Autoregistration pertence a private DNS zones e não altera a delegação pública.',[
    'Correta. A delegação direciona consultas à zona Azure.',
    'Incorreta. Service tags pertencem a regras de rede.',
    'Incorreta. Registros DNS não precisam de identidade por objeto.',
    'Incorreta. Autoregistration é mecanismo privado.'
  ],'Delegação de public Azure DNS zone','https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns');

  Q('20',86,'Um workspace contém a tabela Event. A equipe precisa contar eventos de erro por computador em janelas de cinco minutos. Qual consulta expressa corretamente a análise?',[
    'Event | where EventLevelName == "Error" | summarize count() by Computer, bin(TimeGenerated, 5m)',
    'Event | delete where EventLevelName == "Error"',
    'ActivityLog | resize Computer',
    'Metrics | assign role Contributor'
  ],0,'KQL filtra as linhas e agrega por dimensão e janela temporal com summarize e bin. As outras opções misturam operações inexistentes ou planos administrativos.',[
    'Correta. Produz contagem temporal por computador.',
    'Incorreta. KQL de consulta não usa esse delete para corrigir eventos.',
    'Incorreta. Não é sintaxe nem fonte adequada.',
    'Incorreta. Role assignment não analisa telemetria.'
  ],'KQL com where, summarize e bin','https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries');

  Q('21',576,'Uma regra de alerta deve executar uma Azure Function quando uma VM ficar indisponível. Qual componente liga a regra ao receptor?',[
    'Action Group com a Azure Function configurada como receiver.',
    'Availability Set da VM.',
    'Stored access policy.',
    'Private DNS autoregistration.'
  ],0,'Action Groups contêm canais e ações reutilizáveis acionados por alert rules. Availability Set trata placement, e os demais mecanismos não fazem roteamento de alerta.',[
    'Correta. É o mecanismo de notificação/automação do Azure Monitor.',
    'Incorreta. Não executa ações de alerta.',
    'Incorreta. Controla SAS de Storage.',
    'Incorreta. Registra nomes privados.'
  ],'Alert rules e Action Groups','https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups');

  Q('22',183,'Um Recovery Services vault de laboratório contém duas VMs protegidas. A tentativa de excluir o vault falha. Qual sequência administrativa é necessária?',[
    'Parar proteção e tratar os dados de backup conforme a política, remover itens/soft-deleted dependencies e somente então excluir o vault.',
    'Adicionar um lock CanNotDelete ao vault e repetir.',
    'Mover o vault para outra região.',
    'Excluir somente o resource group sem verificar itens protegidos.'
  ],0,'Vaults não podem ser excluídos enquanto mantêm protected items ou dependências de proteção. Soft delete e immutability também precisam ser respeitados; a sequência deve ser deliberada para não perder recuperação necessária.',[
    'Correta. Remove dependências no ciclo suportado.',
    'Incorreta. O lock aumenta o bloqueio de exclusão.',
    'Incorreta. Movimento regional não resolve itens protegidos.',
    'Incorreta. A exclusão continuará bloqueada ou causará risco operacional.'
  ],'Dependências para exclusão de Recovery Services vault','https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault');

  Q('23',394,'A equipe precisa testar o failover de uma VM protegida por Site Recovery sem interromper produção nem mudar o tráfego dos usuários. Qual operação deve executar?',[
    'Test failover para uma VNet isolada, seguido de validação e cleanup test failover.',
    'Unplanned failover e commit imediato.',
    'Excluir a replicação e restaurar do backup.',
    'Reprotect antes de criar qualquer VM de teste.'
  ],0,'Test failover cria a VM de validação em rede escolhida sem mudar a proteção normal. O cleanup encerra o exercício. Commit e reprotect pertencem ao fluxo de failover real.',[
    'Correta. É o exercício de DR sem impacto pretendido.',
    'Incorreta. Altera o ambiente ativo e aceita possível perda.',
    'Incorreta. Remove o mecanismo que está sendo testado.',
    'Incorreta. Reprotect ocorre depois de failover confirmado.'
  ],'ASR test failover e cleanup','https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-dr-drill');

  for (const module of course.modules) {
    module.azureBankReferences = module.quiz
      .filter(question => question.providedBank && question.sourceQuestion?.startsWith('Banco Azure'))
      .map(question => Number(question.sourceQuestion.match(/\d+$/)?.[0]))
      .filter(Number.isFinite);
  }
})();
