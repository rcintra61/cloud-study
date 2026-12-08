(() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dragBindings=new WeakMap();

  // Pointer Events handle mouse/pen. Non-blocking touch starts allow normal
  // scrolling; only a held, activated card prevents subsequent touch moves.
  function bindOrderDrag(list,onDrop,announce=()=>{},holdMs=400) {
    const doc=list.ownerDocument,win=doc.defaultView;
    let gesture=null,timer=null,frame=null;
    const rows=()=>[...list.querySelectorAll('[data-atlas-row]')];
    const ids=()=>rows().map(row=>row.dataset.atlasRow);
    const renumber=()=>rows().forEach((row,i)=>{row.querySelector('.atlas-order-number').textContent=i+1;row.setAttribute('aria-posinset',i+1);row.setAttribute('aria-setsize',rows().length);});
    const clear=()=>{if(timer!==null)win.clearTimeout(timer);if(frame!==null)win.cancelAnimationFrame(frame);timer=frame=null;};
    const reorderAt=y=>{
      const g=gesture;if(!g?.active)return;
      const target=rows().filter(row=>row!==g.row).find(row=>{const r=row.getBoundingClientRect();return y<r.top+r.height/2;});
      if(target)list.insertBefore(g.row,target);else list.appendChild(g.row);
      g.preview.style.top=(y-g.offsetY)+'px';renumber();
    };
    const tick=()=>{
      if(!gesture?.active)return;
      const y=gesture.y,edge=64,height=win.innerHeight;
      const speed=y<edge?-Math.ceil(14*Math.min(1,(edge-y)/edge)):y>height-edge?Math.ceil(14*Math.min(1,(y-height+edge)/edge)):0;
      if(speed)win.scrollBy(0,speed);
      reorderAt(y);frame=win.requestAnimationFrame(tick);
    };
    const activate=()=>{
      const g=gesture;if(!g||g.active)return;
      clear();g.active=true;
      g.previousScrollBehavior=doc.documentElement.style.scrollBehavior;doc.documentElement.style.scrollBehavior='auto';
      const rect=g.row.getBoundingClientRect();
      g.offsetY=g.startY-rect.top;g.preview=g.row.cloneNode(true);
      g.preview.removeAttribute('data-atlas-row');g.preview.removeAttribute('tabindex');g.preview.setAttribute('aria-hidden','true');g.preview.inert=true;
      g.preview.classList.add('atlas-drag-preview');
      Object.assign(g.preview.style,{left:rect.left+'px',top:(g.y-g.offsetY)+'px',width:rect.width+'px'});
      doc.body.appendChild(g.preview);g.row.classList.add('atlas-drag-placeholder');list.classList.add('is-reordering');doc.body.classList.add('atlas-is-dragging');
      announce('start',g.row.dataset.atlasRow);frame=win.requestAnimationFrame(tick);
    };
    const finish=commit=>{
      const g=gesture;if(!g)return;gesture=null;clear();
      if(g.active){
        if(!commit)for(const id of g.original){const row=rows().find(item=>item.dataset.atlasRow===id);if(row)list.appendChild(row);}
        g.preview.remove();g.row.classList.remove('atlas-drag-placeholder');list.classList.remove('is-reordering');doc.body.classList.remove('atlas-is-dragging');renumber();
        doc.documentElement.style.scrollBehavior=g.previousScrollBehavior;
      }
      if(g.pointerId!=null&&list.hasPointerCapture?.(g.pointerId))list.releasePointerCapture(g.pointerId);
      if(g.active&&commit&&JSON.stringify(ids())!==JSON.stringify(g.original))onDrop(ids(),g.row.dataset.atlasRow);
      else if(g.active)announce(commit?'unchanged':'cancel',g.row.dataset.atlasRow);
    };
    const down=event=>{
      if(gesture||event.isPrimary===false||event.button!==0)return;
      if(event.pointerType==='touch')return;
      const row=event.target.closest('[data-atlas-row]');
      if(!row||!list.contains(row)||event.target.closest('button,a,input,select,textarea,summary'))return;
      event.preventDefault();
      gesture={row,pointerId:event.pointerId,x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,original:ids(),active:false};
      list.setPointerCapture(event.pointerId);
    };
    const move=event=>{
      const g=gesture;if(!g||event.pointerId!==g.pointerId)return;
      g.x=event.clientX;g.y=event.clientY;
      if(!g.active){
        const distance=Math.hypot(g.x-g.startX,g.y-g.startY);
        if(distance>=6)activate();
      }
      if(g.active){event.preventDefault();reorderAt(g.y);}
    };
    const up=event=>{if(event.pointerId===gesture?.pointerId)finish(true);};
    const cancel=event=>{if(event.pointerId===gesture?.pointerId)finish(false);};
    const touchStart=event=>{
      if(gesture){if(event.touches.length>1)finish(false);return;}
      if(event.touches.length!==1)return;
      const row=event.target.closest('[data-atlas-row]');
      if(!row||!list.contains(row)||event.target.closest('button,a,input,select,textarea,summary'))return;
      const point=event.touches[0];
      gesture={row,pointerId:null,touchId:point.identifier,x:point.clientX,y:point.clientY,startX:point.clientX,startY:point.clientY,original:ids(),active:false};
      timer=win.setTimeout(activate,holdMs);
    };
    const touchMove=event=>{
      const g=gesture;if(g?.touchId==null)return;
      if(event.touches.length!==1){finish(false);return;}
      const point=[...event.touches].find(item=>item.identifier===g.touchId);if(!point)return;
      g.x=point.clientX;g.y=point.clientY;
      if(!g.active&&Math.hypot(g.x-g.startX,g.y-g.startY)>10){finish(false);return;}
      if(g.active){if(event.cancelable===false){finish(false);return;}event.preventDefault();reorderAt(g.y);}
    };
    const touchEnd=event=>{if(gesture?.touchId!=null&&[...event.changedTouches].some(point=>point.identifier===gesture.touchId))finish(true);};
    const touchCancel=()=>{if(gesture?.touchId!=null)finish(false);};
    const key=event=>{
      if(event.key==='Escape'&&gesture){event.preventDefault();finish(false);return;}
      const row=event.target.closest?.('[data-atlas-row]');if(!row||!list.contains(row))return;
      const order=ids(),from=order.indexOf(row.dataset.atlasRow);
      const to=event.key==='ArrowUp'?from-1:event.key==='ArrowDown'?from+1:event.key==='Home'?0:event.key==='End'?order.length-1:from;
      if(to===from||to<0||to>=order.length)return;
      event.preventDefault();order.splice(to,0,order.splice(from,1)[0]);onDrop(order,row.dataset.atlasRow);
    };
    const menu=event=>{if(event.target.closest('[data-atlas-row]'))event.preventDefault();};
    const blur=()=>finish(false);
    const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:cancel,touchstart:touchStart,touchmove:touchMove,touchend:touchEnd,touchcancel:touchCancel,contextmenu:menu};
    for(const [name,handler] of Object.entries(events))list.addEventListener(name,handler,{passive:false});
    doc.addEventListener('keydown',key);win.addEventListener('blur',blur);
    return ()=>{finish(false);for(const [name,handler] of Object.entries(events))list.removeEventListener(name,handler);doc.removeEventListener('keydown',key);win.removeEventListener('blur',blur);};
  }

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

  function validOrder(task, order) {
    return Array.isArray(order)&&order.length===task.steps.length&&new Set(order).size===order.length&&order.every(id=>task.steps.some(step=>step.id===id));
  }

  function evaluateOrder(task, order) {
    if(!validOrder(task,order))return {valid:false,incomplete:true,violations:[]};
    const violations=task.constraints.filter(([before,after])=>order.indexOf(before)>order.indexOf(after));
    return {valid:!violations.length,incomplete:false,violations};
  }

  function shuffledIds(items,random=Math.random) {
    const ids=items.map(item=>typeof item==='string'?item:item.id);
    for(let i=ids.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
    return ids;
  }

  function validChoiceOrder(options,order) {
    return Array.isArray(order)&&order.length===options.length&&new Set(order).size===order.length&&order.every(id=>options.some(option=>option.id===id));
  }

  function choiceOptions(task,saved,field) {
    const order=saved.optionOrder?.[field];
    return validChoiceOrder(task.options,order)?order.map(id=>task.options.find(option=>option.id===id)):task.options;
  }

  function renderReason(atlas, scenario, saved) {
    const field=saved.mode==='solution'?'solution':'reason';
    const l={...atlas.labels},options=choiceOptions(field==='solution'?scenario.solution:scenario.reasoning,saved,field);
    if(field==='solution')for(const suffix of ['Prompt','Check','Correct','Incorrect','Missing'])l['reason'+suffix]=l['solution'+suffix];
    const selected=options.find(option=>option.id===saved[field]);
    const feedback=!selected?`<p>${escape(l.reasonMissing)}</p>`:atlas.scope==='module-decisions'?`<h4>${escape(selected.correct?l.reasonCorrect:l.reasonIncorrect)}</h4><h5>${escape(l.correction)}</h5>${options.map((option,i)=>`<section class="atlas-alternative"><h5>${String.fromCharCode(65+i)}. ${escape(option.text)}${option.correct?` · ${escape(l.correctChoice)}`:''}${option.id===selected.id?` · ${escape(l.yourChoice)}`:''}</h5><p>${escape(option.explanation)}</p></section>`).join('')}`:`<h4>${escape(selected.correct?l.reasonCorrect:l.reasonIncorrect)}</h4><p>${escape(selected.explanation)}</p>`;
    return `<section class="atlas-options"><fieldset class="atlas-pieces atlas-reasons"><legend>${escape(l.reasonPrompt)}</legend>${options.map((option,i)=>`<label><input type="radio" name="${escape(atlas.id+'-'+scenario.id+'-'+field)}" data-atlas-reason="${escape(option.id)}" ${saved[field]===option.id?'checked':''}><span><strong class="atlas-answer-letter">${String.fromCharCode(65+i)}.</strong> ${escape(option.text)}</span></label>`).join('')}</fieldset><button class="btn btn-primary" type="button" data-atlas-reason-check>${escape(l.reasonCheck)}</button><div data-atlas-reason-feedback>${saved[field+'Reviewed']?`<div class="atlas-feedback" role="status" tabindex="-1">${feedback}</div>`:''}</div></section>`;
  }

  function renderOrder(atlas, scenario, saved) {
    const l=atlas.labels,task=scenario.ordering;
    const order=validOrder(task,saved.order)?saved.order:task.initialOrder;
    const result=evaluateOrder(task,order);
    const step=id=>task.steps.find(item=>item.id===id);
    const feedback=`<div class="atlas-feedback" role="status"><h4>${escape(result.valid?l.orderCorrect:l.orderIncorrect)}</h4>${result.violations.map(([before,after])=>`<p><strong>${escape(step(before).text)}</strong> ${escape(l.before)} <strong>${escape(step(after).text)}</strong></p>`).join('')}<p>${escape(task.explanation)}</p></div>`;
    const hintId=atlas.id+'-'+scenario.id+'-drag-hint';
    return `<section class="atlas-options"><h4>${escape(l.orderPrompt)}</h4><p id="${escape(hintId)}">${escape(l.dragInstructions)}</p><p class="muted">${escape(l.orderInstructions)}</p><ol class="atlas-order" role="list">${order.map((id,i)=>`<li data-atlas-row="${escape(id)}" data-atlas-drag tabindex="0" aria-label="${escape(l.drag+': '+step(id).text)}" aria-describedby="${escape(hintId)}" aria-keyshortcuts="ArrowUp ArrowDown Home End"><span class="atlas-order-number" aria-hidden="true">${i+1}</span><p>${escape(step(id).text)}</p></li>`).join('')}</ol><p class="sr-only" role="status" aria-live="polite" data-atlas-drag-status></p><button type="button" class="btn btn-primary" data-atlas-order-check>${escape(l.orderCheck)}</button><div>${saved.orderReviewed?feedback:''}</div></section>`;
  }

  function render(atlas, record) {
    const labels=atlas.labels;
    const scenario=atlas.cases.find(item=>item.id===record.caseId)||atlas.cases[0];
    const saved=record.cases?.[scenario.id]||{};
    const selected=Array.isArray(saved.selected)?saved.selected:[];
    const modes=scenario.availableModes||['compose','reason','order'];
    const mode=modes.includes(saved.mode)?saved.mode:scenario.defaultMode;
    const sources=[...new Set(scenario.sources)].map(id=>atlas.sources.find(s=>s.id===id));
    const position=atlas.cases.indexOf(scenario);
    return `<section class="decision-atlas" aria-label="${escape(atlas.title)}">
      <h2>${escape(atlas.title)}</h2>${atlas.introduction.map(text=>`<p>${escape(text)}</p>`).join('')}
      ${atlas.cases.length>1?`<details class="atlas-picker"><summary>${escape(labels.scenario)} · ${escape(scenario.heading||scenario.title)}</summary><div class="atlas-case-list" role="group" aria-label="${escape(labels.scenario)}">${atlas.cases.map(item=>`<button type="button" data-atlas-case="${escape(item.id)}" aria-pressed="${item.id===scenario.id}">${escape(item.title)}</button>`).join('')}</div></details>`:''}
      <article class="atlas-case" tabindex="-1"><h3>${escape(scenario.heading||scenario.title)}</h3><p>${escape(scenario.problem)}</p>${scenario.assumptions?`<p>${escape(scenario.assumptions)}</p>`:''}
        ${window.StudyAcronyms?.render([scenario.problem,scenario.assumptions,...(mode==='solution'?scenario.solution?.options.map(o=>o.text):mode==='reason'?scenario.reasoning?.options.map(o=>o.text):mode==='order'?scenario.ordering?.steps.map(s=>s.text):[])||[]],atlas.language)||''}
        ${modes.length>1?`<div class="atlas-modes" role="group" aria-label="${escape(labels.modeGroup)}">${Object.entries(labels.modes).filter(([id])=>modes.includes(id)).map(([id,text])=>`<button type="button" data-atlas-mode="${escape(id)}" aria-pressed="${mode===id}">${escape(text)}</button>`).join('')}</div>`:''}
        ${mode==='reason'||mode==='solution'?renderReason(atlas,scenario,{...saved,mode}):mode==='order'?renderOrder(atlas,scenario,saved):`<section class="atlas-options"><p>${escape(labels.selectPieces)}</p>
          <fieldset class="atlas-pieces"><legend>${escape(labels.pieces)}</legend>${scenario.candidates.map(id=>atlas.pieces.find(p=>p.id===id)).map(piece=>`<label><input type="checkbox" data-atlas-piece="${escape(piece.id)}" ${selected.includes(piece.id)?'checked':''}><span><strong>${escape(piece.name)}</strong><span>${escape(piece.description)}</span></span></label>`).join('')}</fieldset>
          <button class="btn btn-primary" type="button" data-atlas-check>${escape(labels.check)}</button>
          <div data-atlas-feedback>${saved.reviewed?renderFeedback(atlas,scenario,evaluate(atlas,scenario.id,selected)):''}</div>
        </section>`}
        ${atlas.scope==='module-decisions'?'':`<details class="atlas-worked"><summary>${escape(labels.explanation)}</summary>${scenario.explanation.map(text=>`<p>${escape(text)}</p>`).join('')}${scenario.whatIf?`<h4>${escape(labels.whatIf)}</h4><p>${escape(scenario.whatIf)}</p>`:''}</details>`}
        <div class="atlas-sources">${sources.map(source=>`<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a>`).join(' · ')}</div>
      </article>
      ${atlas.cases.length>1?`<nav class="atlas-navigation" aria-label="${escape(labels.scenario)}"><button type="button" class="btn btn-light" data-atlas-go="${escape(atlas.cases[position-1]?.id||'')}" ${position===0?'disabled':''}>${escape(labels.previousCase)}</button><span>${escape(labels.position.replace('{current}',position+1).replace('{total}',atlas.cases.length))}</span><button type="button" class="btn btn-primary" data-atlas-go="${escape(atlas.cases[position+1]?.id||'')}" ${position===atlas.cases.length-1?'disabled':''}>${escape(labels.nextCase)}</button></nav>`:''}
    </section>`;
  }

  function mount(container, atlas, record, save) {
    unmount(container);
    if(!atlas.cases.some(item=>item.id===record.caseId))record.caseId=atlas.cases[0].id;
    if(!record.cases||typeof record.cases!=='object'||Array.isArray(record.cases))record.cases={};
    const scenario=atlas.cases.find(item=>item.id===record.caseId);
    const old=record.cases[scenario.id];
    const current=record.cases[scenario.id]=old&&typeof old==='object'&&!Array.isArray(old)?old:{};
    current.selected=(Array.isArray(current.selected)?current.selected:[]).filter(id=>scenario.candidates.includes(id));
    if(!(scenario.availableModes||['compose','reason','order']).includes(current.mode))current.mode=scenario.defaultMode;
    let changed=false;
    if(!current.optionOrder||typeof current.optionOrder!=='object'||Array.isArray(current.optionOrder)){current.optionOrder={};changed=true;}
    for(const [field,task] of [['solution',scenario.solution],['reason',scenario.reasoning]])if(task&&!validChoiceOrder(task.options,current.optionOrder[field])){
      // Older saves had IDs but no displayed order. Retain their authored order
      // if an answer exists; shuffle only a previously unattempted activity.
      current.optionOrder[field]=task.options.some(option=>option.id===current[field])?task.options.map(option=>option.id):shuffledIds(task.options);changed=true;
    }
    if(scenario.ordering&&!validOrder(scenario.ordering,current.order)){
      current.order=shuffledIds(scenario.ordering.steps);
      if(evaluateOrder(scenario.ordering,current.order).valid)[current.order[0],current.order[1]]=[current.order[1],current.order[0]];
      current.orderReviewed=false;changed=true;
    }
    if(changed)save();
    container.innerHTML=render(atlas,record);
    const attempt=()=>{current.attempts=(Number.isSafeInteger(current.attempts)&&current.attempts>=0?Math.min(current.attempts,9999):0)+1;};
    container.querySelectorAll('[data-atlas-case]').forEach(button=>button.onclick=()=>{record.caseId=button.dataset.atlasCase;save();mount(container,atlas,record,save);container.querySelector('.atlas-case').focus();});
    container.querySelectorAll('[data-atlas-go]').forEach(button=>button.onclick=()=>{if(!atlas.cases.some(item=>item.id===button.dataset.atlasGo))return;record.caseId=button.dataset.atlasGo;save();mount(container,atlas,record,save);container.querySelector('.atlas-case').focus();});
    container.querySelectorAll('[data-atlas-mode]').forEach(button=>button.onclick=()=>{
      current.mode=button.dataset.atlasMode;save();mount(container,atlas,record,save);
      container.querySelector(`[data-atlas-mode="${current.mode}"]`).focus();
    });
    container.querySelectorAll('[data-atlas-piece]').forEach(input=>input.onchange=()=>{
      current.selected=[...container.querySelectorAll('[data-atlas-piece]:checked')].map(item=>item.dataset.atlasPiece);
      current.reviewed=false;container.querySelector('[data-atlas-feedback]').innerHTML='';save();
    });
    const compositionCheck=container.querySelector('[data-atlas-check]');
    if(compositionCheck)compositionCheck.onclick=()=>{
      current.reviewed=true;attempt();
      save();container.querySelector('[data-atlas-feedback]').innerHTML=renderFeedback(atlas,scenario,evaluate(atlas,scenario.id,current.selected));
    };
    container.querySelectorAll('[data-atlas-reason]').forEach(input=>input.onchange=()=>{
      const field=current.mode==='solution'?'solution':'reason';
      current[field]=input.dataset.atlasReason;current[field+'Reviewed']=false;
      container.querySelector('[data-atlas-reason-feedback]').innerHTML='';save();
    });
    const reasonCheck=container.querySelector('[data-atlas-reason-check]');
    if(reasonCheck)reasonCheck.onclick=()=>{
      const field=current.mode==='solution'?'solution':'reason';
      const task=field==='solution'?scenario.solution:scenario.reasoning;
      current[field+'Reviewed']=true;if(task.options.some(option=>option.id===current[field]))attempt();
      save();mount(container,atlas,record,save);
      container.querySelector('[data-atlas-reason-feedback] .atlas-feedback')?.focus();
    };
    const list=container.querySelector('.atlas-order');
    if(list){
      const announce=kind=>{const target=container.querySelector('[data-atlas-drag-status]');if(target)target.textContent=atlas.labels[kind==='start'?'dragStarted':kind==='cancel'?'dragCancelled':'dragUnchanged'];};
      dragBindings.set(container,bindOrderDrag(list,(order,id)=>{
        if(!validOrder(scenario.ordering,order))return;
        current.order=order;current.orderReviewed=false;save();mount(container,atlas,record,save);
        container.querySelector(`[data-atlas-row="${id}"]`).focus();
        container.querySelector('[data-atlas-drag-status]').textContent=atlas.labels.dragMoved.replace('{position}',order.indexOf(id)+1).replace('{total}',order.length);
      },announce));
    }
    const orderCheck=container.querySelector('[data-atlas-order-check]');
    if(orderCheck)orderCheck.onclick=()=>{current.orderReviewed=true;attempt();save();mount(container,atlas,record,save);};
  }
  function unmount(container) {dragBindings.get(container)?.();dragBindings.delete(container);}
  function renderGuide(guide,record) {
    const context=guide.contexts.find(item=>item.id===record.context)||guide.contexts[0],l=guide.labels;
    return `<section class="decision-guide" aria-label="${escape(l.title)}"><h2>${escape(l.title)}</h2><p>${escape(guide.intro)}</p>
      <div class="guide-contexts" role="group" aria-label="${escape(l.context)}">${guide.contexts.map(item=>`<button type="button" data-guide-context="${escape(item.id)}" aria-pressed="${context.id===item.id}">${escape(item.label)}</button>`).join('')}</div>
      <div class="guide-effect" aria-live="polite"><h3>${escape(l.goal)}</h3><p>${escape(context.goal)}</p><h3>${escape(l.effect)}</h3><p>${escape(context.effect)}</p></div>
      <h3>${escape(l.paths)}</h3><p class="muted">${escape(l.note)}</p><div class="guide-paths">${guide.paths.map(path=>`<article class="guide-path ${path.id===context.priority?'guide-priority':''}"><h4>${escape(path.title)}</h4>${path.id===context.priority?`<p class="guide-priority-label">${escape(l.priority)}</p>`:''}<p>${escape(path.text)}</p></article>`).join('')}</div>
      ${window.StudyAcronyms?.render([guide.intro,context.goal,context.effect,...guide.paths.map(path=>path.title+' '+path.text)],guide.language)||''}
      <div class="atlas-sources">${guide.sources.map(source=>`<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a>`).join(' · ')}</div>
    </section>`;
  }

  function mountGuide(container,guide,record,save) {
    if(!guide.contexts.some(item=>item.id===record.context))record.context=guide.contexts[0].id;
    container.innerHTML=renderGuide(guide,record);
    container.querySelectorAll('[data-guide-context]').forEach(button=>button.onclick=()=>{
      record.context=button.dataset.guideContext;save();mountGuide(container,guide,record,save);
      container.querySelector(`[data-guide-context="${record.context}"]`).focus();
    });
  }
  window.DecisionAtlas={evaluate,evaluateOrder,render,mount,unmount,shuffledIds,choiceOptions,renderGuide,mountGuide,bindOrderDrag};
})();
