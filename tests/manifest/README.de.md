# Manifest-Tests

[English](README.md) · **Deutsch**

Führe im Repository mit Node.js 20 oder neuer `npm ci` und `npm test` aus.
Die Tests kompilieren das lokale Schema nach Draft 2020-12 mit Ajv und
ajv-formats. Beim Testlauf werden keine externen Schemas abgerufen.

Das Locale-Muster ist bis Abschnitt 9 vorläufig. Bis Abschnitt 8 akzeptiert
das Schema relative Dokumentpfade ohne Vorgabe einer Markdown-Dateiendung.
Für die URI-Prüfung muss die Formatvalidierung aktiviert sein.

Erfolgreiche Schematests allein belegen keine Konformität. Gesondert zu prüfen
sind doppelte Schlüssel vor dem Parsen, die Verfügbarkeit der Standard-Locale,
eindeutige Kapitel-IDs, die Einhaltung der Verzeichnisgrenzen nach Normalisierung,
vorhandene Dateien, Sprungziele und registrierte Routen.
