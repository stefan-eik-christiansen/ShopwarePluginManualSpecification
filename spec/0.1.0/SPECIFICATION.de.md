# Documentation Standard for Shopware Extensions

[English](SPECIFICATION.md) · **Deutsch**

## Spezifikation 0.1.0

| Eigenschaft | Wert |
| --- | --- |
| Version | 0.1.0 |
| Status | Independent Draft |
| Initiale Zielplattform | Shopware 6.6 |
| Veröffentlichungsdatum | Ausstehend |
| Lizenz | MIT |

Dieses Dokument definiert eine unabhängige, offene Spezifikation für
die gemeinsame Auslieferung von Erweiterungen für Shopware und
deren Benutzeranleitungen.

Die Anwendung dieser Spezifikation ist freiwillig und stellt keine
offizielle Vorgabe, Empfehlung oder Zertifizierung der shopware AG dar.


## 1. Zweck

Zweck dieser Spezifikation ist die Etablierung einer gemeinsamen
Konvention für die Bündelung, Bereitstellung, Auffindbarkeit und
Darstellung von Benutzeranleitungen innerhalb der Administration.

Die Spezifikation verfolgt das Ziel, dass Dokumentation:

- Gemeinsam mit der installierten Erweiterung verfügbar ist.
- Der installierten Erweiterungsversion entspricht.
- Innerhalb der Administration zugänglich ist.
- Unabhängig von externen Laufzeitdiensten verfügbar ist.
- Gemeinsam mit dem Sourcecode der Erweiterung gepflegt werden kann.
- Für automatisierte Erkennung und Validierung geeignet ist.
- Über unabhängige Implementierungen hinweg interoperabel ist.

Die Spezifikation schafft eine gemeinsame Grundlage und bewahrt
gleichzeitig die Freiheit bei der technischen Umsetzung.


## 2. Geltungsbereich

### 2.1 Anwendungsbereich

Diese Spezifikation gilt für Erweiterungen, die Benutzeranleitungen
innerhalb der Shopware Administration bereitstellen.

Der anfängliche Geltungsbereich umfasst Plugins für Shopware 6.6.

Zukünftige Überarbeitungen können den Geltungsbereich auf weitere
Plattformversionen, Erweiterungstypen und Vertriebsmodelle ausweiten.


### 2.2 Zielgruppen

Diese Spezifikation richtet sich an:

- Entwickler und Hersteller von Erweiterungen.
- Agenturen und Systemintegratoren.
- Autoren technischer Dokumentationen.
- Entwickler von Administrationsoberflächen.
- Entwickler von Dokumentations- und Validierungswerkzeugen.
- Verantwortliche für Erweiterungsökosysteme.


### 2.3 Umfang der Dokumentation

Gegenstand dieser Spezifikation ist in erster Linie die
Dokumentation für Endbenutzer.

Diese kann unter anderem folgende Inhalte umfassen:

- Installation und Ersteinrichtung.
- Konfiguration und Administration.
- Funktionsbeschreibungen.
- Bedienungsanleitungen.
- Praxisbeispiele.
- Fehlerbehebung.
- Häufig gestellte Fragen.
- Relevante Einschränkungen und Voraussetzungen.


### 2.4 Ausschlüsse

Folgende Themen liegen außerhalb des Geltungsbereichs dieser
Spezifikation:

- Sourcecode-Dokumentation.
- Interne Entwicklungsdokumentation.
- Standards für API-Referenzen.
- Lizenzierung und kommerzieller Vertrieb von Erweiterungen.
- Anforderungen für die Einreichung auf Marktplätzen.
- Supportvereinbarungen mit Herstellern.
- Offizielle Zertifizierungen der Plattform.

Implementierungen können zusätzliche Dokumentation über den hier
definierten Geltungsbereich hinaus bereitstellen.


### 2.5 Implementierungsunabhängigkeit

Diese Spezifikation schreibt keine bestimmte Auswahl folgender
Technologien oder Werkzeuge vor:

- Programmiersprache.
- JavaScript-Framework.
- Markdown-Rendering-Engine.
- Build-System.
- Paketmanager.
- Entwicklungsumgebung.
- Hosting-Anbieter.

Implementierungen können jede Technologie verwenden, die die
anwendbaren Anforderungen dieser Spezifikation erfüllt.


## 3. Terminologie

Die folgenden Begriffe werden innerhalb dieser Spezifikation mit
den hier definierten Bedeutungen verwendet.

| Begriff | Definition |
| --- | --- |
| Administration | Die Verwaltungsoberfläche der Zielplattform. |
| Erweiterung | Eine Softwarekomponente, die den Funktionsumfang der Zielplattform erweitert. |
| Plugin | Eine Erweiterung auf Grundlage der Plugin-Architektur der Zielplattform. |
| Anleitung | Die Gesamtheit der einer Erweiterung zugeordneten Benutzerdokumentation. |
| Dokument | Eine einzelne Dokumentationseinheit, üblicherweise in Form einer Markdown-Datei. |
| Manifest | Eine maschinenlesbare Datei zur Beschreibung einer Anleitung und ihrer verfügbaren Ressourcen. |
| Einstiegspunkt | Das initiale Dokument oder die Oberfläche, über die eine Anleitung aufgerufen wird. |
| Locale | Eine Sprach- und Regionskennung, die einer Übersetzung zugeordnet ist. |
| Standard-Locale | Die als primärer Fallback einer Anleitung festgelegte Locale. |
| Asset | Eine der Dokumentation zugeordnete Ressource, beispielsweise ein Bild oder eine Illustration. |
| Renderer | Eine Komponente zur Umwandlung von Dokumentation in eine lesbare Darstellung. |
| Implementierung | Eine technische Umsetzung der Anforderungen dieser Spezifikation. |
| Referenzimplementierung | Ein unabhängiges Beispiel für die Anwendung dieser Spezifikation. |
| Consumer | Eine Anwendung oder Komponente, die eine Anleitung erkennt, liest oder verarbeitet. |
| Validator | Ein Werkzeug zur Überprüfung der Einhaltung anwendbarer Anforderungen. |
| Konformität | Erfüllung aller anwendbaren verbindlichen Anforderungen einer bestimmten Spezifikationsversion. |


## 4. Verbindlichkeitsstufen

### 4.1 Normative Schlüsselwörter

Die Schlüsselwörter MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT,
SHOULD, SHOULD NOT, RECOMMENDED, NOT RECOMMENDED, MAY und OPTIONAL
sind in diesem Dokument gemäß BCP 14,
[RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) und
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)
zu interpretieren, ausschließlich wenn sie vollständig in
Großbuchstaben geschrieben sind.

Die folgenden Schlüsselwörter werden innerhalb dieser Spezifikation
bevorzugt verwendet.

| Schlüsselwort | Bedeutung |
| --- | --- |
| MUST | Eine verbindliche Anforderung. |
| MUST NOT | Ein verbindliches Verbot. |
| SHOULD | Eine Empfehlung, von der begründet abgewichen werden kann. |
| SHOULD NOT | Eine Vorgehensweise, von der ohne besondere Begründung abgeraten wird. |
| MAY | Eine vollständig optionale Funktionalität. |


### 4.2 Anforderungskennungen

Normative Anforderungen erhalten eindeutige Kennungen nach
folgendem Schema:

`SPM-XXX-NNN`

| Bestandteil | Beschreibung |
| --- | --- |
| SPM | Technische Kennung der Spezifikation. |
| XXX | Dreistellige alphabetische Kategorie der Anforderung. |
| NNN | Dreistellige fortlaufende Nummer innerhalb der Kategorie. |

Beispiel: `SPM-LOC-001`

Anforderungskennungen unterstützen:

- Eindeutige Referenzierung.
- Automatisierte Validierung.
- Konformitätsprüfungen.
- Issue-Tracking.
- Implementierungsdokumentation.
- Änderungsverfolgung über Spezifikationsversionen hinweg.

Gleichwertige Anforderungen behalten über alle Übersetzungen hinweg
dieselbe Kennung.

Eine einmal vergebene Anforderungskennung bleibt über
Spezifikationsversionen hinweg erhalten, solange die normative
Bedeutung unverändert bleibt.

Zurückgezogene Kennungen werden niemals für inhaltlich unabhängige
Anforderungen erneut vergeben.


#### 4.2.1 Anforderungskategorien

Die folgenden Kategoriekennungen sind für die Verwendung innerhalb dieser Spezifikation reserviert.

| Kennung | Kategorie | Abschnitt |
| --- | --- | --- |
| `SPM-CON` | Konformität | 5 |
| `SPM-DIR` | Verzeichnisstruktur | 6 |
| `SPM-MAN` | Manifest | 7 |
| `SPM-FMT` | Dokumentationsformat | 8 |
| `SPM-LOC` | Lokalisierung | 9 |
| `SPM-ADM` | Integration in die Administration | 10 |
| `SPM-NAV` | Navigation und Auffindbarkeit | 11 |
| `SPM-AST` | Assets | 12 |
| `SPM-ACC` | Barrierefreiheit | 13 |
| `SPM-SEC` | Sicherheit und Datenschutz | 14 |
| `SPM-PRF` | Performance | 15 |
| `SPM-VER` | Versionierung | 16 |
| `SPM-VAL` | Validierung | 17 |
| `SPM-EXT` | Erweiterbarkeit | 18 |


#### 4.2.2 Verwaltung der Kennungen

- Kategoriekennungen bestehen aus genau drei ASCII-Großbuchstaben.
- Anforderungsnummern reichen innerhalb jeder Kategorie von 001 bis 999.
- Die Nummerierung beginnt für jede Kategorie unabhängig bei 001.
- Anforderungskennungen sind innerhalb der Spezifikation eindeutig.
- Kennungen bleiben über alle Sprachfassungen hinweg identisch.
- Bestehende Kategoriekennungen behalten ihre ursprüngliche Bedeutung.
- Zurückgezogene Anforderungskennungen bleiben reserviert.
- Neue Kategorien können in späteren Spezifikationsversionen eingeführt werden.
- Änderungen an Kategoriedefinitionen werden im Changelog dokumentiert.
- Erweiterungsspezifische Anforderungen verwenden einen eigenen Namespace.

Der folgende reguläre Ausdruck beschreibt das syntaktische Format
einer Anforderungskennung:

`^SPM-[A-Z]{3}-(?!000)[0-9]{3}$`

Eine syntaktisch gültige Kennung wird erst dann als offizielle
Anforderungskennung anerkannt, wenn ihre Kategorie und Nummer
innerhalb dieser Spezifikation definiert sind.

### 4.3 Normative und informative Inhalte

Explizite Anforderungen mit normativen Schlüsselwörtern definieren
die Bedingungen für Konformität.

Beispiele, Erläuterungen, Implementierungsvorschläge und Abbildungen
sind informativ, sofern sie nicht ausdrücklich als normativ
gekennzeichnet sind.

Die Referenzimplementierung ist informativ.


## 5. Konformität

### 5.1 Allgemeine Anforderungen

**SPM-CON-001**

Eine Implementierung mit Konformitätsanspruch muss (MUST) sämtliche
anwendbaren MUST- und MUST NOT-Anforderungen der angegebenen
Spezifikationsversion erfüllen.

