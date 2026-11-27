(() => {
  const add=window.addAZ104ExamStyleQuestions;if(!add)return;
  const visual=(src,alt,caption)=>({src:`assets/az104-question-images/${src}`,alt,caption});

  add([
    {
      moduleId:'03',format:'hot-area',
      visual:visual('rbac-hot-area-source.png','Diagrama de recursos Azure e área de respostas com seletores de função RBAC','Exhibit adaptado do banco fornecido. Examine os escopos e complete cada dropdown.'),
      q:'Você precisa permitir que Admin1 altere a configuração de backend pool do LB1 e o health probe do LB2. Admin1 não deve receber permissão para atribuir funções nem administrar recursos fora dos load balancers. Selecione a atribuição de menor privilégio para cada tarefa.',
      options:['Reader no recurso','Network Contributor no recurso','Network Contributor em RG1','Owner no recurso'],answer:1,
      rationales:['Reader permite inspecionar, mas não alterar a configuração de rede.','Network Contributor no load balancer concede as ações de rede necessárias no menor escopo.','Network Contributor no resource group alcançaria outros recursos e ampliaria o escopo.','Owner inclui gerenciamento de acesso e viola o menor privilégio.'],
      interaction:{type:'dropdown',typeLabel:'Hot area · dropdowns',heading:'Área de resposta',instruction:'Escolha uma função para cada load balancer.',rows:['Alterar o backend pool do LB1','Alterar o health probe do LB2'],choices:['Reader no recurso','Network Contributor no recurso','Network Contributor em RG1','Owner no recurso'],answers:[1,1],rationales:['Backend pools são configuração do recurso de rede; Network Contributor aplicado diretamente ao LB1 é suficiente.','Health probes também pertencem à configuração do load balancer; a mesma função no escopo do LB2 evita alcance desnecessário.']},
      explanation:'As duas operações são alterações do plano de controle de recursos de rede. Network Contributor no próprio load balancer satisfaz cada tarefa sem conceder RBAC nem alcançar todo o resource group.',
      coverage:'RBAC, menor privilégio, escopo de recurso e Network Contributor',documentation:'https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/networking',
      sourceQuestion:'Banco Azure fornecido — exhibit RBAC com dropdowns'
    },
    {
      moduleId:'04',format:'yes-no-matrix',
      visual:visual('governance-tables-source.png','Tabelas de usuários, grupos, funções e recursos distribuídos em resource groups','Exhibit adaptado do banco fornecido. Use as tabelas para avaliar a herança das atribuições.'),
      q:'Com base no exhibit, avalie cada afirmação considerando somente as atribuições RBAC mostradas e a herança de escopo. Selecione Sim quando a ação é autorizada e Não quando não é.',
      options:['Sim','Não','Depende de uma Policy','Depende de um lock'],answer:0,
      rationales:['Sim é correto quando uma função aplicável e herdada contém a ação necessária.','Não é correto quando nenhuma atribuição aplicável concede a ação no escopo.','Azure Policy avalia conformidade, mas não concede permissões RBAC ao usuário.','Resource lock restringe alterações; não cria autorização para executá-las.'],
      interaction:{type:'matrix',typeLabel:'Matriz Sim/Não',heading:'Área de resposta',instruction:'Marque Sim ou Não em todas as linhas.',rows:['User1 pode redimensionar VM1.','User2 pode criar uma nova storage account em RG1.','User3 pode atribuir a função Owner a User1 no RG3.'],choices:['Sim','Não'],answers:[0,1,0],rationales:['A associação e o escopo aplicável concedem a User1 permissão de gerenciamento da VM1.','As funções aplicáveis a User2 não incluem a criação de storage accounts em RG1.','A função aplicável a User3 contém Microsoft.Authorization/roleAssignments/write no escopo de RG3.']},
      explanation:'RBAC é aditivo e herdado: some as atribuições diretas e por grupo que alcançam o recurso. Reader não cria recursos; Contributor administra recursos, mas não gerencia acesso; Owner e User Access Administrator podem criar role assignments.',
      coverage:'Herança RBAC, associação a grupos, Contributor, Owner e escopo',documentation:'https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview',
      sourceQuestion:'Banco Azure fornecido — matriz de herança RBAC'
    },
    {
      moduleId:'09',format:'yes-no-matrix',
      visual:visual('arm-template-source.png','Trecho de um template ARM com duas máquinas virtuais, zonas e referências de interfaces de rede','Exhibit adaptado do banco fornecido. Leia as propriedades zones e networkProfile antes de responder.'),
      q:'O template ARM do exhibit será implantado com os parâmetros válidos. Avalie o estado resultante de cada recurso.',
      options:['Sim','Não','Somente após redeploy','Somente com availability set'],answer:0,
      rationales:['Sim se a propriedade explícita do template produz o estado descrito.','Não se o valor ou a referência no JSON contradiz a afirmação.','Redeploy não muda uma propriedade declarada sem alterar o template ou os parâmetros.','Availability set é uma construção distinta de availability zone.'],
      interaction:{type:'matrix',typeLabel:'ARM · matriz Sim/Não',heading:'Área de resposta',instruction:'Responda com base somente no JSON exibido.',rows:['VM1 será implantada na zona de disponibilidade 1.','VM2 será implantada na zona de disponibilidade 2.','VM1 e VM2 usarão a mesma interface de rede.'],choices:['Sim','Não'],answers:[0,0,1],rationales:['O array zones de VM1 contém o valor 1.','O array zones de VM2 contém o valor 2.','Cada networkProfile referencia um resourceId diferente: VM1-NI e VM2-NI.']},
      explanation:'Em questões de template, leia a propriedade efetiva, não suponha defaults. zones define a zona da VM; networkProfile.networkInterfaces.id identifica a NIC associada a cada máquina.',
      coverage:'Leitura de ARM template, availability zones, resourceId e dependências',documentation:'https://learn.microsoft.com/en-us/azure/virtual-machines/windows/template-description',
      sourceQuestion:'Banco Azure fornecido — exhibit de ARM template'
    },
    {
      moduleId:'18',format:'matching',
      q:'Uma organização está desenhando conectividade privada para quatro requisitos independentes. Associe cada requisito ao recurso que o atende mais diretamente. Cada opção pode ser usada uma vez.',
      options:['Private Endpoint','VNet Integration','Service Endpoint','Azure DNS Private Resolver'],answer:0,
      rationales:['Private Endpoint fornece uma NIC/IP privado para entrada em um serviço PaaS.','VNet Integration dá saída de um App Service para recursos alcançáveis pela VNet.','Service Endpoint identifica a subnet ao acessar o endpoint público de um serviço compatível.','Private Resolver oferece endpoints gerenciados para resolução DNS híbrida.'],
      interaction:{type:'matching',typeLabel:'Associação',heading:'Associe os requisitos',instruction:'Escolha o recurso mais direto; use cada opção uma vez.',rows:['Entrada privada em uma storage account por um IP da VNet.','Saída de um App Service para uma VM na VNet.','Restringir Storage ao acesso de uma subnet mantendo o endpoint público.','Resolver zonas privadas do Azure a partir da rede on-premises sem DNS forwarder em VM.'],choices:['Private Endpoint','VNet Integration','Service Endpoint','Azure DNS Private Resolver'],answers:[0,1,2,3],rationales:['Private Link coloca um endpoint de rede privado do subrecurso storage na VNet.','Regional VNet Integration conecta o fluxo de saída do aplicativo à VNet.','Service Endpoint preserva o endpoint público e permite filtrar pela identidade da subnet.','Private Resolver fornece inbound/outbound endpoints e rulesets sem administrar VMs DNS.']},
      explanation:'A prova mistura mecanismos com nomes próximos. Separe direção do tráfego, endereço de destino e efeito no DNS: Private Endpoint é entrada privada no PaaS; VNet Integration é saída do App Service; Service Endpoint não cria IP privado; Private Resolver soluciona o encaminhamento DNS híbrido.',
      coverage:'Private Endpoint, VNet Integration, Service Endpoint e DNS Private Resolver',documentation:'https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview',
      sourceQuestion:'Questão autoral calibrada ao formato interativo AZ-104'
    },
    {
      moduleId:'20',format:'matching',
      q:'Associe cada necessidade operacional ao mecanismo principal do Azure Monitor. Considere que os recursos já existem e que você deve evitar componentes adicionais.',
      options:['Azure Monitor Agent com DCR','Diagnostic settings','Action group','Log Analytics workspace'],answer:0,
      rationales:['AMA e DCR controlam a coleta de dados do sistema operacional convidado.','Diagnostic settings encaminham platform logs e metrics de um recurso.','Action group define destinatários e ações executadas por uma regra de alerta.','Workspace armazena e consulta logs, mas não define sozinho o que o agente coleta.'],
      interaction:{type:'matching',typeLabel:'Associação',heading:'Complete a solução',instruction:'Selecione o mecanismo principal para cada necessidade.',rows:['Coletar eventos e contadores do sistema operacional de VMs selecionadas.','Enviar resource logs de um Key Vault para um destino central.','Notificar e executar um webhook quando uma alert rule disparar.','Executar consultas KQL sobre logs centralizados.'],choices:['Azure Monitor Agent com DCR','Diagnostic settings','Action group','Log Analytics workspace'],answers:[0,1,2,3],rationales:['A Data Collection Rule seleciona fontes, transformações e destinos usados pelo AMA.','Diagnostic settings são configuradas no recurso para rotear logs e métricas de plataforma.','A alert rule referencia um action group para definir o que acontece após o disparo.','KQL consulta tabelas armazenadas em um Log Analytics workspace.']},
      explanation:'DCR, diagnostic settings e action groups atuam em estágios diferentes. DCR coleta guest data; diagnostic settings exportam telemetry de plataforma; action group reage ao alerta; workspace persiste e oferece consulta.',
      coverage:'Azure Monitor Agent, DCR, diagnostic settings, action groups e KQL',documentation:'https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview',
      sourceQuestion:'Questão autoral calibrada ao formato interativo AZ-104'
    },
    {
      moduleId:'22',format:'ordering',
      q:'Uma Recovery Services vault já existe. Organize a implantação de Azure Backup para uma VM de produção de modo que a proteção seja configurada, testada e evidenciada antes de uma mudança de alto risco.',
      options:['Validar suporte e dependências','Definir policy e habilitar backup','Executar backup on-demand','Validar recovery point e realizar test restore'],answer:0,
      rationales:['Pré-requisitos evitam iniciar uma configuração incompatível.','A policy estabelece frequência e retenção antes de proteger a VM.','O backup on-demand produz um ponto verificável sem aguardar o agendamento.','A restauração de teste confirma recuperabilidade, não apenas job success.'],
      interaction:{type:'ordering',typeLabel:'Ordenação',heading:'Ordene o procedimento',instruction:'Associe cada posição à etapa correta.',rows:['1ª etapa','2ª etapa','3ª etapa','4ª etapa'],choices:['Validar suporte e dependências','Definir policy e habilitar backup','Executar backup on-demand','Validar recovery point e realizar test restore'],answers:[0,1,2,3],rationales:['Comece confirmando região, vault, permissões e compatibilidade da workload.','Aplique a política adequada e habilite a proteção da VM.','Force o primeiro recovery point e acompanhe o job até a conclusão.','Por fim, valide o ponto e a restauração isolada com evidência operacional.']},
      explanation:'Backup só está operacionalmente comprovado quando o recovery point pode ser restaurado. A sequência reduz o risco de descobrir uma incompatibilidade ou falha de recuperação após a mudança.',
      coverage:'Azure Backup, policy, backup on-demand, recovery point e test restore',documentation:'https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare',
      sourceQuestion:'Questão autoral calibrada ao formato interativo AZ-104'
    }
  ].map(question=>({...question,source:'Questão interativa autoral calibrada ao blueprint AZ-104 e à documentação Microsoft Learn'})));
})();
