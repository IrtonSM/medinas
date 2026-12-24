/* medinas.online — JavaScript leve, sem framework.
   Menu mobile, filtro do acervo e revelação ao rolar. */
(function () {
  "use strict";

  /* Ano atual no rodapé */
  var ano = document.querySelector("[data-ano]");
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* Menu mobile */
  var botao = document.querySelector("[data-menu-botao]");
  var menu = document.querySelector("[data-menu]");
  if (botao && menu) {
    var fecharMenu = function () {
      menu.classList.remove("menu--aberto");
      botao.setAttribute("aria-expanded", "false");
    };
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("menu--aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) fecharMenu();
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fecharMenu();
    });
    document.addEventListener("click", function (evento) {
      if (!menu.contains(evento.target) && !botao.contains(evento.target)) fecharMenu();
    });
  }

  /* Filtro do acervo por família */
  var filtros = Array.prototype.slice.call(document.querySelectorAll("[data-filtro]"));
  var cartoes = Array.prototype.slice.call(document.querySelectorAll("[data-cartoes] .cartao"));
  var vazio = document.querySelector("[data-vazio]");
  if (filtros.length && cartoes.length) {
    filtros.forEach(function (filtro) {
      filtro.addEventListener("click", function () {
        var familia = filtro.getAttribute("data-filtro");
        filtros.forEach(function (outro) {
          var ativo = outro === filtro;
          outro.classList.toggle("filtro--ativo", ativo);
          outro.setAttribute("aria-pressed", ativo ? "true" : "false");
        });
        var visiveis = 0;
        cartoes.forEach(function (cartao) {
          var mostrar = familia === "todos" || cartao.getAttribute("data-familia") === familia;
          cartao.hidden = !mostrar;
          if (mostrar) {
            visiveis += 1;
            cartao.classList.add("revelar--visivel");
          }
        });
        if (vazio) vazio.hidden = visiveis !== 0;
      });
    });
  }

  /* Revelação ao rolar (com respeito a prefers-reduced-motion) */
  var elementos = document.querySelectorAll(".revelar");
  var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.gmRevelar = true;
  if (reduzirMovimento || !("IntersectionObserver" in window)) {
    elementos.forEach(function (el) { el.classList.add("revelar--visivel"); });
  } else {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("revelar--visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    elementos.forEach(function (el) { observador.observe(el); });
  }
})();