**SPM-CON-002**

Eine Implementierung mit Konformitätsanspruch muss (MUST) die genaue
Spezifikationsversion angeben, auf die sich der Anspruch bezieht.

**SPM-CON-003**

Eine Implementierung darf (MUST NOT) allein aufgrund der Verwendung
der Referenzimplementierung keine Konformität beanspruchen.

**SPM-CON-004**

Eine Implementierung sollte (SHOULD) Abweichungen von anwendbaren
SHOULD- und SHOULD NOT-Anforderungen einschließlich ihrer Begründung
dokumentieren.


### 5.2 Konformitätsmodell

Die Konformität wird gegenüber einer bestimmten Version dieser
Spezifikation bewertet.

Diese Spezifikation definiert eine einzige Konformitätsstufe.

Optionale Funktionen haben keinen Einfluss auf die Konformität,
sofern ihre Implementierung keine zusätzlichen anwendbaren
Anforderungen mit sich bringt.

Die Konformität mit einer Spezifikationsversion begründet keine
automatische Konformität mit einer anderen Version.


### 5.3 Konformitätserklärungen

Eine Konformitätserklärung kann durch den Autor oder den Anbieter
einer Implementierung abgegeben werden.

Beispiel:

> Konform mit dem Documentation Standard for Shopware Extensions,
> Spezifikationsversion 0.1.0 (Independent Draft).

**SPM-CON-005**

Eine Konformitätserklärung darf (MUST NOT) keine offizielle Freigabe,
Unterstützung oder Zertifizierung durch die shopware AG oder die
Verantwortlichen dieser Spezifikation suggerieren, sofern diese
nicht ausdrücklich erteilt wurde.

**SPM-CON-006**

Eine Konformitätserklärung zu einem Spezifikationsentwurf muss
(MUST) den Entwurfsstatus eindeutig kenntlich machen.


### 5.4 Validierung

Die Konformität kann durch eine Kombination folgender Maßnahmen
überprüft werden:

- Automatisierte Validierung.
- Schema-Validierung.
- Funktionstests.
- Manuelle Überprüfung.

Eine erfolgreiche automatisierte Validierung allein begründet keine
vollständige Konformität, sofern Anforderungen eine manuelle
Bewertung erfordern.


### 5.5 Referenzimplementierung

Die Referenzimplementierung demonstriert eine mögliche Umsetzung
dieser Spezifikation.

Ihre Verwendung ist vollständig optional.

Bei Abweichungen zwischen der Referenzimplementierung und dieser
Spezifikation haben die normativen Anforderungen dieser
Spezifikation Vorrang.


## 6. Verzeichnisstruktur

### 6.1 Dokumentationsverzeichnis

Das Dokumentationsverzeichnis stellt einen vorhersehbaren Ablageort
für die Erkennung von Anleitungen und deren zugehörigen Ressourcen
bereit.

Im Sinne dieser Spezifikation bezeichnet das Wurzelverzeichnis
der Erweiterung das Verzeichnis, in dem sich die primäre
`composer.json` der Erweiterung befindet.

**SPM-DIR-001**

Das Dokumentationsverzeichnis muss (MUST) sich unter `docs/`
relativ zum Wurzelverzeichnis der Erweiterung befinden.

**SPM-DIR-002**

Das Dokumentationsverzeichnis muss (MUST) ein Manifest mit dem
Dateinamen `manual.json` enthalten.

Der daraus resultierende Pfad relativ zum Wurzelverzeichnis der
Erweiterung lautet:

`docs/manual.json`

**SPM-DIR-003**

Das Manifest muss (MUST) ohne Ausführung von Erweiterungscode,
Kompilierung von Administration-Assets oder Zugriff auf externe
Dienste auffindbar sein.

**SPM-DIR-004**

Das Dokumentationsverzeichnis darf (MAY) zusätzliche Dateien und
Verzeichnisse enthalten, die unabhängig von dieser Spezifikation sind.

Das Vorhandensein weiterer Dokumentationen beeinflusst die
Konformität nicht.


### 6.2 Dokumente der Anleitung

**SPM-DIR-005**

Sämtliche Quelldokumente der Anleitung müssen (MUST) innerhalb
des Dokumentationsverzeichnisses liegen.

**SPM-DIR-006**

Jede unterstützte Locale muss (MUST) über ein im Manifest
angegebenes Einstiegsdokument verfügen.

**SPM-DIR-007**

Dokumente sollten (SHOULD) entsprechend ihrer Locale in eigenen
Verzeichnissen organisiert werden.

Die empfohlene Verzeichnisstruktur lautet:

`docs/{locale}/`

Beispiele:

- `docs/en-GB/`
- `docs/de-DE/`
- `docs/fr-FR/`
- `docs/nl-NL/`

**SPM-DIR-008**

Das Einstiegsdokument jeder Locale sollte (SHOULD) den Dateinamen
`manual.md` tragen.

Der empfohlene Pfad des Einstiegsdokuments lautet:

`docs/{locale}/manual.md`

**SPM-DIR-009**

Eine Implementierung darf (MAY) alternative Dokumentnamen und
Verzeichnisstrukturen innerhalb des Dokumentationsverzeichnisses
verwenden, sofern sämtliche Einstiegsdokumente über das Manifest
eindeutig identifizierbar bleiben.


### 6.3 Kapitel und zusätzliche Dokumente

**SPM-DIR-010**

Eine Anleitung darf (MAY) aus mehreren Dokumenten bestehen.

**SPM-DIR-011**

Zusätzliche Dokumente sollten (SHOULD) innerhalb eines
`chapters/`-Verzeichnisses der jeweiligen Locale organisiert werden.

Der empfohlene Pfad lautet:

`docs/{locale}/chapters/`

Beispiele:

- `docs/en-GB/chapters/installation.md`
- `docs/en-GB/chapters/configuration.md`
- `docs/en-GB/chapters/troubleshooting.md`

**SPM-DIR-012**

Inhaltlich gleichwertige Dokumente sollten (SHOULD) über alle
unterstützten Locales hinweg möglichst einheitliche relative
Pfade und Dateinamen verwenden.


### 6.4 Assets

**SPM-DIR-013**

Sämtliche lokalen Quell-Assets der Anleitung müssen (MUST) innerhalb
des Dokumentationsverzeichnisses liegen.

**SPM-DIR-014**

Sprachübergreifend verwendete Assets müssen (MUST) innerhalb
des folgenden Verzeichnisses liegen:

`docs/assets/`

**SPM-DIR-015**

Sprachspezifische Assets dürfen (MAY) auch innerhalb des folgenden
Verzeichnisses liegen:

`docs/{locale}/assets/`

Implementierungen können ihre Assets zusätzlich in
Unterverzeichnissen organisieren.

Beispiele:

- `docs/assets/images/`
- `docs/assets/illustrations/`
- `docs/de-DE/assets/screenshots/`
- `docs/en-GB/assets/screenshots/`


### 6.5 Pfadauflösung

**SPM-DIR-016**

Im Manifest angegebene lokale Dateipfade müssen (MUST) relativ
zum Dokumentationsverzeichnis sein.

Der folgende Eintrag im Manifest:

`de-DE/manual.md`

wird beispielsweise zu folgendem Pfad aufgelöst:

`docs/de-DE/manual.md`

**SPM-DIR-017**

Relative Dokumentverweise und Asset-Referenzen innerhalb von
Markdown-Dokumenten müssen (MUST) relativ zum Verzeichnis des
referenzierenden Dokuments aufgelöst werden.

**SPM-DIR-018**

Lokale Dateipfade müssen (MUST) Schrägstriche (`/`) als
Verzeichnistrennzeichen verwenden.

**SPM-DIR-019**

Lokale Dateiverweise dürfen (MUST NOT) nicht auf Ressourcen
außerhalb des Dokumentationsverzeichnisses aufgelöst werden.

Diese Einschränkung gilt nach der Normalisierung der Pfade und
der Auflösung symbolischer Verknüpfungen.

**SPM-DIR-020**

Lokale Dateiverweise müssen (MUST) hinsichtlich der Groß- und
Kleinschreibung exakt mit den zugehörigen Dateien und
Verzeichnissen übereinstimmen.

**SPM-DIR-021**

Dateien und Verzeichnisse der Anleitung dürfen (MUST NOT) sich
nicht ausschließlich durch ihre Groß- und Kleinschreibung
voneinander unterscheiden.

**SPM-DIR-022**

Sämtliche im Manifest angegebenen lokalen Dateiverweise müssen
(MUST) auf vorhandene und lesbare Dateien innerhalb der
ausgelieferten Erweiterung verweisen.


### 6.6 Namenskonventionen

**SPM-DIR-023**

Frei wählbare Dokument- und Asset-Dateinamen sollten (SHOULD)
ASCII-Kleinbuchstaben, Ziffern und Bindestriche verwenden.

Dateiendungen werden durch einen Punkt getrennt.

Beispiele:

- `manual.md`
- `getting-started.md`
- `advanced-configuration.md`
- `product-detail-page.webp`

**SPM-DIR-024**

Frei wählbare Verzeichnisnamen sollten (SHOULD) denselben
Namenskonventionen folgen.

Locale-Kennungen sind von diesen Namenskonventionen ausgenommen
und folgen den Anforderungen aus Abschnitt 9.

**SPM-DIR-025**

Datei- und Verzeichnisnamen sollten (SHOULD) Leerzeichen,
plattformspezifisch reservierte Namen und Zeichen vermeiden,
die unter verschiedenen Betriebssystemen eine besondere
Behandlung erfordern.


### 6.7 Generierte Ressourcen

Implementierungen können Quelldokumente in Formate umwandeln,
die für ihre jeweilige Laufzeitumgebung geeignet sind.

**SPM-DIR-026**

Generierte Ressourcen dürfen (MAY) außerhalb des
Dokumentationsverzeichnisses gespeichert werden.

Hierzu gehören beispielsweise:

- Vorgerendertes HTML.
- Generierte JavaScript-Module.
- Kompilierte Administration-Assets.
- Suchindizes.
- Optimierte Kopien von Bildern.

**SPM-DIR-027**

Generierte Ressourcen dürfen (MUST NOT) die von dieser
Spezifikation geforderten Quelldokumente und das Manifest
innerhalb der ausgelieferten Erweiterung nicht ersetzen.

**SPM-DIR-028**

Consumer müssen (MUST) die Quelldokumentation unabhängig von
implementierungsspezifischen generierten Ressourcen erkennen
und verarbeiten können.


### 6.8 Auslieferung

**SPM-DIR-029**

Die ausgelieferte Erweiterung muss (MUST) das Manifest, sämtliche
angegebenen Einstiegsdokumente und alle zum Lesen der Anleitung
erforderlichen lokalen Ressourcen enthalten.

**SPM-DIR-030**

Auslieferungs- und Paketierungsprozesse müssen (MUST) die zur
Auflösung lokaler Verweise erforderliche relative
Verzeichnisstruktur erhalten.

Entwickler von Erweiterungen sollten insbesondere Ausschlussregeln
der Versionsverwaltung, von Paketmanagern, Build-Systemen und
Release-Automatisierungen berücksichtigen.


### 6.9 Beispiele

