/* Garagem Medina — script do <head>, carregado como arquivo externo.
   O .htaccess da Hostinger manda Content-Security-Policy com script-src 'self',
   que bloqueia <script> inline: por isso este código mora aqui.
   Ele liga a classe .js no <html> (só com JS ativo a animação de revelar
   esconde o conteúdo) e, se o main.js não carregar, mostra tudo no load. */
(function () {
  var d = document.documentElement;
  d.className = d.className.replace("no-js", "js");
  window.addEventListener("load", function () {
    if (window.gmRevelar) return;
    var e = document.querySelectorAll(".revelar");
    for (var i = 0; i < e.length; i++) e[i].classList.add("revelar--visivel");
  });
})();
