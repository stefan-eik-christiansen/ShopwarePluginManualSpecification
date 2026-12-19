# Manifest-Tests

[English](README.md) · **Deutsch**

Führe im Repository mit Node.js 20 oder neuer `npm ci` und `npm test` aus.
Die Tests kompilieren das lokale Schema nach Draft 2020-12 mit Ajv und
ajv-formats. Beim Testlauf werden keine externen Schemas abgerufen.

Das Schema prüft Locale-Syntax und eindeutige Fallback-Einträge. Es verlangt .md-Dateien und aktivierte URI-Formatprüfungen. Die Locale-Tests demonstrieren die Auswahl und prüfen Verfügbarkeit und Position der Standardsprache separat. Sie testen weder den Admin-Renderer noch die Registrierung der Sprachcodes.

Erfolgreiche Schematests allein belegen keine Konformität. Gesondert zu prüfen
sind doppelte Schlüssel vor dem Parsen, die Verfügbarkeit der Standard-Locale,
eindeutige Kapitel-IDs, die Einhaltung der Verzeichnisgrenzen nach Normalisierung,
vorhandene Dateien, Sprungziele und registrierte Routen.
