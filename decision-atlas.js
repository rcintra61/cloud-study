(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // A bounded, declarative exercise model. No AWS calls or evaluation of rule strings.
  function evaluate(atlas, caseId, selection) {
    const scenario = atlas.cases.find(item => item.id === caseId);
    if (!scenario) throw new Error('Unknown decision scenario');
    const candidates = new Set(scenario.candidates);
    const selected = new Set((Array.isArray(selection) ? selection : []).filter(id => candidates.has(id)));
    const used = new Set(), forbidden = (scenario.forbidden || []).filter(id => selected.has(id));
    const missingDependencies = [];
    for (const id of selected) {
      const piece = atlas.pieces.find(item => item.id === id);
      for (const required of piece.requires || []) if (!selected.has(required)) missingDependencies.push({piece:id,required});
    }
    const groups = scenario.requirements.map(requirement => {
      const matches = requirement.alternatives.filter(option => option.all.every(id => selected.has(id)));
      const chosen=[...matches].sort((a,b)=>Number(b.preferred)-Number(a.preferred)||a.all.length-b.all.length)[0];
      if(chosen)for (const id of chosen.all) used.add(id);
      return {id:requirement.id,met:matches.length > 0,matched:matches.map(option=>option.id)};
    });
    // Dependencies of a used component also belong to its complete path.
    const visit = id => { for (const dependency of atlas.pieces.find(p=>p.id===id)?.requires || []) if (selected.has(dependency) && !used.has(dependency)) { used.add(dependency); visit(dependency); } };
    for (const id of [...used]) visit(id);
    const extras = [...selected].filter(id=>!used.has(id));
    const preferred = groups.every(group => !group.met || scenario.requirements.find(r=>r.id===group.id).alternatives.some(a=>group.matched.includes(a.id)&&a.preferred));
    const status = forbidden.length ? 'incompatible' : scenario.unknowns.length ? 'insufficient' : missingDependencies.length || groups.some(g=>!g.met) ? 'incomplete' : extras.length || !preferred ? 'tradeoff' : 'recommended';
    return {status,groups,forbidden,missingDependencies,extras};
  }

  function renderFeedback(atlas, scenario, result) {
    const labels=atlas.labels;
    const piece=id=>atlas.pieces.find(p=>p.id===id);
    let details='';
    for(const id of result.forbidden) details+=`<p>${escape(scenario.forbiddenReason)} (${escape(piece(id).name)})</p>`;
    for(const text of scenario.unknowns) details+=`<p>${escape(text)}</p>`;
    for(const missing of result.missingDependencies) details+=`<p>${escape(labels.dependency)}: ${escape(piece(missing.piece).name)} — ${escape(piece(missing.required).name)}. ${escape(piece(missing.required).description)}</p>`;
    for(const group of result.groups) {
      const requirement=scenario.requirements.find(r=>r.id===group.id);
      details+=`<section><h4>${escape(requirement.title)}</h4><p>${escape(group.met ? requirement.alternatives.find(a=>group.matched.includes(a.id)).explanation : requirement.missing)}</p></section>`;
    }
    if(result.extras.length)details+=`<p>${escape(labels.extra)}: ${result.extras.map(id=>escape(piece(id).name)).join('; ')}. ${escape(labels.extraReason)}</p>`;
    return `<div class="atlas-feedback" role="status"><h3>${escape(labels.status[result.status])}</h3>${details}<p class="muted">${escape(labels.limits)}</p></div>`;
  }

  function render(atlas, record) {
    const labels=atlas.labels;
    const scenario=atlas.cases.find(item=>item.id===record.caseId)||atlas.cases[0];
    const saved=record.cases?.[scenario.id]||{};
    const selected=Array.isArray(saved.selected)?saved.selected:[];
    const sources=[...new Set(scenario.sources)].map(id=>atlas.sources.find(s=>s.id===id));
    return `<section class="decision-atlas" aria-label="${escape(atlas.title)}">
      <h2>${escape(atlas.title)}</h2>${atlas.introduction.map(text=>`<p>${escape(text)}</p>`).join('')}
      <label class="atlas-picker">${escape(labels.scenario)}<select data-atlas-case>${atlas.cases.map(item=>`<option value="${escape(item.id)}" ${item.id===scenario.id?'selected':''}>${escape(item.title)}</option>`).join('')}</select></label>
      <article class="atlas-case"><h3>${escape(scenario.title)}</h3><p>${escape(scenario.problem)}</p><p>${escape(scenario.assumptions)}</p>
        ${window.StudyAcronyms?.render([scenario.problem,scenario.assumptions],atlas.language)||''}
        <label class="atlas-hypothesis">${escape(labels.hypothesis)}<textarea data-atlas-draft maxlength="2000" rows="3">${escape(typeof saved.draft==='string'?saved.draft.slice(0,2000):'')}</textarea></label>
        <details class="atlas-options"><summary>${escape(labels.explore)}</summary><p>${escape(labels.selectPieces)}</p>
          <fieldset class="atlas-pieces"><legend>${escape(labels.pieces)}</legend>${scenario.candidates.map(id=>atlas.pieces.find(p=>p.id===id)).map(piece=>`<label><input type="checkbox" data-atlas-piece="${escape(piece.id)}" ${selected.includes(piece.id)?'checked':''}><span><strong>${escape(piece.name)}</strong><span>${escape(piece.description)}</span></span></label>`).join('')}</fieldset>
          <button class="btn btn-primary" type="button" data-atlas-check>${escape(labels.check)}</button>
          <div data-atlas-feedback>${saved.reviewed?renderFeedback(atlas,scenario,evaluate(atlas,scenario.id,selected)):''}</div>
        </details>
        <details class="atlas-worked"><summary>${escape(labels.explanation)}</summary>${scenario.explanation.map(text=>`<p>${escape(text)}</p>`).join('')}<h4>${escape(labels.whatIf)}</h4><p>${escape(scenario.whatIf)}</p></details>
        <div class="atlas-sources">${sources.map(source=>`<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a>`).join(' · ')}</div>
      </article>
    </section>`;
  }

  function mount(container, atlas, record, save) {
    if(!atlas.cases.some(item=>item.id===record.caseId))record.caseId=atlas.cases[0].id;
    if(!record.cases||typeof record.cases!=='object'||Array.isArray(record.cases))record.cases={};
    container.innerHTML=render(atlas,record);
    const scenario=atlas.cases.find(item=>item.id===record.caseId);
    const old=record.cases[scenario.id];
    const current=record.cases[scenario.id]=old&&typeof old==='object'&&!Array.isArray(old)?old:{};
    current.selected=(Array.isArray(current.selected)?current.selected:[]).filter(id=>scenario.candidates.includes(id));
    container.querySelector('[data-atlas-case]').onchange=event=>{record.caseId=event.target.value;save();mount(container,atlas,record,save);};
    container.querySelector('[data-atlas-draft]').oninput=event=>{current.draft=event.target.value.slice(0,2000);save();};
    container.querySelectorAll('[data-atlas-piece]').forEach(input=>input.onchange=()=>{
      current.selected=[...container.querySelectorAll('[data-atlas-piece]:checked')].map(item=>item.dataset.atlasPiece);
      current.reviewed=false;container.querySelector('[data-atlas-feedback]').innerHTML='';save();
    });
    container.querySelector('[data-atlas-check]').onclick=()=>{
      current.reviewed=true;current.attempts=(Number.isSafeInteger(current.attempts)&&current.attempts>=0?Math.min(current.attempts,9999):0)+1;
      save();container.querySelector('[data-atlas-feedback]').innerHTML=renderFeedback(atlas,scenario,evaluate(atlas,scenario.id,current.selected));
    };
  }
  window.DecisionAtlas={evaluate,render,mount};
})();
