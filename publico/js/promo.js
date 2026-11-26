/* ==========================================================================
   Promoção (ex.: Black Friday)
   Lê a configuração "promocao" em js/config.js. Entre o início e o fim:
   - mostra uma faixa no topo de todas as páginas, com contagem regressiva;
   - mostra os preços com desconto na página de formatos;
   - deixa o cupom pronto para o link de pagamento (usado em js/fluxo.js).
   Fora desse período, nada aparece. Não precisa mexer neste arquivo.
   ========================================================================== */
(function () {
  var p = (window.CONFIG_SITE || {}).promocao;
  if (!p || !p.ativa) return;

  var agora = new Date();
  var inicio = new Date(p.inicio);
  var fim = new Date(p.fim);
  if (agora < inicio || agora > fim) return;   // fora do período: nada acontece

  window.PROMO_ATIVA = p.formatos;              // fluxo.js usa isto no pagamento

  // Caminho até a página de formatos, a partir da página atual
  var script = document.querySelector('script[src$="js/promo.js"]');
  var raiz = script ? script.getAttribute("src").replace("js/promo.js", "") : "";
  var linkFormatos = raiz + "consultoria/formatos/";

  // Texto do desconto: "20% em todos os formatos" (se forem iguais) ou "até 30%"
  var descontos = Object.keys(p.formatos).map(function (k) { return parseInt(p.formatos[k].desconto, 10) || 0; });
  var maior = Math.max.apply(null, descontos);
  var todosIguais = descontos.every(function (d) { return d === descontos[0]; });
  var textoDesconto = todosIguais ? maior + "% em todos os formatos" : "até " + maior + "% de desconto na consultoria";
  var textoVagas = p.vagas ? " · só " + p.vagas + " vagas" : "";

  /* ---------- Faixa no topo ---------- */
  var faixa = document.createElement("div");
  faixa.className = "faixa-promo";
  faixa.setAttribute("role", "region");
  faixa.setAttribute("aria-label", p.nome);
  faixa.innerHTML =
    '<div class="envoltorio">' +
      '<p><strong>' + p.nome + ':</strong> ' + textoDesconto + textoVagas +
      ' <span class="faixa-promo__tempo"></span></p>' +
      '<a href="' + linkFormatos + '">Ver os preços <span aria-hidden="true">→</span></a>' +
    '</div>';
  var pular = document.querySelector(".pular");
  document.body.insertBefore(faixa, pular ? pular.nextSibling : document.body.firstChild);

  var tempo = faixa.querySelector(".faixa-promo__tempo");
  function atualizarTempo() {
    var resta = fim - new Date();
    if (resta <= 0) { faixa.remove(); return; }
    var d = Math.floor(resta / 86400000);
    var h = Math.floor(resta % 86400000 / 3600000);
    var m = Math.floor(resta % 3600000 / 60000);
    tempo.textContent = "· termina em " + (d > 0 ? d + "d " : "") + h + "h " + m + "min";
    tempo.title = "Até " + (p.textoFim || "");
  }
  atualizarTempo();
  setInterval(atualizarTempo, 30000);

  /* ---------- Preços na página de formatos ---------- */
  document.querySelectorAll("[data-preco]").forEach(function (el) {
    var f = p.formatos[el.getAttribute("data-preco")];
    if (!f) return;
    el.innerHTML = f.promo + ' <s class="preco-antigo">' + f.normal + '</s>' +
      '<span class="selo-promo">−' + f.desconto + ' ' + p.nome + '</span>';
  });
  var aviso = document.querySelector("[data-aviso-promo]");
  if (aviso) {
    aviso.hidden = false;
    aviso.textContent = p.nome + ": " + textoDesconto + (p.vagas ? ", só " + p.vagas + " vagas" : "") +
      ", até " + (p.textoFim || "") + ". O desconto já vem aplicado no pagamento.";
  }
})();
