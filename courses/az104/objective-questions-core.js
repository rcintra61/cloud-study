(() => {
  const course = window.AZ104_TRANSLATIONS?.pt;
  const objectives = Object.fromEntries((window.AZ104_OFFICIAL_OBJECTIVES || []).map(item => [item.id, item]));
  if (!course) return;
  const distractorRules = [
    [/Owner|Global Administrator/i,'Amplia privilégio administrativo, mas não configura o mecanismo técnico solicitado e viola least privilege.'],
    [/Contributor/i,'É uma concessão do plano de controle; não substitui a configuração nem garante dataActions do serviço.'],
    [/NSG|security group/i,'NSG filtra fluxos de rede e não cria identidades, dados, políticas de retenção ou recursos de aplicação.'],
    [/SAS/i,'SAS delega operações de Storage por tempo e escopo; não administra recursos ARM nem substitui o mecanismo pedido.'],
    [/account key|access key|keys/i,'A chave concede amplo acesso ao Storage e não resolve governança, rede ou proteção lógica; distribuí-la aumenta risco.'],
    [/anonymous|públic[ao]|public access/i,'Exposição anônima remove controle de identidade e contraria o requisito de acesso restrito.'],
    [/lock|CanNotDelete|ReadOnly/i,'Resource lock limita mutações no plano de controle; não configura dados, identidade, custo ou conectividade.'],
    [/budget/i,'Budget monitora gasto e notifica, mas não altera recursos nem bloqueia consumo automaticamente.'],
    [/tag/i,'Tag é metadado de organização/custo; não concede acesso nem muda comportamento do serviço.'],
    [/Policy|policy|deny|audit/i,'Azure Policy avalia estado de recursos ARM; ela não substitui autenticação, movimentação de dados ou configuração interna do workload.'],
    [/DNS|CNAME|A record|TTL/i,'DNS resolve nomes; não cria o endpoint, autoriza o principal ou corrige a saúde do backend.'],
    [/RA-GRS/i,'RA-GRS acrescenta leitura da réplica geográfica, mas é desnecessário quando o requisito pede somente tolerância síncrona a falha de zona na região primária.'],
    [/\bGRS\b/i,'GRS replica assincronamente para outra região e não mantém a disponibilidade síncrona entre zonas exigida no cenário.'],
    [/\bZRS\b/i,'ZRS protege contra falha de zona na região primária, mas não cria uma cópia regional para desastre geográfico.'],
    [/\bLRS\b/i,'LRS mantém cópias em um único datacenter e não sobrevive à indisponibilidade de uma availability zone inteira.'],
    [/snapshot/i,'Snapshot é cópia point-in-time do objeto suportado; não implementa o controle contínuo ou o escopo descrito.'],
    [/soft delete/i,'Soft delete preserva exclusões dentro da retenção; não recupera toda alteração nem substitui backup/versioning quando esses são exigidos.'],
    [/VNet|peering|subnet|route|UDR/i,'A alternativa altera topologia ou roteamento, mas não satisfaz o mecanismo de identidade, aplicação ou dados solicitado.'],
    [/Private Endpoint/i,'Private Endpoint cria entrada privada para um subrecurso; não configura automaticamente DNS, autorização ou tráfego de saída.'],
    [/service endpoint/i,'Service endpoint mantém o endpoint público e identifica a subnet; não fornece IP privado ao serviço.'],
    [/VMSS|availability set|availability zone/i,'O recurso trata placement ou escala de compute, não a configuração funcional pedida no cenário.'],
    [/Recovery Services|Backup vault|backup/i,'Backup preserva recovery points; não substitui alta disponibilidade, replicação ativa ou configuração do recurso de origem.'],
    [/App Service|deployment slot/i,'O recurso pertence ao runtime web e não resolve o plano ou escopo indicado pela questão.'],
    [/Storage Explorer|AzCopy/i,'A ferramenta movimenta ou inspeciona dados; não altera sozinha governança, redundância ou autorização persistente.']
  ];
  const explainDistractor = (option, objective) => {
    const matched = distractorRules.find(([pattern]) => pattern.test(option));
    if (matched) return matched[1];
    return `A alternativa executa “${option}”, porém esse efeito pertence a outro plano ou ciclo de vida e não implementa ${objective.title.toLowerCase()}.`;
  };
  window.addAZ104ObjectiveQuestions = entries => {
    for (const [id, stem, correct, d1, d2, d3, explanation, documentation, format = 'scenario'] of entries) {
      const objective = objectives[id];
      if (!objective) throw new Error(`Objetivo AZ-104 desconhecido: ${id}`);
      const answer = Number(id.replace(/\D/g, '')) % 4;
      const distractors = [d1, d2, d3];
      const options = [];
      for (let index = 0; index < 4; index++) options.push(index === answer ? correct : distractors.shift());
      const module = course.modules.find(item => item.id === objective.moduleId);
      module.quiz.push({
        q: stem, options, answer, explanation,
        rationales: options.map((option, index) => index === answer ? `Correta. ${explanation}` : `Incorreta. ${explainDistractor(option, objective)}`),
        coverage: objective.title, officialObjectiveId: id, format,
        difficulty: 'AZ-104 · objetivo oficial', examLevel: true, domain: module.domain,
        source: 'Questão autoral dedicada a um objetivo do blueprint Microsoft Learn', documentation
      });
    }
  };
})();
