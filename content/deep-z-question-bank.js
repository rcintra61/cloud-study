(() => {
  const modules = window.COURSE_DATA.modules;

  const clean = (value) => String(value || "").replace(/\s+/g, " ").trim();
  const withoutTrailingPeriod = (value) => clean(value).replace(/[.!?]+$/, "");

  const rotate = (items, amount) => {
    const offset = ((amount % items.length) + items.length) % items.length;
    return [...items.slice(offset), ...items.slice(0, offset)];
  };

  modules.forEach((module) => {
    const deepLessons = module.study.filter((lesson) => lesson.depth === "deep");
    const decisionPool = [
      ...deepLessons.map((lesson) => ({
        option: clean(lesson.example?.decision),
        fits: clean(lesson.example?.context),
        topic: clean(lesson.title)
      })),
      ...module.decisions.map((decision) => ({
        option: clean(decision.answer),
        fits: clean(decision.question),
        topic: "decisão arquitetural do módulo"
      }))
    ].filter((item) => item.option && item.fits);

    deepLessons.forEach((lesson, lessonIndex) => {
      const correctOption = clean(lesson.example.decision);
      const scenarioTitle = withoutTrailingPeriod(lesson.example.title);
      const context = withoutTrailingPeriod(lesson.example.context);
      const topic = clean(lesson.title);
      const qualifier = [
        "com o menor esforço operacional possível, sem violar os requisitos técnicos",
        "preservando disponibilidade e consistência e corrigindo a causa principal",
        "sem introduzir componentes desnecessários nem transferir o problema para outra camada",
        "de forma segura, resiliente e proporcional ao padrão de carga descrito"
      ][lessonIndex % 4];

      const candidates = rotate(decisionPool, Number(module.id) + lessonIndex)
        .filter((item) => item.option !== correctOption)
        .filter((item, index, array) => array.findIndex((other) => other.option === item.option) === index)
        .slice(0, 3);

      if (candidates.length < 3) return;

      const correct = {
        option: correctOption,
        rationale: `Correta. ${clean(lesson.example.analysis)} ${correctOption}`
      };
      const distractors = candidates.map((candidate) => ({
        option: candidate.option,
        rationale: `Incorreta neste cenário. Essa decisão é adequada quando ${withoutTrailingPeriod(candidate.fits).toLowerCase()}. Aqui, porém, o requisito dominante é o cenário de ${topic.toLowerCase()}, portanto ela não corrige a causa principal ou viola um dos qualificadores do enunciado.`
      }));

      const ordered = rotate([correct, ...distractors], Number(module.id) + lessonIndex);
      const answer = ordered.findIndex((item) => item === correct);
      const comparisonSummary = (lesson.comparisons || [])
        .map((comparison) => `${clean(comparison.title)}: ${clean(comparison.text)}`)
        .join(" ");

      module.quiz.push({
        q: `Uma empresa está revisando a arquitetura descrita a seguir: ${scenarioTitle}. ${context}. A equipe precisa tomar uma decisão ${qualifier}. Qual solução atende melhor ao requisito e ao comportamento documentado dos serviços AWS envolvidos?`,
        options: ordered.map((item) => item.option),
        answer,
        explanation: `${clean(lesson.example.analysis)} Decisão recomendada: ${correctOption} ${comparisonSummary}`,
        rationales: ordered.map((item) => item.rationale),
        coverage: topic,
        difficulty: "Cenário SAA-C03",
        source: "Aula profunda do próprio módulo"
      });
    });
  });
})();
