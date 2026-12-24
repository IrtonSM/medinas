/* Ambiente de homologação: isola navegação e metadados sem alterar produção. */
(function () {
  var prefix = "/homologacao";
  if (location.pathname !== prefix && location.pathname.indexOf(prefix + "/") !== 0) return;

  var rootHost = "garagemedina.com.br";
  var saveiroHost = "saveiro.garagemedina.com.br";

  function stagingUrl(url) {
    if (!/^https?:\\/\\//i.test(url)) return url;
    try {
      var parsed = new URL(url, location.href);
      if (parsed.hostname === rootHost) {
        parsed.pathname = prefix + (parsed.pathname === "/" ? "/" : parsed.pathname);
      } else if (parsed.hostname === saveiroHost) {
        parsed.pathname = prefix + "/saveiro" + (parsed.pathname === "/" ? "/" : parsed.pathname);
      } else {
        return url;
      }
      return parsed.pathname + parsed.search + parsed.hash;
    } catch (_) {
      return url;
    }
  }

  document.querySelectorAll("a[href]").forEach(function (link) {
    link.setAttribute("href", stagingUrl(link.getAttribute("href")));
    if (link.hostname === rootHost || link.hostname === saveiroHost) {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });

  document.querySelectorAll('link[rel="canonical"], meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]').forEach(function (item) {
    var attr = item.tagName === "LINK" ? "href" : "content";
    var value = item.getAttribute(attr);
    if (value) item.setAttribute(attr, stagingUrl(value));
  });

  var robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.setAttribute("content", "noindex, nofollow, noarchive");

  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (node) {
    try {
      var data = JSON.parse(node.textContent);
      function rewrite(value) {
        if (Array.isArray(value)) return value.map(rewrite);
        if (value && typeof value === "object") {
          Object.keys(value).forEach(function (key) { value[key] = rewrite(value[key]); });
          return value;
        }
        return typeof value === "string" ? stagingUrl(value) : value;
      }
      node.textContent = JSON.stringify(rewrite(data));
    } catch (_) {}
  });
})();
