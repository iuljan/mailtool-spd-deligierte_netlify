'use strict';
(function () {
  const T = window.MAILTEXTE;
  const $ = (id) => document.getElementById(id);

  const zustand = {
    empfaenger: [],      // [{name, funktion, email, gliederung}]
    auswahl: {},         // Variante je Baustein, bleibt stabil bis "Neu formulieren"
    textBearbeitet: false,
  };

  const zufallsIndex = () => Math.floor(Math.random() * 1000);
  const waehle = (liste, i) => liste[i % liste.length];
  // Textnummern für die Abstimmung. Verschwinden, wenn die Klasse "nummern" am <html> entfernt wird.
  const NUMMERN = document.documentElement.classList.contains('nummern');
  const KUERZEL = { betreff: 'B', anrede: 'A', einleitung: 'E', forderung: 'F', schluss: 'S' };
  const mitNr = (code, text) => (NUMMERN ? '[' + code + '] ' + text : text);
  // Baustein aus Sie- oder Du-Fassung holen, z. B. SB2 = Sie-Fassung, Betreff, Variante 2
  const baustein = (F, fassung, teil, i) => {
    const liste = F[teil]; const k = i % liste.length;
    return mitNr((fassung === 'du' ? 'D' : 'S') + KUERZEL[teil] + (k + 1), liste[k]);
  };

  // Es werden nur Zufallszahlen gespeichert. So bleibt die Variante stabil,
  // auch wenn zwischen Sie- und Du-Fassung gewechselt wird.
  function neueAuswahl() {
    zustand.auswahl = {
      betreff: zufallsIndex(), anrede: zufallsIndex(), einleitung: zufallsIndex(),
      forderung: zufallsIndex(), schluss: zufallsIndex(),
      gruende: Object.fromEntries(T.gruende.map((g) => [g.id, zufallsIndex()])),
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

    // Höchstens MAX_VORAUSWAHL zufällig gewählte Personen vorankreuzen: Mails an wenige
    // Empfänger*innen wirken persönlicher, landen seltener im Spam und verteilen sich
    // gleichmäßiger auf alle Delegierten. Weitere können selbst angekreuzt werden.
    const MAX_VORAUSWAHL = Infinity; // alle vorankreuzen; für eine zufällige Auswahl z. B. 5 eintragen
    const vorauswahl = new Set();
    if (daten.gliederungen.length === 1) {
      const g0 = daten.gliederungen[0];
      const alle = g0.delegierte.length ? g0.delegierte.map((p) => p.email + '|' + p.name) : ['ersatz'];
      for (let i = alle.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [alle[i], alle[j]] = [alle[j], alle[i]]; }
      alle.slice(0, MAX_VORAUSWAHL).forEach((k) => vorauswahl.add(k));
      if (g0.delegierte.length > MAX_VORAUSWAHL) {
        meldung.textContent = 'Diese ' + g0.delegierte.length + ' Delegierten vertreten deine Region. ' +
          MAX_VORAUSWAHL + ' davon haben wir zufällig ausgewählt. Du kannst weitere ankreuzen oder die Auswahl ändern.';
      }
    }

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
        // bei mehreren Gliederungen selbst wählen
        cb.checked = vorauswahl.has(g.delegierte.length ? p.email + '|' + p.name : 'ersatz');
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
    span.dataset.nr = 'G' + (T.gruende.indexOf(g) + 1);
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
    const fassung = gewaehlt.has(T.duBeiGrund) ? 'du' : 'sie'; // Du-Fassung für SPD-Mitglieder
    const F = T[fassung];
    const absaetze = [baustein(F, fassung, 'anrede', a.anrede), baustein(F, fassung, 'einleitung', a.einleitung)];
    // Gründe in gemischter Reihenfolge, SPD-Mitglied immer zuerst
    const reihenfolge = [...a.reihenfolge].sort((x, y) => (y === T.duBeiGrund) - (x === T.duBeiGrund));
    for (const id of reihenfolge) {
      if (!gewaehlt.has(id)) continue;
      const g = T.gruende.find((x) => x.id === id);
      const gi = T.gruende.indexOf(g) + 1, k = a.gruende[id] % g.varianten.length;
      absaetze.push(mitNr('G' + gi + 'abc'[k], g.varianten[k]));
    }
    const eigen = $('eigener-satz').value.trim();
    if (eigen) absaetze.push(eigen);
    absaetze.push(baustein(F, fassung, 'forderung', a.forderung));
    const name = $('absender-name').value.trim();
    const ort = $('absender-ort').value.trim();
    absaetze.push([baustein(F, fassung, 'schluss', a.schluss), name, ort].filter(Boolean).join('\n'));

    $('betreff').value = baustein(F, fassung, 'betreff', a.betreff);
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
  $('neu-mischen').addEventListener('click', () => {
    if (zustand.textBearbeitet && !confirm('Du hast den Text von Hand geändert. Diese Änderungen gehen verloren. Trotzdem neu formulieren?')) return;
    neueAuswahl(); erzeugeMail(); hinweis('');
  });

  // ---------- Schritt 4: Senden ----------
  function mailtoLink() {
    // Alle Empfänger*innen ins BCC, das An-Feld bleibt leer: Die Delegierten sehen nicht,
    // wer die Mail noch bekommen hat. Sammeladressen nur einmal.
    const bcc = [...new Set(zustand.empfaenger.map((e) => e.email))].join(',');
    return 'mailto:?bcc=' + bcc +
      '&subject=' + encodeURIComponent($('betreff').value) +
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
  $('kopieren-adressen').addEventListener('click', () => {
    kopiere(zustand.empfaenger.map((e) => e.email).join(', '), 'Adressen');
    zaehle();
  });
  $('kopieren-text').addEventListener('click', () => kopiere($('betreff').value + '\n\n' + $('text').value, 'Text'));

  $('mailto').addEventListener('click', () => { $('danke').hidden = false; zaehle(); });

  // Anonymer Zähler: nur "geklickt" und Zahl der Adressen, keine Namen, kein Text.
  // Dieselbe Auswahl wird pro Seitenaufruf nur einmal gezählt.
  const gezaehlt = new Set();
  function zaehle() {
    const adressen = [...new Set(zustand.empfaenger.map((e) => e.email))];
    const schluessel = adressen.sort().join(',');
    if (!adressen.length || gezaehlt.has(schluessel)) return;
    gezaehlt.add(schluessel);
    try { navigator.sendBeacon('/api/gesendet', JSON.stringify({ adressen: adressen.length })); } catch { /* egal */ }
  }

  // ---------- Teilen ----------
  const TEILEN_URL = location.origin + '/mail/';
  const TEILEN_TEXT = 'Ich habe gerade den SPD-Delegierten geschrieben: Hände weg von Artikel 15! Mach mit, das dauert zwei Minuten:';
  $('teilen-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(TEILEN_TEXT + ' ' + TEILEN_URL);
  $('teilen-telegram').href = 'https://t.me/share/url?url=' + encodeURIComponent(TEILEN_URL) + '&text=' + encodeURIComponent(TEILEN_TEXT);
  if (navigator.share) {
    $('teilen').hidden = false; // auf dem Handy: Signal, Instagram usw. über das Teilen-Menü
    $('teilen').addEventListener('click', () => navigator.share({ text: TEILEN_TEXT, url: TEILEN_URL }).catch(() => {}));
  }
  $('teilen-kopieren').addEventListener('click', () => kopiere(TEILEN_TEXT + ' ' + TEILEN_URL, 'Link'));

  function hinweis(t) { $('senden-meldung').textContent = t; }
})();
