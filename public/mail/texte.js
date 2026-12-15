// Textbausteine des Mail-Tools. Quelle: 2026-11-29_Website_Texte_Buendnis.md
// Jeder Baustein hat mehrere Varianten, die Seite wählt zufällig eine aus.
// "sie": Standardfassung. "du": Fassung im Parteiton, wenn "Ich bin SPD-Mitglied" angekreuzt ist.
window.MAILTEXTE = {
  sie: {
    betreff: [
      'Bitte stimmen Sie gegen das Sperrgesetz zu Artikel 15',
      'Gemeinwohl oder Konzerne? Meine Bitte zum Parteitag in Bremen',
      'Hände weg von Artikel 15: Bitte an Sie als Delegierte*n',
    ],
    anrede: [
      'Sehr geehrte Delegierte, sehr geehrter Delegierter,',
      'Liebe Delegierte, lieber Delegierter,',
      'Hallo,',
    ],
    einleitung: [
      'ich schreibe Ihnen, weil Sie im Januar in Bremen als Delegierte*r auf dem SPD-Bundesparteitag mitentscheiden, wohin Ihre Partei geht. Mir liegt dabei eine Frage besonders am Herzen: das geplante Sperrgesetz gegen Artikel 15 des Grundgesetzes.',
      'am 16. Januar beginnt in Bremen der SPD-Bundesparteitag, und Sie sind als Delegierte*r dabei. Deshalb wende ich mich an Sie: Die Bundesregierung plant ein Gesetz, das Vergesellschaftung nach Artikel 15 praktisch unmöglich machen würde. Ohne die Stimmen der SPD gibt es dieses Gesetz nicht.',
    ],
    forderung: [
      'Deshalb bitte ich Sie: Sprechen Sie sich auf dem Parteitag gegen das Sperrgesetz aus. Fragen Sie die Kandidat*innen für den Parteivorsitz, wie sie dazu stehen. Und setzen Sie sich dafür ein, dass die SPD diesem Gesetz weder im Kabinett noch im Bundestag zustimmt.',
      'Ich bitte Sie: Stellen Sie sich in Bremen gegen das Vergesellschaftungsverbot. Volksentscheide müssen respektiert werden, und Vergesellschaftung muss als Option für Wohnen, Gesundheit und Energie erhalten bleiben. Die SPD kann dieses Gesetz verhindern. Gemeinwohl oder Konzerne: Ich hoffe, Sie entscheiden sich für das Gemeinwohl.',
    ],
    schluss: ['Mit freundlichen Grüßen', 'Viele Grüße', 'Solidarische Grüße'],
  },
  du: {
    betreff: [
      'Bitte stimm in Bremen gegen das Sperrgesetz zu Artikel 15',
      'Gemeinwohl oder Konzerne? Eine Bitte von Genoss*in zu Genoss*in',
      'Hände weg von Artikel 15: Meine Bitte an dich als Delegierte*n',
    ],
    anrede: ['Liebe*r Genoss*in,', 'Hallo,', 'Liebe Delegierte, lieber Delegierter,'],
    einleitung: [
      'ich schreibe dir als Genoss*in, weil du im Januar in Bremen als Delegierte*r mitentscheidest, wohin unsere Partei geht. Mir liegt dabei eine Frage besonders am Herzen: das geplante Sperrgesetz gegen Artikel 15 des Grundgesetzes.',
      'am 16. Januar beginnt in Bremen unser Bundesparteitag, und du bist als Delegierte*r dabei. Deshalb wende ich mich an dich: Die Bundesregierung plant ein Gesetz, das Vergesellschaftung nach Artikel 15 praktisch unmöglich machen würde. Ohne die Stimmen der SPD gibt es dieses Gesetz nicht.',
    ],
    forderung: [
      'Deshalb bitte ich dich: Sprich dich auf dem Parteitag gegen das Sperrgesetz aus. Frag die Kandidat*innen für den Parteivorsitz, wie sie dazu stehen. Und setz dich dafür ein, dass die SPD diesem Gesetz weder im Kabinett noch im Bundestag zustimmt.',
      'Ich bitte dich: Stell dich in Bremen gegen das Vergesellschaftungsverbot. Volksentscheide müssen respektiert werden, und Vergesellschaftung muss als Option für Wohnen, Gesundheit und Energie erhalten bleiben. Unsere Partei kann dieses Gesetz verhindern. Gemeinwohl oder Konzerne: Ich hoffe, du entscheidest dich für das Gemeinwohl.',
    ],
    schluss: ['Solidarische Grüße', 'Mit solidarischen Grüßen', 'Viele Grüße'],
  },
  // Wer diesen Grund ankreuzt, bekommt die Du-Fassung.
  duBeiGrund: 'mitglied',
  // Gründe zum Ankreuzen. Ich-Form, passen zu beiden Fassungen.
  gruende: [
    {
      id: 'mieterin',
      label: 'Ich wohne zur Miete bei einem großen Wohnungskonzern',
      varianten: [
        'Ich wohne zur Miete bei einem großen Wohnungskonzern. Ich erlebe, was es heißt, wenn mein Zuhause vor allem Rendite bringen soll: Die Miete steigt, Reparaturen dauern ewig.',
        'Meine Wohnung gehört einem großen Konzern. Für ihn bin ich vor allem eine Einnahmequelle für seine Anleger*innen. Artikel 15 ist für mich die Hoffnung, dass sich das ändern kann.',
      ],
    },
    {
      id: 'miete',
      label: 'Meine Miete ist stark gestiegen',
      varianten: [
        'Meine Miete ist in den letzten Jahren stark gestiegen. Jede Erhöhung ist für mich eine Lohnkürzung.',
        'Von meinem Einkommen bleibt nach der Miete immer weniger übrig. Was nützt ein höherer Lohn, wenn die Miete ihn auffrisst?',
      ],
    },
    {
      id: 'volksentscheid',
      label: 'Ich habe 2021 beim Volksentscheid mit Ja gestimmt',
      varianten: [
        '2021 habe ich beim Berliner Volksentscheid mit Ja gestimmt, wie über eine Million andere. Ich erwarte, dass diese Entscheidung umgesetzt und nicht per Bundesgesetz verboten wird.',
        'Ich war eine*r von über einer Million Menschen, die 2021 beim Volksentscheid mit Ja gestimmt haben. Ein Sperrgesetz würde unsere Stimme nachträglich wertlos machen.',
      ],
    },
    {
      id: 'mitglied',
      label: 'Ich bin SPD-Mitglied',
      varianten: [
        'Ich bin selbst SPD-Mitglied. Ich will nicht, dass meine Partei ein Gesetz mitträgt, das Konzerne schützt und Volksentscheide aushebelt.',
        'Als SPD-Mitglied bitte ich dich: Lass nicht zu, dass ausgerechnet unsere Partei Artikel 15 begräbt.',
      ],
    },
    {
      id: 'gewerkschaft',
      label: 'Ich bin Gewerkschafter*in',
      varianten: [
        'Ich bin Gewerkschafter*in. Gute Arbeit braucht bezahlbares Wohnen, und jede Mieterhöhung frisst die Lohnerhöhungen auf, die wir erkämpfen.',
        'Als Gewerkschafter*in weiß ich: Was wir in Tarifrunden erkämpfen, nehmen uns die Wohnungskonzerne über die Miete wieder ab.',
      ],
    },
    {
      id: 'daseinsvorsorge',
      label: 'Mir geht es um Daseinsvorsorge: Pflege, Energie, Gesundheit',
      varianten: [
        'Mir geht es um mehr als Wohnen. Auch Krankenhäuser, Pflege und Energie gehören in gemeinsame Hand statt an die Börse. Ein Sperrgesetz würde diesen Weg für alle Bereiche verbauen.',
        'Wohnen ist Daseinsvorsorge, wie Wasser, Strom und Gesundheit. Über das, was wir zum Leben brauchen, müssen wir demokratisch entscheiden dürfen.',
      ],
    },
    {
      id: 'demokratie',
      label: 'Mir geht es um die Demokratie',
      varianten: [
        'Für mich ist das eine Frage der Demokratie. Was Menschen per Volksentscheid beschließen, muss umgesetzt werden dürfen.',
        'Eine Demokratie darf nicht an der Eigentumsfrage enden. Artikel 15 steht im Grundgesetz, und ein einfaches Gesetz darf ihn nicht aushebeln.',
      ],
    },
    {
      id: 'wohnungssuche',
      label: 'Ich finde keine bezahlbare Wohnung',
      varianten: [
        'Ich suche seit Monaten eine Wohnung und finde nichts, was ich mir leisten kann. Der Markt allein löst dieses Problem nicht, das sehe ich jeden Tag.',
        'Bei jeder Besichtigung stehe ich mit Dutzenden anderen in der Schlange, und die Mieten liegen weit über dem, was ich zahlen kann. So kann es nicht weitergehen.',
      ],
    },
    {
      id: 'verdraengung',
      label: 'Ich habe Angst, verdrängt zu werden',
      varianten: [
        'Ich habe Angst, mein Zuhause zu verlieren. Nach Modernisierungen und Mieterhöhungen können sich viele in meiner Nachbarschaft ihr Viertel nicht mehr leisten.',
        'In meiner Nachbarschaft müssen immer mehr Menschen wegziehen, weil sie die Miete nicht mehr zahlen können. Ich frage mich, wann ich an der Reihe bin.',
      ],
    },
    {
      id: 'gesundheit',
      label: 'Ich arbeite in Pflege oder Krankenhaus',
      varianten: [
        'Ich arbeite im Gesundheitswesen und sehe jeden Tag, was passiert, wenn Krankenhäuser und Pflege Rendite bringen müssen: Personal fehlt, und Patient*innen bezahlen den Preis.',
        'Als Beschäftigte*r in der Pflege erlebe ich, wie Profitdruck gute Versorgung verhindert. Artikel 15 hält den Weg offen, das zu ändern.',
      ],
    },
    {
      id: 'waehlerin',
      label: 'Ich habe die SPD gewählt',
      varianten: [
        'Ich habe die SPD gewählt, weil sie für bezahlbares Wohnen und soziale Gerechtigkeit eintritt. Ein Gesetz, das Vergesellschaftung verbietet, wäre das Gegenteil davon.',
        'Bei der letzten Wahl habe ich der SPD meine Stimme gegeben. Ich erwarte, dass sie sich jetzt an die Seite der Mieter*innen stellt und nicht an die Seite der Konzerne.',
      ],
    },
    {
      id: 'region',
      label: 'Ich wohne hier in der Region',
      varianten: [
        'Ich wohne in dieser Region und wende mich deshalb ganz bewusst an die Delegierten, die uns hier auf dem Parteitag vertreten.',
        'Ich lebe hier vor Ort. Deshalb ist es mir wichtig, dass die Delegierten aus meiner Region wissen, was die Menschen hier bewegt.',
      ],
    },
    {
      id: 'tradition',
      label: 'Artikel 15 ist sozialdemokratisches Erbe',
      varianten: [
        'Artikel 15 steht seit 1949 im Grundgesetz, die Sozialdemokratie hat ihn im Parlamentarischen Rat mit erkämpft. Es wäre bitter, wenn ausgerechnet die SPD ihn heute begräbt.',
        'Schon das Godesberger Programm nannte Gemeineigentum eine legitime Form öffentlicher Kontrolle. Dieses Erbe sollte die SPD verteidigen, nicht per Gesetz abschaffen.',
      ],
    },
  ],
};
