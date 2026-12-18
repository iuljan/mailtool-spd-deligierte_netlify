'use strict';
// Startseite: Text des Sharepics in die Zwischenablage kopieren.
(function () {
  const knopf = document.getElementById('post-kopieren');
  if (!knopf) return;
  const feld = document.getElementById('post-text');
  const meldung = document.getElementById('post-meldung');
  knopf.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(feld.value); meldung.textContent = 'Text kopiert.'; }
    catch { feld.select(); meldung.textContent = 'Bitte den markierten Text von Hand kopieren.'; }
  });
})();
