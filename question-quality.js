(() => {
  const boilerplate=/^(?:esta alternativa (?:satisfaz|não atende|corresponde ao gabarito|não corresponde ao gabarito)|esta opção não é a melhor|this option (?:satisfies|does not meet|matches the highlighted|does not match the highlighted)|esta opción (?:satisface|no cumple|corresponde a la respuesta|no corresponde)|esta alternativa (?:corresponde a la respuesta|no corresponde)|o gabarito do banco fornecido indica|the (?:provided|supplied) (?:bank|pdf).*?(?:answer|indicates)|el (?:banco|pdf).*?(?:indica|respuesta))/i;
  function isGeneric(value){
    const text=String(value||'').replace(/^(?:correta|incorreta|correct|incorrect|correcta|incorrecta)\s*[.:–-]\s*/i,'').trim();
    return text.length<30||/^(?:Use os requisitos decisivos|Use the decisive|Use los requisitos)|^(?:this option|esta alternativa|esta opción).*?(?:gabarito|answer.*PDF|PDF.*answer|respuesta.*PDF)/i.test(text)||boilerplate.test(text)||/compare (?:suas limitações|seu comportamento com os requisitos)|compare its limitations|compara sus limitaciones|gabarito destacado no PDF|highlighted (?:answer|key) in the (?:provided )?PDF|respuesta destacada en el PDF/i.test(text);
  }
  window.QuestionQuality={isGeneric};
})();
