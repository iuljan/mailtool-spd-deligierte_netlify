// PLATZHALTER-TEXTE. Hier kommen später die echten Formulierungen hinein.
// Jeder Baustein hat mehrere Varianten. Die Seite wählt zufällig eine aus,
// damit nicht alle Mails gleich lauten.
window.MAILTEXTE = {
  betreff: [
    '[Platzhalter Betreff, Variante 1]',
    '[Platzhalter Betreff, Variante 2]',
    '[Platzhalter Betreff, Variante 3]',
  ],
  anrede: [
    'Liebe Delegierte, lieber Delegierter,',
    'Hallo,',
    'Sehr geehrte Delegierte, sehr geehrter Delegierter,',
  ],
  einleitung: [
    '[Platzhalter Einleitung, Variante 1: Wer schreibt und warum zum Parteitag.]',
    '[Platzhalter Einleitung, Variante 2]',
  ],
  // Gründe, die die Leute ankreuzen können. "label" steht auf der Seite,
  // "varianten" sind die Absätze, die in die Mail kommen.
  gruende: [
    {
      id: 'mieterin',
      label: 'Ich wohne zur Miete bei einem großen Wohnungskonzern',
      varianten: ['[Platzhalter Absatz Mieter:in, Variante 1]', '[Platzhalter Absatz Mieter:in, Variante 2]'],
    },
    {
      id: 'volksentscheid',
      label: 'Ich habe 2021 beim Volksentscheid mit Ja gestimmt',
      varianten: ['[Platzhalter Absatz Volksentscheid, Variante 1]', '[Platzhalter Absatz Volksentscheid, Variante 2]'],
    },
    {
      id: 'mitglied',
      label: 'Ich bin SPD-Mitglied',
      varianten: ['[Platzhalter Absatz SPD-Mitglied, Variante 1]', '[Platzhalter Absatz SPD-Mitglied, Variante 2]'],
    },
    {
      id: 'miete',
      label: 'Meine Miete ist stark gestiegen',
      varianten: ['[Platzhalter Absatz Mietsteigerung, Variante 1]', '[Platzhalter Absatz Mietsteigerung, Variante 2]'],
    },
    {
      id: 'demokratie',
      label: 'Mir geht es um die Demokratie: Volksentscheide müssen gelten',
      varianten: ['[Platzhalter Absatz Demokratie, Variante 1]', '[Platzhalter Absatz Demokratie, Variante 2]'],
    },
  ],
  // Kern der Mail, kommt immer vor.
  forderung: [
    '[Platzhalter Forderung, Variante 1: Bitte sprechen Sie sich auf dem Parteitag gegen das Vergesellschaftungsverbot aus.]',
    '[Platzhalter Forderung, Variante 2]',
  ],
  schluss: [
    'Viele Grüße',
    'Mit freundlichen Grüßen',
    'Solidarische Grüße',
  ],
};