Die folgenden Beispiele sind informativ.


#### 6.9.1 Minimale Struktur

Eine Anleitung, die aus einem einzelnen Dokument in einer
Sprache besteht, benötigt die folgenden Dateien.

| Pfad | Funktion |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/de-DE/manual.md` | Deutsches Einstiegsdokument |


#### 6.9.2 Mehrsprachige Struktur

Eine mehrsprachige Anleitung mit Kapiteln und gemeinsam genutzten
Assets kann folgende Struktur verwenden.

| Pfad | Funktion |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/assets/images/example.webp` | Gemeinsam genutztes Bild |
| `docs/de-DE/manual.md` | Deutsches Einstiegsdokument |
| `docs/de-DE/chapters/configuration.md` | Deutsche Konfigurationsanleitung |
| `docs/de-DE/assets/screenshots/settings.webp` | Deutscher Screenshot |
| `docs/en-GB/manual.md` | Englisches Einstiegsdokument |
| `docs/en-GB/chapters/configuration.md` | Englische Konfigurationsanleitung |
| `docs/en-GB/assets/screenshots/settings.webp` | Englischer Screenshot |


#### 6.9.3 Alternative Struktur

Bestehende Dokumentationen können abweichende Dateinamen und
Verzeichnisse beibehalten, sofern diese im Manifest korrekt
beschrieben werden.

| Pfad | Funktion |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/german/index.md` | Deutsches Einstiegsdokument |
| `docs/english/index.md` | Englisches Einstiegsdokument |
| `docs/assets/images/example.webp` | Gemeinsam genutztes Bild |

Die alternative Struktur unterliegt weiterhin sämtlichen
anwendbaren verbindlichen Anforderungen dieser Spezifikation.


## 7. Manifest

### 7.1 Zweck

Das Manifest ist der maschinenlesbare Einstiegspunkt einer Anleitung.

Es beschreibt die verfügbaren Sprachfassungen, Einstiegsdokumente,
optionale Kapitelstrukturen, die Integration in die Administration
und ergänzende Ressourcen.

Das Manifest ermöglicht unabhängigen Consumern die Erkennung und
Verarbeitung von Dokumentation ohne Kenntnis der zugrunde liegenden
Implementierung.


### 7.2 Allgemeine Anforderungen

**SPM-MAN-001**

Das Manifest muss (MUST) ein gültiges JSON-Dokument gemäß
[RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) sein.

**SPM-MAN-002**

Das Manifest muss (MUST) in UTF-8 ohne Byte Order Mark kodiert sein.

**SPM-MAN-003**

Das Wurzelelement des Manifests muss (MUST) ein JSON-Objekt sein.

**SPM-MAN-004**

Eigenschaftsnamen müssen (MUST) innerhalb jedes JSON-Objekts
eindeutig sein.

**SPM-MAN-005**

Bei den durch diese Spezifikation definierten Eigenschaftsnamen
muss (MUST) die Groß- und Kleinschreibung berücksichtigt werden.

**SPM-MAN-006**

Das Manifest muss (MUST) dem JSON-Schema der angegebenen
Spezifikationsversion entsprechen.

**SPM-MAN-007**

Das Manifest darf (MUST NOT) keinen ausführbaren Code enthalten
oder die Ausführung von Code zur Ermittlung seiner
Eigenschaftswerte erfordern.


### 7.3 Eigenschaften der Root-Ebene

Die folgenden Eigenschaften sind auf der Root-Ebene definiert.

| Eigenschaft | Typ | Verbindlichkeit |
| --- | --- | --- |
| `$schema` | string | Empfohlen |
| `specificationVersion` | string | Verpflichtend |
| `defaultLocale` | string | Verpflichtend |
| `fallbackLocales` | Array von Zeichenketten | Optional |
| `manuals` | object | Verpflichtend |
| `administration` | object | Optional |
| `links` | object | Optional |
| `x-*` | Beliebiger JSON-Wert | Optional |

**SPM-MAN-008**

Das Manifest muss (MUST) die Eigenschaften `specificationVersion`,
`defaultLocale` und `manuals` enthalten.

**SPM-MAN-009**

Das Manifest sollte (SHOULD) eine Eigenschaft `$schema` enthalten,
die auf das JSON-Schema der angegebenen Spezifikationsversion verweist.

**SPM-MAN-010**

Sofern vorhanden, muss (MUST) `$schema` eine absolute URI zur
Identifizierung des anwendbaren JSON-Schemas enthalten.

**SPM-MAN-011**

Das Lesen und Verarbeiten einer Anleitung darf (MUST NOT) keinen
Netzwerkzugriff auf die durch `$schema` referenzierte Ressource
voraussetzen.


### 7.4 Spezifikationsversion

Die Eigenschaft `specificationVersion` bezeichnet die von der
Anleitung implementierte Version dieser Spezifikation.

**SPM-MAN-012**

Die Eigenschaft `specificationVersion` muss (MUST) die genaue
Spezifikationsversion als Zeichenkette enthalten.

Für diese Spezifikationsversion lautet der Wert:

```json
"0.1.0"
```

**SPM-MAN-013**

Die Eigenschaft `specificationVersion` darf (MUST NOT) keine
Versionsbereiche, Vergleichsoperatoren, Platzhalter oder ein
vorangestelltes `v` enthalten.

Beispiele ungültiger Werte:

- `v0.1.0`
- `^0.1.0`
- `~0.1.0`
- `0.1.*`
- `>=0.1.0`


### 7.5 Standard-Locale

Die Eigenschaft `defaultLocale` bezeichnet die primäre
Fallback-Sprache der Anleitung.

**SPM-MAN-014**

Die Eigenschaft `defaultLocale` muss (MUST) eine gültige
Locale-Kennung gemäß Abschnitt 9 enthalten.

**SPM-MAN-015**

Der Wert von `defaultLocale` muss (MUST) exakt mit einem vorhandenen
Eigenschaftsnamen innerhalb des Objekts `manuals` übereinstimmen.


### 7.6 Sprachfassungen

Das Objekt `manuals` beschreibt die verfügbaren Sprachfassungen
einer Anleitung.

Jeder Eigenschaftsname repräsentiert eine Locale-Kennung.
Der zugehörige Wert beschreibt die entsprechende lokalisierte
Anleitung.

**SPM-MAN-016**

Das Objekt `manuals` muss (MUST) mindestens eine lokalisierte
Anleitung enthalten.

**SPM-MAN-017**

Jeder Eigenschaftsname innerhalb von `manuals` muss (MUST) eine
gültige Locale-Kennung gemäß Abschnitt 9 sein.

**SPM-MAN-018**

Jede lokalisierte Anleitung muss (MUST) durch ein JSON-Objekt
repräsentiert werden.

Für lokalisierte Anleitungen sind folgende Eigenschaften definiert.

| Eigenschaft | Typ | Verbindlichkeit |
| --- | --- | --- |
| `entry` | string | Verpflichtend |
| `title` | string | Empfohlen |
| `description` | string | Optional |
| `keywords` | Array von Zeichenketten | Optional |
| `chapters` | Array von Kapitelobjekten | Optional |
| `x-*` | Beliebiger JSON-Wert | Optional |

**SPM-MAN-019**

Jede lokalisierte Anleitung muss (MUST) eine Eigenschaft `entry`
zur Identifizierung ihres Markdown-Einstiegsdokuments enthalten.

**SPM-MAN-020**

Die Eigenschaft `entry` muss (MUST) einen relativen Dateipfad
gemäß Abschnitt 6 enthalten.

**SPM-MAN-021**

Jede lokalisierte Anleitung sollte (SHOULD) einen für Menschen
lesbaren `title` in der jeweiligen Sprache bereitstellen.

**SPM-MAN-022**

Fehlt ein Titel, sollten (SHOULD) Consumer einen geeigneten Titel
aus der ersten Überschrift erster Ebene des Einstiegsdokuments
ableiten, sofern diese vorhanden ist.

**SPM-MAN-023**

Eine lokalisierte Anleitung darf (MAY) eine Eigenschaft `description`
mit einer kurzen Zusammenfassung ihrer Inhalte bereitstellen.

**SPM-MAN-024**

Eine lokalisierte Anleitung darf (MAY) zur Unterstützung von Suche,
Indexierung und Auffindbarkeit `keywords` bereitstellen.

**SPM-MAN-025**

Sofern vorhanden, muss (MUST) `keywords` ein nicht leeres Array
eindeutiger, nicht leerer Zeichenketten sein.


### 7.7 Kapitel

Kapitel stellen eine optionale, maschinenlesbare Navigationsstruktur
für eine lokalisierte Anleitung bereit.

Ein Kapitel kann auf ein einzelnes Dokument oder einen bestimmten
Abschnitt innerhalb eines Dokuments verweisen.

**SPM-MAN-026**

Eine lokalisierte Anleitung darf (MAY) eine Eigenschaft `chapters`
definieren.

**SPM-MAN-027**

Sofern vorhanden, muss (MUST) `chapters` ein nicht leeres Array
von Kapitelobjekten sein.

**SPM-MAN-028**

Consumer müssen (MUST) die im Manifest definierte Reihenfolge
der Kapitel beibehalten.

Für Kapitelobjekte sind folgende Eigenschaften definiert.

| Eigenschaft | Typ | Verbindlichkeit |
| --- | --- | --- |
| `id` | string | Verpflichtend |
| `title` | string | Verpflichtend |
| `entry` | string | Verpflichtend |
| `anchor` | string | Optional |
| `children` | Array von Kapitelobjekten | Optional |
| `x-*` | Beliebiger JSON-Wert | Optional |

**SPM-MAN-029**

Jedes Kapitel muss (MUST) die Eigenschaften `id`, `title`
und `entry` enthalten.

**SPM-MAN-030**

Die Eigenschaft `id` muss (MUST) eine sprachunabhängige Kennung
enthalten, die folgendem Muster entspricht:

`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`

Beispiele:

- `installation`
- `getting-started`
- `cms-elements`
- `configuration`
- `api-v2`

**SPM-MAN-031**

Kapitelkennungen müssen (MUST) innerhalb der vollständigen
Kapitelhierarchie jeder lokalisierten Anleitung eindeutig sein.

**SPM-MAN-032**

Inhaltlich gleichwertige Kapitel unterschiedlicher Sprachfassungen
müssen (MUST) dieselbe Kapitelkennung verwenden.

**SPM-MAN-033**

Kapitelkennungen sollten (SHOULD) über verschiedene Versionen
der Erweiterung hinweg stabil bleiben, solange ihr Gegenstand
im Wesentlichen unverändert bleibt.

**SPM-MAN-034**

Die Eigenschaft `title` muss (MUST) einen nicht leeren,
für Menschen lesbaren Kapiteltitel in der jeweiligen Sprache
enthalten.

**SPM-MAN-035**

Die Eigenschaft `entry` muss (MUST) über einen relativen
Dateipfad gemäß Abschnitt 6 auf ein vorhandenes Markdown-Dokument
verweisen.

**SPM-MAN-036**

Eine Eigenschaft `entry` darf (MUST NOT) kein URL-Fragment
und keinen Query-String enthalten.

**SPM-MAN-037**

Ein Kapitel darf (MAY) eine Eigenschaft `anchor` zur Identifizierung
einer bestimmten Position innerhalb des referenzierten Dokuments
bereitstellen.

**SPM-MAN-038**

Sofern vorhanden, muss (MUST) ein `anchor` eine nicht leere
Fragmentkennung ohne vorangestelltes Rautezeichen (`#`) enthalten.

