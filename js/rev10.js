/* rev10: marca h1 longos (mais de 38 caracteres) para a escala menor no celular. Ver MOBILE-MUDANCAS.md */
(function(){document.querySelectorAll('h1').forEach(function(h){if(h.textContent.replace(/\s+/g,' ').trim().length>38)h.classList.add('h1-long')})})();
