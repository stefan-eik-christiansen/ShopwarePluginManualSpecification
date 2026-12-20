# Documentation Standard for Shopware Extensions

[English](README.md) · **Deutsch**

**Jedes Plugin verdient eine Anleitung.**

[![Spezifikation](https://img.shields.io/badge/Spezifikation-0.1.0-475569.svg)](spec/0.1.0/SPECIFICATION.de.md)
![Status](https://img.shields.io/badge/Status-Independent%20Draft-d97706.svg)
![Zielplattform](https://img.shields.io/badge/Zielplattform-Shopware%206.6-64748b.svg)
[![Lizenz](https://img.shields.io/badge/Lizenz-MIT-15803d.svg)](LICENSE)
[![Validierung](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/validate.yml/badge.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/validate.yml)
[![Veröffentlichung](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/pages.yml)

[Website](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/de/) · [Spezifikation](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/de/specification.html) · [Beispiele](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/de/examples.html)

Ein unabhängiger, offener Dokumentationsstandard für Shopware-Erweiterungen.

Dieses Projekt schlägt eine gemeinsame Konvention für die Bereitstellung
versionierter, eigenständiger Benutzeranleitungen auf Markdown-Basis
direkt innerhalb der Shopware Administration vor.

> [!NOTE]
> Dieses Projekt ist unabhängig und steht in keiner Verbindung zur
> shopware AG. Es wird von dieser weder unterstützt noch empfohlen.


## Einleitung

Mit der Installation eines Plugins sollte auch das Wissen installiert
werden, das für seine Verwendung erforderlich ist.

Die Dokumentation von Shopware-Erweiterungen verteilt sich häufig auf
Marketplace-Einträge, externe Websites, Repositories, PDFs und
Supportportale.

Benutzer müssen die Dokumentation zunächst finden, ihre Übereinstimmung
mit der installierten Version überprüfen und zwischen Anleitung und
Administration wechseln.

Der Documentation Standard for Shopware Extensions schlägt eine gemeinsame
Konvention vor, um die Dokumentation zu einem integralen Bestandteil
jeder Erweiterung zu machen.


## Ziele

- Benutzeranleitungen direkt innerhalb der Administration zugänglich machen.
- Dokumentation gemeinsam mit der installierten Erweiterungsversion ausliefern.
- Eine einheitliche Auffindbarkeit über Herstellergrenzen hinweg ermöglichen.
- Mehrsprachige Dokumentation und Sprachfallbacks unterstützen.
- Externe Laufzeitabhängigkeiten beim Lesen von Anleitungen vermeiden.
- Die gemeinsame Pflege von Dokumentation und Sourcecode fördern.
- Automatisierte Validierung und maschinenlesbare Erkennung ermöglichen.
- Eine Grundlage für Integrationen in die Plattform und Werkzeuge von Drittanbietern schaffen.


## Grundsätze

| Grundsatz | Beschreibung |
| --- | --- |
| Zugänglich | Die Dokumentation ist dort verfügbar, wo Benutzer arbeiten. |
| Versioniert | Die Dokumentation entspricht der installierten Erweiterungsversion. |
| Eigenständig | Das Lesen der Dokumentation erfordert keine externen Dienste. |
| Portabel | Die Dokumentation verwendet offene, weitverbreitete Formate. |
| Lokalisierbar | Die Dokumentation kann in mehreren Sprachen bereitgestellt werden. |
| Auffindbar | Anleitungen lassen sich anhand einheitlicher Konventionen identifizieren. |
| Wartbar | Die Dokumentation lässt sich in etablierte Entwicklungsprozesse integrieren. |
| Interoperabel | Unabhängige Implementierungen können dieselbe Spezifikation unterstützen. |
| Offen | Die Verwendung ist unabhängig von einzelnen Herstellern oder konkreten Implementierungen. |


## Spezifikation

Die Spezifikation definiert Konventionen für:

- Dokumentationsformate und Verzeichnisstrukturen
- Maschinenlesbare Manifeste
- Sprachauswahl und Fallback-Verhalten
- Integration in die Administration
- Navigation und Auffindbarkeit
- Verwaltung von Assets
- Sicherheit und Barrierefreiheit
- Validierung und Konformität

Die Spezifikation ist implementierungsunabhängig. Entwickler können
Rendering-Engines, Build-Werkzeuge, Komponenten und Integrationsstrategien
frei wählen, sofern ihre Implementierung die jeweiligen Anforderungen
erfüllt.

Die Anwendung des Standards ist vollständig freiwillig.


## Projektstruktur

| Ressource | Zweck |
| --- | --- |
| [Manifest](MANIFESTO.de.md) | Motivation und Grundsätze |
| [Spezifikation](spec/0.1.0/SPECIFICATION.de.md) | Verbindliche Anforderungen |
| [JSON-Schema](schema/0.1.0/manual.schema.json) | Maschinenlesbare Validierung des Manifests |
| [Beispiele](examples/) | Beispielimplementierungen |
| [Roadmap](ROADMAP.de.md) | Geplante Weiterentwicklung |
| [Mitwirken](#mitwirken) | Möglichkeiten zur Beteiligung |
| [Changelog](CHANGELOG.de.md) | Änderungshistorie der Spezifikation |


## Konformitätsbadge

**Beispiel für die README einer Erweiterung**

[![Konform mit dem Documentation Standard for Shopware Extensions 0.1.0 (Independent Draft)](website/public/badges/0.1.0/conformant-de.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/blob/v0.1.0/spec/0.1.0/SPECIFICATION.de.md#5-konformität)

Das Badge ist eine Selbsterklärung des Autors oder Anbieters für eine konkrete
Erweiterungsversion. Es ist keine Zertifizierung durch die shopware AG oder die
Projektverantwortlichen.

Prüfe vor der Verwendung alle anwendbaren MUST- und MUST-NOT-Anforderungen
der Version 0.1.0. Prüfe manuell, was die Tests nicht abdecken. Offene oder
übersprungene Pflichtprüfungen reichen für eine Konformitätsaussage nicht aus.
Auch die Verwendung der Referenzimplementierung allein genügt nicht.
Dokumentiere die geprüfte Erweiterungsversion und begründe Abweichungen
von SHOULD- und SHOULD-NOT-Anforderungen.

Markdown zum Kopieren

```markdown
[![Konform mit dem Documentation Standard for Shopware Extensions 0.1.0 (Independent Draft)](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/badges/0.1.0/conformant-de.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/blob/v0.1.0/spec/0.1.0/SPECIFICATION.de.md#5-konformität)
```


## Referenzimplementierung

Eine eigenständige Referenzimplementierung demonstriert die Umsetzung
der Spezifikation in Plugins für Shopware.

**[Plugin Manual for Shopware](https://github.com/stefan-eik-christiansen/ShopwarePluginManual/blob/main/README.de.md)**

Die Referenzimplementierung stellt wiederverwendbaren Sourcecode,
Build-Werkzeuge und Integrationsbeispiele bereit.

Die Verwendung der Referenzimplementierung ist optional. Eigenständige
Implementierungen sind ausdrücklich erwünscht.

Die Spezifikation und die Referenzimplementierung werden unabhängig
voneinander versioniert.


## Zielgruppen

- Entwickler von Erweiterungen
- Hersteller von Erweiterungen
- Agenturen und Systemintegratoren
- Händler und Shop-Administratoren
- Autoren technischer Dokumentationen
- Anbieter von Entwicklungswerkzeugen
- Mitglieder der Shopware-Community


## Projektstatus

| Eigenschaft | Wert |
| --- | --- |
| Spezifikation | 0.1.0 |
| Status | Independent Draft |
| Initiale Zielplattform | Shopware 6.6 |
| Dokumentationssprachen | Englisch und Deutsch |
| Lizenz | MIT |

Diese Spezifikation befindet sich in aktiver Entwicklung. Anforderungen,
Terminologie und Datenstrukturen können sich bis zur ersten stabilen
Veröffentlichung ändern.

Der anfängliche Anwendungsbereich umfasst Plugins für Shopware 6.6.

Rückmeldungen aus unabhängigen Implementierungen sind besonders willkommen.


## Sprachen

Die gesamte Projektdokumentation wird auf Englisch und Deutsch gepflegt.

Beide Sprachfassungen folgen derselben Struktur und werden gemeinsam
aktualisiert.

Bei unterschiedlichen Auslegungen der Spezifikation ist die englische
Fassung maßgeblich.


## Mitwirken

Dieses Projekt steht allen offen, die zur Verbesserung der Dokumentation
innerhalb des Shopware-Ökosystems beitragen möchten.

Beiträge sind insbesondere in folgenden Bereichen willkommen:

- Vorschläge und Diskussionen
- Rückmeldungen von Händlern und Administratoren
- Eigenständige Implementierungen
- Verbesserungen der Spezifikation
- Prüfungen hinsichtlich Barrierefreiheit und Sicherheit
- Integrationsbeispiele
- Übersetzungen

Erstelle gerne ein [Issue](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/issues),
um deine Ideen, Fragen oder Anregungen einzubringen.


## Über das Projekt

Initiiert und betreut von [Stefan Eik Christiansen](https://uxcart.de/).

Ziel des Projekts ist die Etablierung einer offenen, herstellerunabhängigen
Konvention für die Dokumentation von Erweiterungen in Zusammenarbeit mit
Entwicklern, Händlern und weiteren Mitgliedern der Community.


## Unabhängigkeit und Markenhinweis

Dieses Projekt ist unabhängig und steht in keiner Verbindung zur
shopware AG. Es wird von dieser weder unterstützt noch empfohlen.

Shopware ist eine eingetragene Marke der shopware AG.

Die Nennung von Shopware dient der Identifizierung der vorgesehenen
Zielplattform sowie der Beschreibung des Anwendungsbereichs und der
Kompatibilität dieses Projekts.

Diese Spezifikation stellt keine offizielle Vorgabe, Empfehlung oder
Zertifizierung der shopware AG dar.


## Lizenz

Dieses Projekt wird unter der [MIT-Lizenz](LICENSE) veröffentlicht.