**SPM-MAN-039**

Die angegebene Sprungmarke muss (MUST) ein vorhandenes Ziel
innerhalb des gerenderten Dokuments identifizieren.

**SPM-MAN-040**

Ein Kapitel darf (MAY) eine Eigenschaft `children` zur Definition
verschachtelter Kapitel enthalten.

**SPM-MAN-041**

Sofern vorhanden, muss (MUST) `children` ein nicht leeres Array
von Kapitelobjekten sein, für die dieselben Anforderungen wie
für Kapitel der obersten Ebene gelten.

**SPM-MAN-042**

Consumer sollten (SHOULD) hierarchische Kapitelnavigation
unterstützen.


### 7.8 Integration in die Administration

Das Objekt `administration` stellt Informationen zur Integration
einer Anleitung in die Administration bereit.

**SPM-MAN-043**

Das Manifest darf (MAY) ein Objekt `administration` enthalten.

**SPM-MAN-044**

Sofern vorhanden, muss (MUST) das Objekt `administration`
eine Eigenschaft `route` enthalten.

**SPM-MAN-045**

Die Eigenschaft `route` muss (MUST) eine nicht leere Zeichenkette
enthalten, die eine registrierte Administration-Route zum Aufruf
der Anleitung bezeichnet.

**SPM-MAN-046**

Die Eigenschaft `route` darf (MUST NOT) keine absolute URL,
keinen ausführbaren Code und keinen URL-Pfad enthalten.

Beispiel:

```json
{
    "administration": {
        "route": "sec.ip2location.manual"
    }
}
```

Das Fehlen dieser Eigenschaft ermöglicht alternative
Integrationsstrategien wie Modaldialoge, Seitenleisten und
eingebettete Anleitungen.


### 7.9 Externe Links

Das Objekt `links` stellt optionale Verweise auf ergänzende
externe Ressourcen bereit.

| Eigenschaft | Zweck |
| --- | --- |
| `documentation` | Zusätzliche Online-Dokumentation |
| `support` | Support-Ressourcen |
| `repository` | Sourcecode-Repository |

**SPM-MAN-047**

Das Manifest darf (MAY) ein Objekt `links` enthalten.

**SPM-MAN-048**

Sofern vorhanden, muss (MUST) das Objekt `links` mindestens
eine unterstützte Link-Eigenschaft enthalten.

**SPM-MAN-049**

Jede unterstützte Link-Eigenschaft muss (MUST) eine absolute
HTTPS-URL enthalten.

**SPM-MAN-050**

Über `links` referenzierte externe Ressourcen dürfen (MUST NOT)
für das Lesen der lokal ausgelieferten Anleitung nicht erforderlich sein.

**SPM-MAN-051**

Consumer dürfen (MUST NOT) externe Ressourcen allein aufgrund
ihrer Angabe im Manifest nicht automatisch abrufen.

Externe Links sind für die ausdrücklich durch Benutzer
initiierte Navigation vorgesehen.


### 7.10 Herstellerspezifische Erweiterungen

Herstellerspezifische Eigenschaften ermöglichen die Erweiterung
des Manifests unter Beibehaltung des standardisierten Datenmodells.

**SPM-MAN-052**

Herstellerspezifische Eigenschaften dürfen (MAY) im Root-Objekt,
in lokalisierten Anleitungsobjekten, Kapitelobjekten sowie den
Objekten `administration` und `links` definiert werden.

**SPM-MAN-053**

Herstellerspezifische Eigenschaftsnamen müssen (MUST) mit `x-`
beginnen und folgendem Muster entsprechen:

`^x-[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`

**SPM-MAN-054**

Herstellerspezifische Eigenschaftsnamen sollten (SHOULD) zur
Vermeidung von Namenskonflikten eine herstellerspezifische
Kennung enthalten.

**SPM-MAN-055**

Herstellerspezifische Eigenschaften dürfen (MAY) unter Beachtung
der allgemeinen Sicherheitsanforderungen dieser Spezifikation
beliebige gültige JSON-Werte enthalten.

**SPM-MAN-056**

Consumer müssen (MUST) ihnen unbekannte herstellerspezifische
Eigenschaften bei der Verarbeitung von Standardfunktionen
ignorieren.

**SPM-MAN-057**

Herstellerspezifische Eigenschaften dürfen (MUST NOT) die
Bedeutung standardisierter Eigenschaften nicht verändern oder
verbindliche Anforderungen abschwächen.

**SPM-MAN-058**

Das Lesen der standardisierten Inhalte einer Anleitung darf
(MUST NOT) nicht von der Unterstützung herstellerspezifischer
Eigenschaften abhängen.

**SPM-MAN-059**

Eigenschaften, die weder durch diese Spezifikation definiert
sind noch den Namenskonventionen für herstellerspezifische
Eigenschaften entsprechen, müssen (MUST) bei der Validierung
des Manifests zurückgewiesen werden.

Diese Einschränkung gilt nicht für die interne Struktur
herstellerspezifischer Eigenschaftswerte.

Beispiel:

```json
{
    "x-sec": {
        "documentationId": "ip2location",
        "category": "shopping-experiences"
    }
}
```


### 7.11 Allgemeine Anforderungen an Eigenschaftswerte

**SPM-MAN-060**

Durch diese Spezifikation definierte Zeichenketten dürfen
(MUST NOT) weder leer sein noch ausschließlich aus
Leerraumzeichen bestehen.

**SPM-MAN-061**

Optionale Standardeigenschaften müssen (MUST) bei fehlenden
Werten weggelassen werden. Der JSON-Wert `null` darf (MUST NOT)
nicht als Ersatz verwendet werden.

**SPM-MAN-062**

Für Menschen lesbare Titel, Beschreibungen und Schlüsselwörter
müssen (MUST) als reiner Text behandelt werden.

**SPM-MAN-063**

Consumer dürfen (MUST NOT) Eigenschaftswerte des Manifests nicht als
ausführbaren Code, HTML oder Template-Ausdrücke interpretieren.

Diese Einschränkungen gelten für sämtliche Standardeigenschaften,
sofern nicht ausdrücklich etwas anderes festgelegt ist.


### 7.12 Minimales Beispiel

Das folgende Beispiel beschreibt eine Anleitung mit einer
einzelnen deutschen Sprachfassung.

```json
{
    "specificationVersion": "0.1.0",
    "defaultLocale": "de-DE",
    "manuals": {
        "de-DE": {
            "entry": "de-DE/manual.md"
        }
    }
}
```


### 7.13 Mehrsprachiges Beispiel

Das folgende Beispiel veranschaulicht optionale Metadaten,
hierarchische Kapitel, Sprungmarken, die Integration in die
Administration und externe Links.

```json
{
    "$schema": "https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/schema/0.1.0/manual.schema.json",
    "specificationVersion": "0.1.0",
    "defaultLocale": "de-DE",
    "manuals": {
        "de-DE": {
            "title": "IP2Location – Anleitung",
            "description": "Standortabhängige Inhalte konfigurieren.",
            "entry": "de-DE/manual.md",
            "keywords": [
                "Geolokalisierung",
                "Standort",
                "Umkreis"
            ],
            "chapters": [
                {
                    "id": "getting-started",
                    "title": "Erste Schritte",
                    "entry": "de-DE/manual.md",
                    "anchor": "erste-schritte"
                },
                {
                    "id": "configuration",
                    "title": "Konfiguration",
                    "entry": "de-DE/chapters/configuration.md",
                    "children": [
                        {
                            "id": "configuration-radius",
                            "title": "Umkreis konfigurieren",
                            "entry": "de-DE/chapters/configuration.md",
                            "anchor": "umkreis"
                        }
                    ]
                }
            ]
        },
        "en-GB": {
            "title": "IP2Location – Manual",
            "description": "Configure location-based content.",
            "entry": "en-GB/manual.md",
            "keywords": [
                "Geolocation",
                "Location",
                "Radius"
            ],
            "chapters": [
                {
                    "id": "getting-started",
                    "title": "Getting started",
                    "entry": "en-GB/manual.md",
                    "anchor": "getting-started"
                },
                {
                    "id": "configuration",
                    "title": "Configuration",
                    "entry": "en-GB/chapters/configuration.md",
                    "children": [
                        {
                            "id": "configuration-radius",
                            "title": "Configure the radius",
                            "entry": "en-GB/chapters/configuration.md",
                            "anchor": "radius"
                        }
                    ]
                }
            ]
        }
    },
    "administration": {
        "route": "sec.ip2location.manual"
    },
    "links": {
        "documentation": "https://example.com/documentation/",
        "support": "https://example.com/support/",
        "repository": "https://github.com/example/plugin"
    }
}
```

Die Beispiele in diesem Abschnitt sind informativ.


## 8. Dokumentationsformat

### 8.1 Quelldateien

