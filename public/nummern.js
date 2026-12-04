// Textnummern (S01, M05, G1a …) zur Abstimmung im Team ein- und ausblenden.
// Einschalten: Seite mit ?nummern aufrufen, z. B. https://vergesellschaftung-verteidigen.de/?nummern
// Ausschalten: ?nummern=aus
// Die Einstellung merkt sich der Browser, sie gilt dann auch auf den anderen Seiten.
(function () {
  var p = new URLSearchParams(location.search);
  var an = null;
  try { an = localStorage.getItem('nummern') === 'an'; } catch (e) {}
  if (p.has('nummern')) {
    an = !/^(aus|0|nein|off)$/i.test(p.get('nummern'));
    try { localStorage.setItem('nummern', an ? 'an' : 'aus'); } catch (e) {}
  }
  if (an) document.documentElement.classList.add('nummern');
})();
