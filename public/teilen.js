'use strict';
// Startseite: Text des Sharepics in die Zwischenablage kopieren.
(function () {
  const knopf = document.getElementById('post-kopieren');
  if (!knopf) return;
  const feld = document.getElementById('post-text');
  const meldung = document.getElementById('post-meldung');
  // Anonymer Zähler: nur "geklickt", einmal pro Seitenaufruf und Knopf.
  const gezaehlt = new Set();
  const zaehle = (art) => {
    if (gezaehlt.has(art)) return;
    gezaehlt.add(art);
    try { navigator.sendBeacon('/api/gesendet', JSON.stringify({ art })); } catch { /* egal */ }
  };
  const bild = document.getElementById('post-bild');
  if (bild) bild.addEventListener('click', () => zaehle('bild'));
  knopf.addEventListener('click', async () => {
    zaehle('text');
    try { await navigator.clipboard.writeText(feld.value); meldung.textContent = 'Text kopiert.'; }
    catch { feld.select(); meldung.textContent = 'Bitte den markierten Text von Hand kopieren.'; }
  });
})();
