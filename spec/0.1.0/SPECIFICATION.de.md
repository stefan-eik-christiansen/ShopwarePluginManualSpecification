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
