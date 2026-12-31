// Knop voor lichte en donkere modus.
// Het korte script in de <head> van elke pagina zet een bewaarde keuze al vóór het tekenen.
(function () {
  var root = document.documentElement;
  var knop = document.querySelector('.modusknop');
  var systeem = window.matchMedia('(prefers-color-scheme: dark)');
  if (!knop) return;

  function isDonker() {
    return root.dataset.modus ? root.dataset.modus === 'donker' : systeem.matches;
  }

  function werkBij() {
    var tekst = isDonker() ? 'Lichte modus inschakelen' : 'Donkere modus inschakelen';
    knop.setAttribute('aria-label', tekst);
    knop.title = tekst;
  }

  knop.addEventListener('click', function () {
    root.dataset.modus = isDonker() ? 'licht' : 'donker';
    try { localStorage.setItem('modus', root.dataset.modus); } catch (e) { /* opslag geblokkeerd */ }
    werkBij();
  });

  systeem.addEventListener('change', werkBij);
  werkBij();
})();
