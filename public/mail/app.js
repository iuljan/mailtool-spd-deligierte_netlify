'use strict';
(function () {
  const T = window.MAILTEXTE;
  const $ = (id) => document.getElementById(id);

  const zustand = {
    empfaenger: [],      // [{name, funktion, email, gliederung}]
    auswahl: {},         // Variante je Baustein, bleibt stabil bis "Neu formulieren"
    textBearbeitet: false,
  };

  const zufall = (liste) => liste[Math.floor(Math.random() * liste.length)];

  function neueAuswahl() {
    zustand.auswahl = {
      betreff: zufall(T.betreff),
      anrede: zufall(T.anrede),
      einleitung: zufall(T.einleitung),
      forderung: zufall(T.forderung),
      schluss: zufall(T.schluss),
      gruende: Object.fromEntries(T.gruende.map((g) => [g.id, zufall(g.varianten)])),
    };
    // Reihenfolge der Gründe ebenfalls mischen
    zustand.auswahl.reihenfolge = T.gruende.map((g) => g.id).sort(() => Math.random() - 0.5);
  }

  // ---------- Schritt 1: PLZ ----------
  $('plz-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const plz = $('plz').value.trim();
    const meldung = $('plz-meldung');
    meldung.className = 'meldung';
    meldung.textContent = 'Suche …';
    $('empfaenger').replaceChildren();
    try {
      // Demo-Version: Beispieldaten statt Serverabfrage
      const daten = await window.DEMO.abfrage(plz);
      zeigeEmpfaenger(daten);
    } catch (err) {
      meldung.className = 'meldung fehler';
      meldung.textContent = err.message;
      zeigeSchritte(false);
    }
  });

  function zeigeEmpfaenger(daten) {
    const meldung = $('plz-meldung');
    const box = $('empfaenger');
    if (!daten.gliederungen.length) {
      meldung.className = 'meldung fehler';
      meldung.textContent = 'Für diese Postleitzahl haben wir noch keine Delegierten. [Platzhalter: Hinweis auf allgemeine Adresse]';
      zeigeSchritte(false);
      return;
    }
    meldung.textContent = daten.gliederungen.length > 1
      ? 'Deine Postleitzahl gehört zu mehreren Gliederungen. Wähle aus, wem du schreiben willst.'
      : 'Diese Delegierten vertreten deine Region:';

    for (const g of daten.gliederungen) {
      const block = document.createElement('div');
      block.className = 'gliederung';
      const h = document.createElement('h3');
      h.textContent = g.name + (g.landesverband ? ' (' + g.landesverband + ')' : '');
      block.append(h);

      const personen = g.delegierte.length
        ? g.delegierte
        : (g.ersatz_email ? [{ name: 'Geschäftsstelle ' + g.name, funktion: 'mit der Bitte um Weiterleitung an die Delegierten', email: g.ersatz_email }] : []);

      for (const p of personen) {
        const label = document.createElement('label');
        label.className = 'option';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = daten.gliederungen.length === 1; // bei mehreren Gliederungen selbst wählen
        cb.dataset.email = p.email;
        cb.dataset.name = p.name;
        cb.addEventListener('change', aktualisiereEmpfaenger);
        const text = document.createElement('span');
        text.textContent = p.name;
        if (p.funktion) {
          const s = document.createElement('small');
          s.textContent = p.funktion;
          text.append(s);
        }
        label.append(cb, text);
        block.append(label);
      }
      box.append(block);
    }
    if (!zustand.auswahl.betreff) neueAuswahl();
    aktualisiereEmpfaenger();
    zeigeSchritte(true);
    erzeugeMail();
  }

  function aktualisiereEmpfaenger() {
    zustand.empfaenger = [...document.querySelectorAll('#empfaenger input:checked')]
      .map((cb) => ({ email: cb.dataset.email, name: cb.dataset.name }));
    aktualisiereSenden();
  }

  function zeigeSchritte(an) {
    for (const id of ['schritt-gruende', 'schritt-vorschau', 'schritt-senden']) $(id).hidden = !an;
  }

  // ---------- Schritt 2: Gründe ----------
  for (const g of T.gruende) {
    const label = document.createElement('label');
    label.className = 'option';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = g.id;
    cb.addEventListener('change', erzeugeMailWennUnbearbeitet);
    const span = document.createElement('span');
    span.textContent = g.label;
    label.append(cb, span);
    $('gruende').append(label);
  }
  for (const id of ['eigener-satz', 'absender-name', 'absender-ort']) {
    $(id).addEventListener('input', erzeugeMailWennUnbearbeitet);
  }

  // ---------- Schritt 3: Mail zusammensetzen ----------
  function erzeugeMail() {
    const a = zustand.auswahl;
    const gewaehlt = new Set([...document.querySelectorAll('#gruende input:checked')].map((cb) => cb.value));
    const absaetze = [a.anrede, a.einleitung];
    for (const id of a.reihenfolge) if (gewaehlt.has(id)) absaetze.push(a.gruende[id]);
    const eigen = $('eigener-satz').value.trim();
    if (eigen) absaetze.push(eigen);
    absaetze.push(a.forderung);
    const name = $('absender-name').value.trim();
    const ort = $('absender-ort').value.trim();
    absaetze.push([a.schluss, name, ort].filter(Boolean).join('\n'));

    $('betreff').value = a.betreff;
    $('text').value = absaetze.join('\n\n');
    zustand.textBearbeitet = false;
    aktualisiereSenden();
  }

  function erzeugeMailWennUnbearbeitet() {
    if (!zustand.textBearbeitet) erzeugeMail();
    else hinweis('Du hast den Text von Hand geändert. Mit „Neu formulieren“ wird er neu zusammengesetzt.');
  }

  $('text').addEventListener('input', () => { zustand.textBearbeitet = true; aktualisiereSenden(); });
  $('betreff').addEventListener('input', aktualisiereSenden);
  $('neu-mischen').addEventListener('click', () => { neueAuswahl(); erzeugeMail(); hinweis(''); });

  // ---------- Schritt 4: Senden ----------
  function mailtoLink() {
    const an = zustand.empfaenger.map((e) => e.email).join(',');
    return 'mailto:' + an +
      '?subject=' + encodeURIComponent($('betreff').value) +
      '&body=' + encodeURIComponent($('text').value);
  }

  function aktualisiereSenden() {
    const link = $('mailto');
    if (!zustand.empfaenger.length) {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      hinweis('Bitte wähle oben mindestens eine Person aus.');
      return;
    }
    link.removeAttribute('aria-disabled');
    const url = mailtoLink();
    link.href = url;
    // Manche Mailprogramme kürzen sehr lange Links.
    if (url.length > 1900) hinweis('Die Mail ist recht lang. Falls Text fehlt, nutze „Text kopieren“.');
    else if (!zustand.textBearbeitet) hinweis('');
  }

  async function kopiere(text, was) {
    try { await navigator.clipboard.writeText(text); hinweis(was + ' kopiert.'); }
    catch { hinweis('Kopieren hat nicht geklappt. Bitte markiere den Text von Hand.'); }
  }
  $('kopieren-adressen').addEventListener('click', () => kopiere(zustand.empfaenger.map((e) => e.email).join(', '), 'Adressen'));
  $('kopieren-text').addEventListener('click', () => kopiere($('betreff').value + '\n\n' + $('text').value, 'Text'));

  function hinweis(t) { $('senden-meldung').textContent = t; }
})();
