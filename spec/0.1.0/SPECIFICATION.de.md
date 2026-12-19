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

Sprachübergreifend verwendete Assets sollten (SHOULD) innerhalb
des folgenden Verzeichnisses liegen:

`docs/assets/`

**SPM-DIR-015**

Sprachspezifische Assets sollten (SHOULD) innerhalb des folgenden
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
innerhalb der ausgelieferten Erweiterung ersetzen.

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
| `docs/images/example.webp` | Gemeinsam genutztes Bild |

Die alternative Struktur unterliegt weiterhin sämtlichen
anwendbaren verbindlichen Anforderungen dieser Spezifikation.