Anleitungen verwenden [GitHub Flavored Markdown (GFM) 0.29-gfm](https://github.github.com/gfm/). Dieses Profil regelt die Darstellung von HTML-Quelltext, die Unterstützung einzelner Funktionen und das Navigationsverhalten der Administration. Bei Abweichungen haben diese Regeln Vorrang vor GFM.

**SPM-FMT-001**

Alle Dokumente der Anleitung einschließlich Einstiegsdokumenten und Kapiteln müssen (MUST) die kleingeschriebene Dateiendung `.md` tragen.

**SPM-FMT-002**

Autoren müssen (MUST) Dokumente als UTF-8 ohne Byte Order Mark speichern.

**SPM-FMT-003**

Autoren sollten (SHOULD) LF als Zeilenende verwenden und jede Datei mit einem Zeilenumbruch abschließen.

**SPM-FMT-004**

Renderer müssen (MUST) sowohl LF als auch CRLF als Zeilenende unterstützen.

**SPM-FMT-005**

Renderer müssen (MUST) Dokumente gemäß GFM mit den in diesem Abschnitt beschriebenen Ausnahmen und Ergänzungen interpretieren.

Das Profil legt keine maximale Zeilenlänge fest und definiert kein YAML Front Matter. Die Metadaten stammen aus dem Manifest.

### 8.2 Struktur und Formatierung

**SPM-FMT-006**

Jedes Dokument sollte (SHOULD) genau eine Überschrift erster Ebene enthalten und beim Abstieg in der Hierarchie keine Ebene überspringen.

**SPM-FMT-007**

Renderer müssen (MUST) Überschriften der Ebenen 1–6, Absätze, Kursiv- und Fettschrift, Durchstreichungen, geordnete und ungeordnete Listen samt Verschachtelung, Blockzitate, Trennlinien, Escape-Sequenzen, Unicode-Text, Inline-Code, eingerückte und eingezäunte Codeblöcke, Links, Bilder und GFM-Tabellen unterstützen.

**SPM-FMT-008**

Renderer sollten (SHOULD) GFM-Aufgabenlisten mit dem jeweiligen Erledigungsstatus darstellen.

**SPM-FMT-009**

Renderer dürfen (MAY) ausgeschriebene URLs gemäß der erweiterten GFM-Linkerkennung automatisch verlinken. Für alle erzeugten Links gilt Abschnitt 8.5.

### 8.3 HTML-Quelltext und Code

**SPM-FMT-010**

Renderer dürfen (MUST NOT) weder HTML-Quelltext aus Markdown aktivieren noch eingebettete Skripte ausführen, Template-Ausdrücke auswerten, mitgelieferte Styles anwenden oder eingebettete Frames erzeugen. Das schließt Inline-Eventhandler sowie Twig- und Vue-Ausdrücke ein.

**SPM-FMT-011**

Renderer müssen (MUST) Codebeispiele einschließlich HTML und Blöcken mit unbekannter Sprachkennung als wörtlichen Text anzeigen.

**SPM-FMT-012**

Renderer sollten (SHOULD) die Syntax erkannter Programmiersprachen in Codeblöcken hervorheben.

**SPM-FMT-013**

Renderer dürfen (MAY) eine Schaltfläche zum Kopieren des ursprünglichen Codes anbieten.

### 8.4 Automatische Sprungmarken

**SPM-FMT-014**

Renderer müssen (MUST) in Dokumentreihenfolge für jede Überschrift eine eindeutige logische Fragmentkennung nach der [GitHub-Konvention für Abschnittslinks](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#section-links) erzeugen. Für diese Version gelten die folgenden Regeln.

1. Extrahiere den Überschriftentext einschließlich Linktext und Inline-Code. Entferne Formatierungszeichen und äußeren Leerraum.
2. Wandle den Text ohne Transliteration in Kleinbuchstaben um. Behalte Unicode-Buchstaben, kombinierende Zeichen, Zahlen, Unterstriche und Bindestriche bei. Entferne sonstige Satzzeichen, Symbole und Leerraum außer gewöhnlichen Leerzeichen.
3. Ersetze jedes gewöhnliche Leerzeichen durch einen Bindestrich. Behalte aufeinanderfolgende Bindestriche bei. Für ein leeres Ergebnis verwendet dieses Profil ersatzweise `section`.
4. Ist das Ergebnis bereits vergeben, hänge an das ursprüngliche Ergebnis nacheinander `-1`, `-2` usw. an, bis die erste freie Kennung gefunden ist. Beginne für jedes Dokument mit einer leeren Menge vergebener Kennungen.

**SPM-FMT-015**

Sprungmarken im Manifest und Dokumentfragmente müssen (MUST) dieselben logischen Ziele auflösen. Ein Renderer kann DOM-IDs mit einem Präfix versehen, um Anleitungen innerhalb der Administration voneinander zu trennen.

Diese Version definiert keine expliziten Überschriftenattribute wie `{#id}`. Die folgenden Überschriften stehen im selben Dokument.

| Überschrift | Fragment |
| --- | --- |
| Größe & Maße | `größe--maße` |
| Einführung | `einführung` |
| API_v2 | `api_v2` |
| Setup | `setup` |
| Setup-1 | `setup-1` |
| Setup | `setup-2` |

### 8.5 Links und Navigation

**SPM-FMT-016**

Consumer müssen (MUST) lokale Markdown-Links und Fragmente innerhalb der Anleitung öffnen. Für Pfade gilt Abschnitt 6, für Sprungziele Abschnitt 8.4. Ein einzelnes Fragment verweist auf das aktuelle Dokument. Bei einem Pfad mit Fragment öffnet der Consumer zuerst das Zieldokument und navigiert dann zur Überschrift.

**SPM-FMT-017**

Externe Weblinks müssen (MUST) absolute HTTPS-URLs verwenden und bei Betätigung in einem eigenen Browserkontext mit `target="_blank"` und `rel="noopener noreferrer"` oder gleichwertiger Isolation und gleichwertigem Referrer-Schutz öffnen.

**SPM-FMT-018**

Consumer dürfen (MAY) einen vom Benutzer betätigten `mailto:`-Link an die konfigurierte E-Mail-Anwendung übergeben.

**SPM-FMT-019**

Consumer dürfen (MUST NOT) weder andere externe Linkschemata noch netzwerkrelative Verweise wie `//example.org` aktivieren. Damit sind HTTP-, JavaScript-, Data- und File-URLs ausgeschlossen.

Diese Regeln betreffen Links in Markdown. Einstiegspfade im Manifest enthalten keine Fragmente. So kann ein Markdown-Link `setup.md#api` verwenden, während ein Kapitel `entry` und `anchor` getrennt angibt.

### 8.6 Hinweise und optionale Funktionen

**SPM-FMT-020**

Renderer sollten (SHOULD) GitHub-Hinweise in Blockzitaten anhand der Kennungen `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` und `[!CAUTION]` in der ersten Zeile erkennen und ihre sichtbaren Bezeichnungen lokalisieren.

**SPM-FMT-021**

Renderer ohne spezielle Unterstützung für Hinweise müssen (MUST) die Nachricht als lesbares Blockzitat erhalten.

**SPM-FMT-022**

Renderer dürfen (MAY) unter denselben Sicherheits- und Datenschutzanforderungen Fußnoten, mathematische Formeln, Mermaid-Diagramme, automatisch erzeugte Inhaltsverzeichnisse und Bildvergrößerungen unterstützen.

**SPM-FMT-023**

Wesentliche Anweisungen müssen (MUST) auch ohne optionale Funktionen verständlich bleiben.

**SPM-FMT-024**

Autoren sollten (SHOULD) wesentliche Informationen in Textform bereitstellen und informative Bilder mit aussagekräftigen Alternativtexten versehen.


## 9. Lokalisierung

### 9.1 Locale-Kennungen

Diese Spezifikation verwendet eine Teilmenge von [BCP 47](https://www.rfc-editor.org/rfc/rfc5646). Beispiele sind `de`, `de-CH`, `es-419`, `zh-Hans` und `zh-Hant-TW`.

**SPM-LOC-001**

Locale-Kennungen im Manifest müssen (MUST) einen registrierten zwei- oder dreibuchstabigen Sprachcode in Kleinschreibung verwenden. Optional folgen ein vierbuchstabiger Script-Code mit großem Anfangsbuchstaben und eine Region aus zwei Großbuchstaben oder drei Ziffern. Bindestriche trennen die Bestandteile. Innerhalb der Bestandteile sind nur ASCII-Buchstaben und Ziffern zulässig.

**SPM-LOC-002**

Consumer müssen (MUST) Kennungen im Manifest exakt vergleichen. Bei eingehenden Sprachpräferenzen ist die Schreibweise vor dem Vergleich an die Manifestkonvention anzupassen. Eine fehlende oder nicht unterstützte Präferenz beendet die Suche nicht.

### 9.2 Sprachabdeckung

**SPM-LOC-003**

Die Standardfassung muss (MUST) alle wesentlichen Aufgaben und Anweisungen abdecken. Abschnitt 7 verlangt mindestens eine Sprachfassung. Regionale Ergänzungen können zusätzliche Inhalte für ihre jeweilige Zielgruppe enthalten.

**SPM-LOC-004**

Autoren sollten (SHOULD) Englisch und die Sprachen ihrer Zielmärkte anbieten.

**SPM-LOC-005**

Weitere Übersetzungen dürfen (MAY) unvollständig sein. Ein fehlendes Kapitel wird im Kapitelbaum der jeweiligen Sprachfassung ausgelassen.

### 9.3 Vorgaben des Herstellers

**SPM-LOC-006**

Die Root-Eigenschaft `fallbackLocales` darf (MAY) bevorzugte Alternativen nach dem Sprachabgleich festlegen. Fehlt die Eigenschaft, entfällt dieser zusätzliche Schritt.

**SPM-LOC-007**

Sofern vorhanden, muss (MUST) `fallbackLocales` ein nicht leeres, geordnetes Array eindeutiger Locale-Kennungen sein. Jeder Wert muss exakt einem Schlüssel in `manuals` entsprechen.

**SPM-LOC-008**

Eine ausdrücklich aufgeführte `defaultLocale` muss (MUST) am Ende des Arrays stehen. Fehlt sie im Array, ist sie automatisch der letzte Kandidat. Eine sprachlich passende Standardfassung kann bereits beim Sprachabgleich Vorrang haben.

### 9.4 Auswahlreihenfolge

**SPM-LOC-009**

Consumer müssen (MUST) die aktive Oberflächensprache der Administration unabhängig von Storefront, Verkaufskanal und Inhaltssprache der Entität verwenden. Eine gültige manuelle Auswahl hat Vorrang.

**SPM-LOC-010**

Consumer müssen (MUST) die folgende geordnete Liste bilden und jede verfügbare Locale nur beim ersten Auftreten berücksichtigen. Die Reihenfolge der JSON-Objekteigenschaften hat keinen Einfluss.

1. Verwende die ausdrücklich gewählte Sprachfassung, sofern sie noch verfügbar ist. Andernfalls gilt die Administrationssprache als angeforderte Sprache.
2. Prüfe die exakte Übereinstimmung, dann bei angefordertem Script dieselbe Sprache und Schrift ohne Region, danach den reinen Sprachcode.
3. Prüfe die verbleibenden kompatiblen Fassungen derselben Sprache. Bevorzuge unter diesen die Standardfassung, danach die vollständigen Kennungen in aufsteigender ASCII-Reihenfolge.
4. Prüfe `fallbackLocales` in der angegebenen Reihenfolge.
5. Prüfe `defaultLocale`, falls sie noch nicht berücksichtigt wurde.

**SPM-LOC-011**

Schritt 3 darf (MUST NOT) keine ausdrücklich abweichende Schrift wählen. Diese Einschränkung gilt nur für den automatischen Abgleich innerhalb derselben Sprache. Explizite Herstellervorgaben und die abschließende Standardfassung bleiben verfügbar.

**SPM-LOC-012**

Consumer müssen (MUST) für den Einstieg die erste verfügbare Fassung verwenden. Ohne nutzbare Sprachpräferenz beginnt die Auswahl bei Schritt 4.

### 9.5 Manuelle Sprachauswahl

**SPM-LOC-013**

Bei mehreren Sprachfassungen sollten (SHOULD) Consumer eine Sprachauswahl mit Eigenbezeichnungen und eine Rückkehr zur automatischen Auswahl anbieten.

**SPM-LOC-014**

Eine manuelle Auswahl muss (MUST) während der geöffneten Anleitung erhalten bleiben und die Spracheinstellungen der Plattform unverändert lassen.

**SPM-LOC-015**

Consumer dürfen (MAY) die Auswahl sitzungsübergreifend speichern.

**SPM-LOC-016**

Gespeicherte Präferenzen müssen (MUST) je Benutzer und Erweiterung getrennt und zurücksetzbar sein. Entfallene Sprachfassungen sind zu ignorieren.

### 9.6 Kapitel und Teilübersetzungen

**SPM-LOC-017**

Consumer müssen (MUST) den vollständigen Kapitelbaum der Standardfassung als Navigationsgrundlage erhalten. Suche jede Kennung in der gesamten Hierarchie in der Reihenfolge aus Abschnitt 9.4. Verwende Titel, Dokument und Sprungmarke gemeinsam aus dem ersten Treffer.

**SPM-LOC-018**

Die angeforderte Sprache muss (MUST) beim Anzeigen eines Ersatzkapitels erhalten bleiben. Ein defekter Verweis ist ein Validierungsfehler und gilt nicht als fehlende Übersetzung.

**SPM-LOC-019**

Übersetzungen dürfen (MAY) sprachspezifische Kapitel ergänzen. Ihre Reihenfolge bleibt in einer eigenen ergänzenden Navigationsgruppe für diese Sprachfassung erhalten.

**SPM-LOC-020**

Beim Sprachwechsel sollte (SHOULD) das aktuelle Kapitel möglichst anhand der ID erhalten bleiben. Fehlt die ID in der neuen Kandidatenliste, öffne das gewählte Einstiegsdokument.

**SPM-LOC-021**

Consumer müssen (MUST) bei Abweichungen von der angeforderten Locale die tatsächliche Sprache sichtbar kennzeichnen, auch bei Ersatzkapiteln in der Navigation. Für den dargestellten Inhalt ist die tatsächliche Sprache per HTML-Attribut `lang` oder gleichwertig anzugeben.

**SPM-LOC-022**

Consumer dürfen (MAY) die Kapitelabdeckung als Anteil der übersetzten Standard-Kapitelkennungen an allen eindeutigen Standard-Kapitelkennungen einschließlich Unterkapiteln anzeigen. Ersatzinhalte und Ergänzungen zählen nicht. Ohne Standard-Kapitelkennungen entfällt die Anzeige. Der Wert beschreibt nur die Struktur.

### 9.7 Leserichtung

**SPM-LOC-023**

Consumer sollten (SHOULD) beide Leserichtungen über `dir` oder eine gleichwertige Technik unterstützen, auch bei Ersatzinhalten. Code und technische Kennungen sollten ihre vorgesehene Leserichtung unabhängig davon behalten.

Externe maschinelle Übersetzung liegt außerhalb des Geltungsbereichs dieser Spezifikation.

### 9.8 Beispiel

Bei deutscher Standardfassung und Englisch an erster Stelle der Fallback-Liste öffnet eine niederländische Anfrage die englische Anleitung. Ein fehlendes englisches Kapitel öffnet sich auf Deutsch. Bei österreichischem Deutsch wird direkt die deutsche Fassung gewählt.

```json
{
    "specificationVersion": "0.1.0",
    "defaultLocale": "de-DE",
    "fallbackLocales": [
        "en-GB",
        "de-DE"
    ],
    "manuals": {
        "de-DE": {
            "entry": "de-DE/manual.md"
        },
        "en-GB": {
            "entry": "en-GB/manual.md"
        }
    }
}
```


## 10. Integration in die Administration

### 10.1 Zugang und Geltungsbereich

**SPM-ADM-001**

Eine installierte und aktive Erweiterung muss (MUST) mindestens einen dauerhaft erreichbaren Einstiegspunkt zur vollständigen Anleitung innerhalb der Administration bereitstellen. Dieser Zugang muss auch nach der Ersteinrichtung erhalten bleiben.

**SPM-ADM-002**

Die Erweiterung muss (MUST) diesen Zugang ohne separat zu installierenden Anleitungsbetrachter bereitstellen. Ein zentraler Verweis allein reicht nicht aus, wenn er eine zusätzliche Erweiterung voraussetzt.

**SPM-ADM-003**

Vorhandene Einstellungsseiten einschließlich der Standardkonfiguration sowie eigene Administrationsmodule sollten (SHOULD) jeweils direkten Zugang zur Anleitung bieten.

**SPM-ADM-004**

Erweiterungen dürfen (MAY) aus Bearbeitungsansichten wie den Einstellungen von CMS-Elementen und -Blöcken direkt auf passende Kapitel verweisen.

Dieser Abschnitt gilt für installierte und aktive Erweiterungen. Der Zugriff in anderen Phasen des Lebenszyklus liegt außerhalb des Geltungsbereichs dieser Version.

### 10.2 Darstellung

**SPM-ADM-005**

Eine Erweiterung darf (MAY) die Anleitung auf einer eigenständigen Seite, in einem Tab, in einem Modaldialog oder in einer Seitenleiste darstellen. Alle Varianten sind gleichwertig, sofern sie die vollständige Anleitung zugänglich machen und die anwendbaren Anforderungen erfüllen.

**SPM-ADM-006**

Hersteller dürfen (MAY) Gestaltung und Komponenten selbst wählen. Die Spezifikation setzt keine bestimmte Komponentenbibliothek voraus.

Die Referenzimplementierung sieht eine eigenständige Seite (Variante A) vor. Beispielsweise kann die Einstellungsseite eine Schaltfläche für die Anleitung und die Anleitungsseite eine lokalisierte Aktion zur Rückkehr anbieten.

### 10.3 Beschriftung und Platzierung

**SPM-ADM-007**

Der primäre Einstiegspunkt muss (MUST) unabhängig von der Sprache der Anleitung die Oberflächensprache der Administration verwenden. Die Aktion heißt auf Englisch `Manual` und auf Deutsch `Anleitung`. Für andere Sprachen gilt die entsprechende Übersetzung. In einer gemeinsamen Liste kann der Name der Erweiterung zusätzlichen Kontext liefern.

**SPM-ADM-008**

Die primäre Aktion sollte (SHOULD) sichtbaren Text mit einem Symbol für ein aufgeschlagenes Buch kombinieren.

**SPM-ADM-009**

Ein Bedienelement ohne sichtbaren Text muss (MUST) die lokalisierte Aktionsbezeichnung als zugänglichen Namen bereitstellen.

**SPM-ADM-010**

Ein Herstellerlogo sollte (SHOULD NOT) nicht der einzige sichtbare Hinweis auf den Zugang zur Anleitung sein.

**SPM-ADM-011**

Implementierungen dürfen (MUST NOT) das Shopware-Logo nicht zur Kennzeichnung der Konformität mit dieser unabhängigen Spezifikation verwenden.

**SPM-ADM-012**

Auf Seiten mit Aktionsbereich sollte (SHOULD) die Anleitung dort als optisch nachgeordnete Aktion vor einer gegebenenfalls vorhandenen Speichern-Aktion erscheinen.

### 10.4 Bearbeitungszustand und Rückkehr

**SPM-ADM-013**

Beim Öffnen, Lesen oder Schließen der Anleitung dürfen (MUST NOT) Einstellungen und sonstige Eingaben nicht automatisch gespeichert, verworfen oder verändert werden.

**SPM-ADM-014**

Die Integration sollte (SHOULD) den Bearbeitungszustand einschließlich ungespeicherter Feldwerte und des aktiven Tabs erhalten.

**SPM-ADM-015**

Wenn die Navigation ungespeicherte Änderungen gefährdet, muss (MUST) die Integration eine sichere Alternative anbieten oder vor dem Verwerfen eine ausdrückliche Bestätigung einholen. Ein Abbruch erhält die Bearbeitungsansicht und alle Eingaben.

**SPM-ADM-016**

Benutzer müssen (MUST) zur aufrufenden Ansicht zurückkehren oder die eingebettete Anleitung schließen können. Bei Direktaufrufen ohne bekannten Ursprung ist eine Rückkehr zu einer zugänglichen Erweiterungs- oder Administrationsansicht anzubieten.

**SPM-ADM-017**

Bei der Rückkehr sollte (SHOULD) die Integration die vorherige Scrollposition wiederherstellen und den Tastaturfokus auf das noch vorhandene auslösende Bedienelement zurücksetzen.

### 10.5 Berechtigungen

**SPM-ADM-018**

Die Integration muss (MUST) Zugriffsrechte beachten und geschützte Daten, Zugangsdaten sowie privilegierte Laufzeitinformationen aus der Anleitung heraushalten.

**SPM-ADM-019**

Das Lesen einer Anleitung darf (MUST NOT) weder zusätzliche Schreibrechte erfordern noch automatisch Berechtigungen erteilen.

**SPM-ADM-020**

Eine Erweiterung darf (MAY) ein eigenes Leserecht definieren. Erfordert die Einstellungsseite Schreibrechte, ist für Benutzer mit reinem Lesezugriff auf die Anleitung ein anderer Einstiegspunkt bereitzustellen.

### 10.6 Fehlerbehandlung

**SPM-ADM-021**

Die Integration muss (MUST) Fehler der Anleitung von der Bearbeitungsansicht, der Erweiterung und anderen Modulen isolieren. Ist die Anzeige unmöglich, sind eine lokalisierte Erklärung und eine funktionierende Rückkehr anzubieten. Interne Diagnosedaten bleiben verborgen.

**SPM-ADM-022**

Consumer müssen (MUST) bei fehlenden Übersetzungen Abschnitt 9 anwenden. Ist kein passendes Kapitel verfügbar, ist die Übersicht anzubieten. Fehlt eine Sprungmarke, erscheint der Dokumentanfang mit einem Hinweis. Bei fehlenden Bildern bleibt der Alternativtext erhalten. Externe Ausfälle lassen die lokale Anleitung nutzbar.

### 10.7 Routen und zentrale Einstiegspunkte

**SPM-ADM-023**

Eine benannte Anleitungsroute sollte (SHOULD) auf `.manual` enden, beispielsweise `sec.ip2location.manual`. Abschnitt 7.8 regelt die optionale Angabe im Manifest.

**SPM-ADM-024**

Eine zentrale Erweiterungsverwaltung darf (MAY) eine zusätzliche Aktion zum Öffnen der eigenen Anleitung der aktiven Erweiterung anbieten. Diese Version definiert weder einen eigenständigen Consumer noch ein globales Tastaturkürzel.

### 10.8 Versionsangaben

**SPM-ADM-025**

Die Anleitung sollte (SHOULD) die installierte Erweiterungsversion aus den verfügbaren Installationsmetadaten anzeigen, etwa neben dem Titel oder in der Fußzeile.

**SPM-ADM-026**

Ein technischer Informationsbereich darf (MAY) zusätzlich die Spezifikationsversion mit einer von der installierten Erweiterungsversion eindeutig unterscheidbaren Beschriftung anzeigen.


## 11. Navigation und Auffindbarkeit

### 11.1 Navigationsmodell

Eine Anleitung kann Dokumente verknüpfen, Kapitel gliedern und Abschnitte innerhalb eines Dokuments zugänglich machen. Dieses Modell funktioniert auch mit einer einzelnen Markdown-Datei.

**SPM-NAV-001**

Wenn das Manifest Kapitel definiert, muss (MUST) die Hauptnavigation Hierarchie, Reihenfolge und Titel des gemäß Abschnitt 9 aufgelösten Kapitelbaums übernehmen. Im Inhalt bleibt der Wortlaut der Dokumentüberschriften erhalten.

**SPM-NAV-002**

Die Kapitelauswahl muss (MUST) das Einstiegsdokument an der angegebenen Sprungmarke öffnen. Ohne Sprungmarke beginnt die Anzeige am Dokumentanfang. Für fehlende Ziele gilt Abschnitt 10.6.

**SPM-NAV-003**

Ein Dokument mit Manifestnavigation darf (MAY) eine zusätzliche lokale Gliederung aus Überschriften anbieten. Der primäre Kapitelbaum bleibt dabei erhalten.

### 11.2 Automatisches Inhaltsverzeichnis

**SPM-NAV-004**

Ohne Manifestkapitel sollte (SHOULD) der Renderer für jedes Dokument mit insgesamt mindestens zwei Überschriften der Ebenen H2 und H3 ein Inhaltsverzeichnis erzeugen.

**SPM-NAV-005**

Eine automatisch erzeugte Gliederung muss (MUST) H1 auslassen, H2 und H3 in Dokumentreihenfolge aufnehmen und auf die Sprungmarken aus Abschnitt 8.4 verweisen. Jede Überschrift steht unter der letzten vorangehenden Überschrift einer höheren berücksichtigten Ebene. Ohne übergeordnete Überschrift steht sie auf der obersten Ebene.

**SPM-NAV-006**

Eine automatisch erzeugte Gliederung darf (MAY) H4 bis H6 aufnehmen. Alle Überschriften behalten unabhängig davon ihre Sprungmarken.

### 11.3 Position und Bedienung

Die Platzierung am rechten Rand trennt die Navigation der Anleitung von der links angeordneten Navigation der Administration.

**SPM-NAV-007**

Ein vorhandenes Inhaltsverzeichnis muss (MUST) rechts neben dem Lesebereich stehen oder sich von dessen rechtem Rand aus öffnen. Auf schmalen Bildschirmen kann es den Inhalt überlagern, ohne dauerhaft Platz zu beanspruchen.

**SPM-NAV-008**

Bei jeder Ansichtsgröße müssen (MUST) Benutzer das gesamte Inhaltsverzeichnis ein- und ausklappen können, ohne die Leseposition zu verlieren. Das Bedienelement bleibt in beiden Zuständen erreichbar und gibt den Aufklappzustand an.

**SPM-NAV-009**

Auf breiten Bildschirmen sollte (SHOULD) das ausgeklappte Verzeichnis beim Lesen sichtbar bleiben und bei Platzmangel unabhängig scrollbar sein.

### 11.4 Aktuelle Position

**SPM-NAV-010**

Die Navigation sollte (SHOULD) den aktuellen Eintrag optisch und semantisch kennzeichnen, ihn beim Scrollen aktualisieren und seine übergeordneten Einträge bei geöffnetem Verzeichnis aufklappen. Ein eingeklapptes Verzeichnis bleibt beim Scrollen geschlossen.

**SPM-NAV-011**

Das Verzeichnis darf (MAY) den aktuellen Eintrag in seinen sichtbaren Bereich scrollen, ohne den Tastaturfokus oder das Dokument zu verschieben.

**SPM-NAV-012**

Die Navigation darf (MAY) animierte Übergänge verwenden.

**SPM-NAV-013**

Übergänge sollten (SHOULD) die Benutzereinstellung für reduzierte Bewegung berücksichtigen.

### 11.5 Navigation zwischen Kapiteln

**SPM-NAV-014**

Anleitungen mit mehreren Kapiteln sollten (SHOULD) an den Kapitelgrenzen Aktionen für das vorherige und nächste Kapitel mit lokalisierten Zieltiteln anbieten.

**SPM-NAV-015**

Die sequenzielle Navigation muss (MUST) jedes übergeordnete Kapitel vor seinen Unterkapiteln besuchen und jeden Teilbaum vor dem nächsten gleichrangigen Kapitel abschließen. Auch eingeklappte Zweige folgen der aufgelösten Navigationsreihenfolge. Am Anfang entfällt die Zurück-Aktion zum vorherigen Kapitel, am Ende die Weiter-Aktion zum nächsten Kapitel.

**SPM-NAV-016**

Breadcrumbs dürfen (MAY) den Pfad vom Titel der Anleitung bis zum aktuellen Kapitel anzeigen.

### 11.6 Deep Links und Browserverlauf

**SPM-NAV-017**

Eigenständige Seiten sollten (SHOULD) direkte Kapitelverweise unterstützen und das adressierte Ziel beim Neuladen wiederherstellen. Bevorzuge die sprachunabhängige Kapitel-ID, sofern vorhanden. Andernfalls verwende Dokument und Sprungmarke. Die URL-Syntax bestimmt die Implementierung.

**SPM-NAV-018**

Deep Links müssen (MUST) Authentifizierung und Berechtigungen beachten. Zugangsdaten und Sitzungstokens sind aus der URL auszuschließen.

**SPM-NAV-019**

Routenbasierte Ansichten sollten (SHOULD) das Öffnen der Anleitung und die ausdrückliche Kapitelauswahl im Verlauf erfassen, damit Zurück und Vorwärts die jeweiligen Positionen wiederherstellen. Die Rückkehr gemäß Abschnitt 10.4 bleibt unabhängig von der Anzahl besuchter Kapitel.

**SPM-NAV-020**

Allein durch Scrollen dürfen (MUST NOT) keine Einträge im Browserverlauf entstehen.

### 11.7 Optionale Volltextsuche

**SPM-NAV-021**

Eine Anleitung darf (MAY) eine Volltextsuche anbieten. Die weiteren Anforderungen dieses Unterabschnitts gelten nur bei vorhandener Suchfunktion.

**SPM-NAV-022**

Die Suche muss (MUST) Groß- und Kleinschreibung ignorieren, auf die aktuelle Erweiterung beschränkt bleiben und Dokumenttitel, Kapiteltitel, Überschriften und Fließtext erfassen. Die gewählte Sprache hat Vorrang. Ersatzkapitel gemäß Abschnitt 9 sind einzubeziehen.

**SPM-NAV-023**

Die Suche sollte (SHOULD) Beschreibungen und Schlüsselwörter aus dem Manifest, Tabelleninhalte und Bildalternativtexte berücksichtigen.

**SPM-NAV-024**

Die Suche darf (MAY) zusätzlich Codeblöcke und Dateinamen erfassen.

**SPM-NAV-025**

Jeder Treffer muss (MUST) den Dokument- oder Kapiteltitel anzeigen und direkt zur Fundstelle führen. Die Oberfläche muss eine erfolglose Suche ausdrücklich kenntlich machen.

**SPM-NAV-026**

Suchergebnisse sollten (SHOULD) den gefundenen Text hervorheben.

**SPM-NAV-027**

Die Suche darf (MUST NOT) Suchbegriffe nicht automatisch an externe Dienste übertragen.


## 12. Assets

### 12.1 Ablage und Referenzierung

**SPM-AST-001**

Autoren müssen (MUST) Quell-Assets unter `docs/assets/` oder bei
sprachspezifischen Assets unter `docs/{locale}/assets/` ablegen.
Beide Verzeichnisse erlauben Unterverzeichnisse. Für generierte
Kopien gilt Abschnitt 6.7.

**SPM-AST-002**

Dokumente müssen (MUST) lokale Medien über relative Pfade gemäß
Abschnitt 6.5 referenzieren. Der Pfad legt das Asset eindeutig fest.
Ein Sprachfallback für Dokumente löst keine zusätzliche Suche nach
übersetzten Assets aus.

**SPM-AST-003**

Renderer dürfen (MUST NOT) externe Ressourcen weder einbetten noch
automatisch laden. Für externe Links gilt weiterhin Abschnitt 8.5.

### 12.2 Bilder

**SPM-AST-004**

Autoren müssen (MUST) für eingebettete Bilder die reguläre
Markdown-Bildsyntax verwenden.

**SPM-AST-005**

Informative Bilder müssen (MUST) einen Alternativtext enthalten,
der ihren Zweck oder die zum Verständnis der Anleitung erforderlichen
Informationen vermittelt.

**SPM-AST-006**

Autoren dürfen (MAY) ergänzend zum Alternativtext einen Bildtitel angeben.

**SPM-AST-007**

Renderer müssen (MUST) Bilder in den Formaten WebP, PNG und JPEG unterstützen.

**SPM-AST-008**

Renderer sollten (SHOULD) Bilder in den Formaten SVG und AVIF unterstützen.

### 12.3 Videos und Darstellung

**SPM-AST-009**

Autoren dürfen (MAY) lokale Videos über reguläre Markdown-Links
verknüpfen. Ein eingebetteter Videoplayer ist optional.

**SPM-AST-010**

Die Videowiedergabe darf (MUST NOT) nicht automatisch starten.

**SPM-AST-011**

Bilder und eingebettete Videos müssen (MUST) sich an die verfügbare
Inhaltsbreite anpassen, ohne diese zu überschreiten oder ihr
ursprüngliches Seitenverhältnis zu verändern.

### 12.4 Build-Prozess

**SPM-AST-012**

Build-Werkzeuge dürfen (MUST NOT) die ursprünglichen Asset-Dateien
nicht verändern. Transformationen erfolgen in separaten Ausgabedateien.

### 12.5 Beispiele

Die folgenden Pfade beziehen sich auf `docs/de-DE/manual.md`.

```markdown
![Standortkonfiguration](assets/configuration.webp "Radius konfigurieren")

![Funktionsweise der Standortermittlung](../assets/illustration.svg)

[Demonstration ansehen](../assets/demonstration.mp4)
```


## 13. Barrierefreiheit

### 13.1 Geltungsbereich

Dieser Abschnitt verweist auf ausgewählte Kriterien der [WCAG 2.2](https://www.w3.org/TR/WCAG22/) bis zur Stufe AA. Die vollständige WCAG-Konformität ist gesondert zu beurteilen. Die Konformität mit dieser Spezifikation setzt sie weder voraus noch weist sie diese nach.

Für die folgenden Anforderungen gelten die jeweils festgelegten Verbindlichkeitsstufen.

- Dokumentstruktur und wesentliche Anweisungen – `SPM-FMT-006`, `SPM-FMT-023`
- Sprache und Leserichtung – `SPM-LOC-021`, `SPM-LOC-023`
- Zugängliche Namen und Wiederherstellung des Fokus – `SPM-ADM-009`, `SPM-ADM-017`
- Navigation und reduzierte Bewegung – `SPM-NAV-008`, `SPM-NAV-013`
- Bildalternativen, Wiedergabe und Skalierung – `SPM-AST-005`, `SPM-AST-010`, `SPM-AST-011`

### 13.2 Semantik und Tastaturbedienung

**SPM-ACC-001**

Renderer müssen (MUST) Dokumentstruktur, Beziehungen sowie Namen, Rollen, Werte und Zustände der Bedienelemente für assistive Technologien zugänglich machen.

**SPM-ACC-002**

Implementierungen dürfen (MAY) diese Semantik mit nativen HTML-Elementen wie `nav`, `button` und `table` vermitteln.

**SPM-ACC-003**

Implementierungen dürfen (MAY) eine vollständige Tastaturbedienung anbieten. Dazu gehören das Öffnen und Schließen der Anleitung, die Kapitelnavigation, die Sprachwahl und die Suche.

**SPM-ACC-004**

Wo Tastaturfokus verfügbar ist, müssen (MUST) Bedienelemente eine logische Fokusreihenfolge und eine sichtbare Fokusmarkierung aufweisen. Benutzer müssen jede Komponente per Tastatur wieder verlassen können. Inhalte der Anleitung dürfen das fokussierte Bedienelement nie vollständig verdecken.

### 13.3 Kontraste und Farbe

**SPM-ACC-005**

Die Darstellung muss (MUST) die anwendbaren WCAG-2.2-Kriterien [1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) und [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast) unter Berücksichtigung ihrer Ausnahmen erfüllen.

**SPM-ACC-006**

Die Anleitung darf (MUST NOT) Informationen wie Warnungen oder das aktuelle Kapitel nicht allein durch Farbe vermitteln.

### 13.4 Skalierung und Reflow

**SPM-ACC-007**

Die Anleitung muss (MUST) bei einer Textvergrößerung auf 200 % gemäß [WCAG 2.2, 1.4.4](https://www.w3.org/TR/WCAG22/#resize-text) Inhalte und Funktionen erhalten.

**SPM-ACC-008**

Bei einer Breite von 320 CSS-Pixeln müssen (MUST) Text und Bedienelemente vertikal scrollender Anleitungen ohne horizontales Scrollen der gesamten Seite nutzbar bleiben. Beschränke notwendiges zweidimensionales Scrollen gemäß [WCAG 2.2, 1.4.10](https://www.w3.org/TR/WCAG22/#reflow) auf die betroffenen Inhalte.

### 13.5 Linkzweck

**SPM-ACC-009**

Autoren müssen (MUST) den Zweck jedes Links durch den Linktext allein oder zusammen mit seinem programmatisch ermittelbaren Kontext verständlich machen.

### 13.6 Video

**SPM-ACC-010**

Autoren dürfen (MAY) Untertitel für gesprochene Inhalte und Textbeschreibungen visueller Informationen anbieten. Eingebettete Player können eine Tastatursteuerung bereitstellen. Die allgemeine Anforderung an wesentliche Anweisungen aus `SPM-FMT-023` gilt weiterhin.


## 14. Sicherheit und Datenschutz

### 14.1 Verarbeitung und Darstellung

**SPM-SEC-001**

Implementierungen müssen (MUST) Inhalte und Metadaten als nicht
vertrauenswürdige Eingaben behandeln, Werte passend zum Ausgabekontext
kodieren und potenziell unsicheres HTML vor der Darstellung bereinigen.
Siehe `SPM-FMT-010` und `SPM-MAN-063`.

**SPM-SEC-002**

Implementierungen müssen (MUST) lokale Pfade vor dem Zugriff normalisieren,
symbolische Verknüpfungen auflösen und die Verzeichnisgrenzen gemäß
`SPM-DIR-019` prüfen.

**SPM-SEC-003**

Renderer müssen (MUST) SVG auf statische Bilder beschränken. Skripte,
Eventhandler, externe Verweise, eingebettetes HTML und foreignObject-Elemente
sind vor der Verwendung zu entfernen oder zurückzuweisen. Bei unklarer
Sicherheit entfällt die Darstellung des Bildes.

**SPM-SEC-004**

Implementierungen müssen (MUST) unsichere Ressourcen und Links sperren,
ohne interne Pfade, Stacktraces oder Zugangsdaten offenzulegen.
Unbedenkliche Inhalte bleiben nach Möglichkeit zugänglich.

**SPM-SEC-005**

Builds sollten (SHOULD) nur die für die Darstellung benötigten Ressourcen
öffentlich bereitstellen. Die Auslieferung der Quelldateien gemäß
Abschnitt 6 erfordert keinen öffentlichen HTTP-Zugriff.

### 14.2 Datenschutz

**SPM-SEC-006**

Das Öffnen und Verwenden der Anleitung darf (MUST NOT) keine automatische
Verbindung zu externen Diensten auslösen. Benutzer können externe Links
gemäß Abschnitt 8.5 weiterhin selbst aufrufen.
Siehe `SPM-AST-003` und `SPM-NAV-027`.

**SPM-SEC-007**

Die Anleitung darf (MUST NOT) weder das Leseverhalten verfolgen noch
Nutzungstelemetrie erfassen. Sprachpräferenzen gemäß Abschnitt 9.5
bleiben zulässig.

**SPM-SEC-008**

Autoren dürfen (MUST NOT) in Texten, Beispielen und Medien keine echten
Kundendaten, Zugangsdaten oder vertraulichen Produktivdaten verwenden.
Verwende synthetische Daten oder Platzhalter. Siehe `SPM-ADM-018`.


## 15. Performance

**SPM-PRF-001**

Reguläre Storefront-Aufrufe dürfen (MUST NOT) weder eine Verarbeitung
der Anleitung auslösen noch ausschließlich für die Anleitung bestimmte
Assets laden.

**SPM-PRF-002**

Die Administration sollte (SHOULD) die Anleitung und
die nur dafür benötigten Abhängigkeiten erst bei Bedarf
laden.

**SPM-PRF-003**

Renderer sollten (SHOULD) Bilder und andere Medien außerhalb des sichtbaren
Bereichs erst laden, wenn sie sich diesem Bereich nähern oder Benutzer
sie anfordern.

**SPM-PRF-004**

Implementierungen sollten (SHOULD) Verarbeitungsergebnisse wiederverwenden,
solange die Quellinhalte und alle weiteren für das Ergebnis relevanten
Eingaben unverändert bleiben.


## 16. Versionierung

### 16.1 Veröffentlichungen

**SPM-VER-001**

Veröffentlichungen der Spezifikation müssen (MUST) [Semantic Versioning 2.0.0](https://semver.org/)
folgen. Für die Kompatibilität sind das Manifestformat und die normativen
Anforderungen maßgeblich. Vor 1.0.0 steigt bei kompatiblen Korrekturen die
Patch-Version und bei neuen Funktionen oder strukturellen Änderungen die
Minor-Version. Dies schließt inkompatible Änderungen ein.

**SPM-VER-002**

Die Spezifikation und ihre Implementierungen müssen (MUST) unabhängig
voneinander versioniert werden. Die Erweiterungsversion bestimmt die
Spezifikationsversion nicht.

**SPM-VER-003**

Nach der Veröffentlichung einer Version müssen (MUST) ihre normativen
Anforderungen und ihr JSON-Schema unter den versionierten Pfaden unverändert
verfügbar bleiben. Das gilt auch für veröffentlichte Entwürfe. Unveröffentlichte
Arbeitsfassungen können weiterhin geändert werden.

Der Git-Tag `v0.1.0` entspricht beispielsweise der Angabe `0.1.0` im Manifest
und den Verzeichnisnamen `spec/0.1.0/` und `schema/0.1.0/`.

### 16.2 Kompatibilität

**SPM-VER-004**

Validatoren müssen (MUST) exakt die unter `specificationVersion` angegebene
Version der Spezifikation und des Schemas verwenden. Fehlt die Unterstützung
für diese Version, ist dies zu melden, ohne eine andere Version einzusetzen.
Siehe Abschnitte 5 und 7.4.

**SPM-VER-005**

Implementierungen sollten (SHOULD) frühere kompatible Versionen weiterhin
unterstützen. Die Unterstützung zukünftiger Versionen ist optional.

**SPM-VER-006**

Werkzeuge dürfen (MUST NOT) die angegebene Spezifikationsversion nicht
automatisch ändern. Eine Migration erfordert eine ausdrückliche Entscheidung
der für die Pflege verantwortlichen Person.

**SPM-VER-007**

Die ausgelieferte Anleitung muss (MUST) die Funktionen und das Verhalten
der zugehörigen Erweiterungsversion beschreiben. Eine eigene Versionsnummer
für die Anleitung ist nicht erforderlich.


## 17. Validierung

### 17.1 Anforderungen

**SPM-VAL-001**

Die Validierung muss (MUST) das Manifest gemäß Abschnitt 16.2 gegen das
JSON-Schema der exakt angegebenen Spezifikationsversion prüfen.

**SPM-VAL-002**

Eine Konformitätsprüfung muss (MUST) alle anwendbaren verbindlichen
Anforderungen einschließlich der inhaltlichen Regeln und des funktionalen
Verhaltens abdecken. Wo automatisierte Prüfungen kein abschließendes
Ergebnis liefern, ist eine manuelle Prüfung erforderlich.

**SPM-VAL-003**

Jede Feststellung sollte (SHOULD) die Kennung der betreffenden Anforderung
enthalten.

**SPM-VAL-004**

Prüfberichte müssen (MUST) zwischen verbindlichen Verstößen, unerfüllten
Empfehlungen, offenen Prüfungen und nachgewiesener Nichtanwendbarkeit
unterscheiden. Eine übersprungene Prüfung oder ein Werkzeugfehler allein
belegt weder einen Verstoß noch die Nichtanwendbarkeit.

**SPM-VAL-005**

Eine Prüfung darf (MUST NOT) die Konformität nicht bestätigen, solange eine
verbindliche Anforderung verletzt oder ungeklärt ist. Das gilt auch bei
ungeklärter Anwendbarkeit.

### 17.2 Empfohlene Statusbezeichnungen

Die folgenden Bezeichnungen sind informativ. Eine manuelle Prüfung ist
ein Prüfverfahren. Sie kann zu denselben Ergebnissen führen wie eine
automatisierte Prüfung.

| Ergebnis | Bedeutung |
| --- | --- |
| `PASS` | Die Anforderung ist erfüllt. |
| `FAIL` | Eine verbindliche Anforderung ist verletzt. |
| `WARN` | Eine Empfehlung ist nicht erfüllt. |
| `N/A` | Die Anforderung ist nachweislich nicht anwendbar. |
| `PENDING` | Das Ergebnis oder die Anwendbarkeit ist ungeklärt. |

### 17.3 Gesamtergebnis

Es gilt die erste zutreffende Zeile.

| Ergebnis | Bedingung |
| --- | --- |
| `NON_COMPLIANT` | Mindestens ein Verstoß gegen eine verbindliche Anforderung steht fest, auch wenn weitere Prüfungen offen sind. |
| `INCOMPLETE` | Es steht kein solcher Verstoß fest, aber mindestens eine verbindliche Prüfung ist offen. |
| `COMPLIANT` | Jede verbindliche Anforderung ist erfüllt oder nachweislich nicht anwendbar. |

Warnungen und offene Prüfungen von Empfehlungen verhindern keine
Konformitätsbestätigung.


## 18. Erweiterbarkeit

**SPM-EXT-001**

Implementierungen dürfen (MAY) zusätzliche Funktionen wie interaktive
Anleitungen, kontextbezogene Hilfe oder Exportmöglichkeiten anbieten.

**SPM-EXT-002**

Zusätzliche Funktionen dürfen (MUST NOT) weder die Bedeutung des
standardisierten Verhaltens oder der Anforderungen verändern noch
Standardfunktionen einschränken oder Schutzmaßnahmen abschwächen.

**SPM-EXT-003**

Die vollständige standardisierte Anleitung muss (MUST) ohne proprietäre
Erweiterungen zugänglich und nutzbar bleiben.

**SPM-EXT-004**

Herstellerspezifische Eigenschaften des Manifests müssen (MUST) den
Vorgaben aus Abschnitt 7.10 entsprechen.

**SPM-EXT-005**

Zusätzliche Funktionen dürfen (MUST NOT) die Verarbeitung standardisierter
Inhalte nicht von einer bestimmten Referenzimplementierung abhängig machen.
