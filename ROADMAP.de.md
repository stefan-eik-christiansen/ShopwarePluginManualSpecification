# Roadmap

[English](ROADMAP.md) · **Deutsch**

Documentation Standard for Shopware Extensions

Diese Roadmap beschreibt die geplante Weiterentwicklung der
Spezifikation und ihrer Referenzimplementierung.

Die Prioritäten können sich aufgrund praktischer Erfahrungen,
Rückmeldungen aus der Community und unabhängiger Implementierungen
ändern.


## Spezifikation

### 0.1.0 – Independent Draft

- [x] Terminologie und Konformitätsanforderungen definieren.
- [x] Konventionen für die Verzeichnisstruktur festlegen.
- [x] Maschinenlesbares Manifest definieren.
- [x] Versioniertes JSON-Schema bereitstellen.
- [x] Markdown-Profil und Anforderungen an das Rendering definieren.
- [x] Lokalisierung und Sprachfallbacks definieren.
- [x] Konventionen für die Administration-Integration festlegen.
- [x] Anforderungen an Navigation und Auffindbarkeit definieren.
- [x] Konventionen für die Verwendung von Assets definieren.
- [x] Anforderungen an Barrierefreiheit, Sicherheit und Datenschutz festlegen.
- [x] Anforderungen an Performance und Versionierung definieren.
- [x] Anforderungen an Validierung und Erweiterbarkeit festlegen.
- [x] Maschinenlesbare Anforderungsdefinitionen generieren.
- [x] Minimale und mehrsprachige Beispiele bereitstellen.
- [x] Automatisierte Konsistenzprüfungen einrichten.
- [ ] Projektwebsite veröffentlichen.
- [ ] Ersten Spezifikationsentwurf als Release veröffentlichen.


### Zukünftige Überarbeitungen

- [ ] Rückmeldungen von Entwicklern und Händlern auswerten.
- [ ] Unabhängige Implementierungen evaluieren.
- [ ] Möglichkeiten kontextbezogener Dokumentation untersuchen.
- [ ] Standardisierte Routenparameter für Kapitel und Sprachwahl evaluieren.
- [ ] Möglichkeiten einer nativen Integration in die Administration untersuchen.
- [ ] Wiederverwendbare Konformitäts-Badges und grafische Ressourcen bereitstellen.
- [ ] Kompatibilität mit weiteren Plattformversionen evaluieren.
- [ ] Unterstützung weiterer Erweiterungstypen evaluieren.


### 1.0.0 – Stabile Spezifikation

Die erste stabile Veröffentlichung soll auf praktischen Erfahrungen
mit dem Spezifikationsentwurf und Rückmeldungen aus unabhängigen
Implementierungen aufbauen.

Ziel ist ein stabiler, interoperabler und wartbarer Standard mit
vorhersehbaren Kompatibilitätsregeln.


## Referenzimplementierung

Die Referenzimplementierung wird in einem eigenen Repository gepflegt
und folgt einem unabhängigen Veröffentlichungszyklus.

[Plugin Manual for Shopware](https://github.com/stefan-eik-christiansen/ShopwarePluginManual/blob/main/README.de.md)


### Initiale Implementierung

- [ ] Bestehende Implementierung an die Spezifikation 0.1.0 anpassen.
- [ ] Wiederverwendbare Integration mittels Copy-and-paste bereitstellen.
- [ ] Manifestbasierte Erkennung der Dokumentation unterstützen.
- [ ] Markdown während des Builds rendern.
- [ ] Mehrsprachige Anleitungen und Sprachfallbacks unterstützen.
- [ ] Eigenständige Administrationsseite bereitstellen.
- [ ] Einklappbares Inhaltsverzeichnis auf der rechten Seite implementieren.
- [ ] Hierarchische Kapitel und automatische Sprungmarken unterstützen.
- [ ] Interne Dokumentnavigation und Deep Links unterstützen.
- [ ] Responsive lokale Assets unterstützen.
- [ ] Bearbeitungszustand beim Öffnen einer Anleitung erhalten.
- [ ] Installierte Erweiterungsversion anzeigen.


### Performance

- [ ] Anleitungsinhalte über dynamische Imports laden.
- [ ] Sprachspezifische Ressourcen bedarfsgerecht laden.
- [ ] Dokumentationsspezifische Abhängigkeiten bedarfsgerecht laden.
- [ ] Lazy Loading für Medien implementieren.
- [ ] Bereits geladene Dokumentation bei Bedarf wiederverwenden.


### Zukünftige Verbesserungen

- [ ] Volltextsuche mit Suchindexgenerierung während des Builds.
- [ ] Bildvergrößerung mittels Lightbox.
- [ ] Optionale Bildoptimierung während des Builds.
- [ ] Integrierte Wiedergabe lokaler Videos.
- [ ] Kontextbezogene Kapitelnavigation.
- [ ] Weitere Integrationsvarianten für die Administration.


## Werkzeuge

- [ ] Eigenständiger Kommandozeilen-Validator.
- [ ] Semantische Validierung von Manifesten und Dokumentverweisen.
- [ ] Maschinenlesbare Validierungsberichte.
- [ ] Wiederverwendbare Validierungsworkflows für Erweiterungs-Repositories.


## Mitwirkung

Vorschläge, praktische Erfahrungen und Rückmeldungen sind willkommen.

[Issue erstellen](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/issues)

---

[Projektübersicht](README.de.md) · [Manifest](MANIFESTO.de.md) · [Spezifikation](spec/0.1.0/SPECIFICATION.de.md)
