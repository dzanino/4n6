/* Stránka sa presťahovala na forensika.eu. Jazyk, kotva aj parametre v adrese ostávajú. */
(function () {
  var l = document.querySelector('link[rel="canonical"]'), q = location.search;
  if (!l || location.hostname !== 'dzanino.github.io' || l.href.indexOf('https://forensika.eu/') !== 0) return;
  try { var j = localStorage.getItem('littleye-lang'); if (!q && j && location.pathname.indexOf('/littlEyeAI/') === 0) q = '?lang=' + j; } catch (e) {}
  location.replace(l.href + q + location.hash);
})();
