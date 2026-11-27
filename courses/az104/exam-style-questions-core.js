(() => {
  const course=window.AZ104_TRANSLATIONS?.pt;if(!course)return;
  const modules=Object.fromEntries(course.modules.map(module=>[module.id,module]));
  let sequence=0;
  window.addAZ104ExamStyleQuestions=entries=>{
    for(const entry of entries){
      const module=modules[entry.moduleId];if(!module)throw new Error(`Módulo AZ-104 desconhecido: ${entry.moduleId}`);
      const answers=entry.answers||[entry.answer];
      if(!entry.options?.length||!entry.rationales||entry.rationales.length!==entry.options.length||answers.some(index=>!Number.isInteger(index)||index<0||index>=entry.options.length))throw new Error(`Questão avançada inválida no módulo ${entry.moduleId}`);
      const offset=(Number(entry.moduleId)+sequence++)%entry.options.length;
      const rotate=values=>[...values.slice(offset),...values.slice(0,offset)];
      const remap=index=>(index-offset+entry.options.length)%entry.options.length;
      const question={...entry,options:rotate(entry.options),rationales:rotate(entry.rationales)};delete question.moduleId;
      if(entry.answers){question.answers=entry.answers.map(remap).sort((a,b)=>a-b);delete question.answer;}
      else question.answer=remap(entry.answer);
      module.quiz.push({difficulty:'AZ-104 · cenário composto',examLevel:true,domain:module.domain,source:'Questão autoral de alta fidelidade baseada no blueprint e na documentação Microsoft Learn',...question});
    }
  };
})();
