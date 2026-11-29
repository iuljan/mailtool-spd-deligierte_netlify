// DEMO-DATEN. Diese Version läuft ohne Server, z. B. auf Netlify.
// Jede fünfstellige PLZ liefert erfundene Beispiel-Delegierte, damit man den Ablauf zeigen kann.
// Die echte Version fragt stattdessen den Server ab (/api/delegierte?plz=…), siehe Repo mailtool-spd-delegierte.
window.DEMO = (function () {
  const vornamen = ['Erika', 'Max', 'Alex', 'Sam', 'Kim', 'Robin', 'Jule', 'Deniz', 'Mia', 'Ole'];
  const nachnamen = ['Muster', 'Platzhalter', 'Beispiel', 'Test', 'Probe', 'Vorlage', 'Entwurf', 'Schema'];
  const funktionen = ['MdB', 'MdL', 'Bezirksverordnete:r', 'Stadtrat/Stadträtin', 'Ortsvereinsvorsitz', ''];

  function personen(seed, anzahl) {
    const liste = [];
    for (let i = 0; i < anzahl; i++) {
      const v = vornamen[(seed + i * 3) % vornamen.length];
      const n = nachnamen[(seed * 7 + i) % nachnamen.length];
      liste.push({ name: v + ' ' + n, funktion: funktionen[(seed + i) % funktionen.length], email: (v + '.' + n).toLowerCase() + '@example.org' });
    }
    return liste;
  }

  function gliederung(id, nr, anzahl) {
    return {
      id, name: 'Unterbezirk Beispiel ' + nr, landesverband: 'Beispiel-Landesverband',
      delegierte: personen(nr, anzahl),
      ersatz_email: anzahl === 0 ? 'geschaeftsstelle-' + id + '@example.org' : null,
    };
  }

  return {
    async abfrage(plz) {
      await new Promise((r) => setTimeout(r, 300)); // kurze „Ladezeit“ wie beim Server
      if (!/^\d{5}$/.test(plz)) throw new Error('Bitte eine fünfstellige Postleitzahl eingeben.');
      const ziffer = parseInt(plz[0], 10);
      const nr = parseInt(plz.slice(0, 2), 10);
      // 2xxxx: PLZ liegt in zwei Gliederungen (Auswahl zeigen)
      if (ziffer === 2) return { plz, gliederungen: [gliederung('a' + nr, nr, 2), gliederung('b' + nr, nr + 1, 3)] };
      // 9xxxx: keine Delegierten bekannt, Geschäftsstelle als Ersatz
      if (ziffer === 9) return { plz, gliederungen: [gliederung('g' + nr, nr, 0)] };
      return { plz, gliederungen: [gliederung('u' + nr, nr, 2 + (nr % 3))] };
    },
  };
})();
