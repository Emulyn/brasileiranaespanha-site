/* ==========================================================================
   CONFIGURAÇÃO DO SITE — preencha aqui uma vez e vale para todas as páginas.
   Enquanto um link estiver vazio (""), o botão aparece tracejado com o aviso
   "ainda não configurado" e não leva a lugar nenhum. Nada é enviado.
   O passo a passo para criar cada conta está no LEIA-ME.md.
   ========================================================================== */

window.CONFIG_SITE = {
  // WhatsApp no formato https://wa.me/34XXXXXXXXX (só números, com código do país)
  whatsapp: "https://wa.me/34681688686?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20tenho%20uma%20d%C3%BAvida%20sobre%20a%20consultoria",

  // E-mail de contato (só o endereço, ex.: contato@brasileiranaespanha.es)
  email: "brasileiranaespanha@hotmail.com",

  // Formspree: endereço do formulário (ex.: "https://formspree.io/f/abcdwxyz")
  // As respostas do cadastro e do "seu caso" chegam no seu e-mail.
  formspree: "https://formspree.io/f/xjywwary",

  // Stripe: um Payment Link para cada formato (ex.: "https://buy.stripe.com/xxxx")
  // No Stripe, depois do pagamento, redirecione para:
  //   https://brasileiranaespanha.es/consultoria/seu-caso/
  pagamento: {
    essencial: "https://buy.stripe.com/test_14A4gz1D544ye8m9ww9R603",
    completa: "https://buy.stripe.com/test_cNi5kDchJ7gKd4ibEE9R604",
    acompanhamento: "https://buy.stripe.com/test_9B614nchJ7gK3tIgYY9R605"
  },

  // Agenda (Cal.com): um evento para cada formato (ex.: "https://cal.com/seu-usuario/essencial")
  agenda: {
    essencial: "https://cal.com/brasileiranaespanha/essencial",
    completa: "https://cal.com/brasileiranaespanha/completa",
    acompanhamento: "https://cal.com/brasileiranaespanha/acompanhamento"
  },

  // ---------- PROMOÇÃO (Black Friday) ----------
  // Aparece sozinha entre "inicio" e "fim" e some depois.
  // O "-03:00" no fim das datas quer dizer horário de Brasília.
  // "cupom" é o código de promoção criado no Stripe para cada formato.
  // Para desligar antes da hora: ativa: false
  promocao: {
    ativa: true,
    nome: "Black Friday",
    inicio: "2026-11-26T00:00:00-03:00",
    fim: "2026-11-30T23:59:59-03:00",
    textoFim: "segunda, 30/11, às 23:59 (horário de Brasília)",
    vagas: 10,   // só para o texto; o limite real é o código BLACKFRIDAY no Stripe (máx. 10 usos)
    formatos: {
      essencial:      { normal: "€49,90",  promo: "€39,90",  desconto: "20%", cupom: "BLACKFRIDAY" },
      completa:       { normal: "€79,90",  promo: "€63,90",  desconto: "20%", cupom: "BLACKFRIDAY" },
      acompanhamento: { normal: "€159,90", promo: "€127,90", desconto: "20%", cupom: "BLACKFRIDAY" }
    }
  }
};

/* --------------------------------------------------------------------------
   Daqui para baixo não precisa mexer.
   -------------------------------------------------------------------------- */
(function () {
  var c = window.CONFIG_SITE;
  var nomes = { whatsapp: "[LINK DO WHATSAPP]", email: "[E-MAIL DE CONTATO]" };

  document.querySelectorAll("[data-link]").forEach(function (el) {
    var tipo = el.getAttribute("data-link");
    var valor = (c[tipo] || "").trim();
    if (valor) {
      el.setAttribute("href", tipo === "email" ? "mailto:" + valor : valor);
      if (tipo !== "email") { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
      if (el.hasAttribute("data-mostrar")) el.textContent = valor;
      el.removeAttribute("aria-disabled");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.setAttribute("title", (nomes[tipo] || tipo) + " — ainda não configurado");
      if (el.hasAttribute("data-mostrar")) el.textContent = nomes[tipo] || tipo;
    }
  });

  document.querySelectorAll("[data-aviso-link]").forEach(function (el) {
    el.hidden = !!(c[el.getAttribute("data-aviso-link")] || "").trim();
  });
})();
