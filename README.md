# Vergesellschaftung verteidigen. Hände weg vom Grundgesetz (Demo für Netlify)

Statische Demo-Version der Bündnis-Webseite: Landing Page (`/`) und Mail-Tool an die Delegierten des SPD-Bundesparteitags (`/mail/`). Gedacht, um Aufbau, Design und Ablauf zu zeigen.

**Unterschied zur echten Version:** Hier gibt es keinen Server. Das Mail-Tool nutzt erfundene Beispieldaten aus `public/mail/demo-daten.js`:

- Jede fünfstellige PLZ liefert Beispiel-Delegierte (Adressen @example.org).
- PLZ mit **2** am Anfang: die PLZ gehört zu zwei Gliederungen, man wählt selbst aus.
- PLZ mit **9** am Anfang: keine Delegierten bekannt, stattdessen die Adresse der Geschäftsstelle.

Die echte Version mit geschützter PLZ-Abfrage und Abfragebegrenzung liegt im privaten Repo `mailtool-spd-delegierte` (Docker/Coolify).

**Wichtig:** Dieses Repo ist öffentlich. Keine echten Delegiertendaten hier ablegen.

## Auf Netlify veröffentlichen

1. In Netlify *Add new site → Import an existing project → GitHub* und dieses Repo wählen.
2. Die Einstellungen kommen aus `netlify.toml` (Publish directory `public`, kein Build-Befehl). Einfach *Deploy* klicken.

## Inhalt

- `public/index.html`: Landing Page (Texte sind Platzhalter)
- `public/mail/`: Mail-Tool, Textbausteine in `texte.js`
- `public/style.css`: Corporate Design (Knallgrün #00D44F, Elektrolila #7A1FFF, Schwarz #121212, Papier #F4F1E8)
- `public/fonts/`: Archivo und Archivo Black (SIL Open Font License), lokal eingebunden
