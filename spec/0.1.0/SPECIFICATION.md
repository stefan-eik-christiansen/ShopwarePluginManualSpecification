# Documentation Standard for Shopware Extensions

**English** · [Deutsch](SPECIFICATION.de.md)

## Specification 0.1.0

| Property | Value |
| --- | --- |
| Version | 0.1.0 |
| Status | Independent Draft |
| Initial target platform | Shopware 6.6 |
| Publication date | 2026-12-20 |
| License | MIT |

This document defines an independent, open specification for delivering
user documentation alongside extensions for Shopware.

This specification is voluntary and does not constitute an official
requirement, recommendation or certification by shopware AG.


## 1. Purpose

The purpose of this specification is to establish a common convention
for packaging, distributing, discovering and presenting user documentation
within the Administration.

The specification aims to ensure that documentation is:

- Available alongside the installed extension.
- Consistent with the installed extension version.
- Accessible within the Administration.
- Independent of external runtime services.
- Maintainable alongside the extension source code.
- Suitable for automated discovery and validation.
- Interoperable across independent implementations.

The specification establishes a common foundation while preserving
implementation freedom.


## 2. Scope

### 2.1 Applicability

This specification applies to extensions that provide user documentation
within the Shopware Administration.

The initial scope covers plugins for Shopware 6.6.

Future revisions may extend the scope to additional platform versions,
extension types and distribution models.


### 2.2 Intended audience

This specification is intended for:

- Extension developers and vendors.
- Agencies and system integrators.
- Documentation authors.
- Developers of administration interfaces.
- Developers of documentation and validation tools.
- Maintainers of extension ecosystems.


### 2.3 Documentation scope

The primary subject of this specification is end-user documentation.

This may include:

- Installation and initial setup.
- Configuration and administration.
- Feature descriptions.
- Usage instructions.
- Practical examples.
- Troubleshooting.
- Frequently asked questions.
- Relevant limitations and prerequisites.


### 2.4 Exclusions

The following subjects are outside the scope of this specification:

- Source code documentation.
- Internal development documentation.
- API reference standards.
- Extension licensing and commercial distribution.
- Marketplace submission requirements.
- Vendor support agreements.
- Official platform certification.

Implementations may provide additional documentation beyond the
scope defined above.


### 2.5 Implementation independence

This specification does not prescribe a particular:

- Programming language.
- JavaScript framework.
- Markdown rendering engine.
- Build system.
- Package manager.
- Development environment.
- Hosting provider.

Implementations may use any technology that satisfies the applicable
requirements of this specification.


## 3. Terminology

The following terms have the meanings defined in this section when
used throughout this specification.

| Term | Definition |
| --- | --- |
| Administration | The administrative interface of the target platform. |
| Extension | A software component that extends the functionality of the target platform. |
| Plugin | An extension implemented using the plugin architecture of the target platform. |
| Manual | The complete collection of user documentation associated with an extension. |
| Document | An individual unit of documentation, typically represented by a Markdown file. |
| Manifest | A machine-readable file describing a manual and its available resources. |
| Entry point | The initial document or interface through which a manual is accessed. |
| Locale | A language and regional identifier associated with a translation. |
| Default locale | The locale designated as the primary fallback for a manual. |
| Asset | A resource associated with documentation, such as an image or illustration. |
| Renderer | A component responsible for transforming documentation into a readable presentation. |
| Implementation | A technical realization of the requirements defined by this specification. |
| Reference implementation | An independent example demonstrating the application of this specification. |
| Consumer | An application or component that discovers, reads or processes a manual. |
| Validator | A tool that evaluates compliance with applicable requirements. |
| Conformance | Fulfilment of all applicable mandatory requirements of a specific specification version. |


## 4. Requirements language

### 4.1 Normative keywords

The key words MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT, SHOULD,
SHOULD NOT, RECOMMENDED, NOT RECOMMENDED, MAY and OPTIONAL in this
document are to be interpreted as described in BCP 14
[RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)
when, and only when, they appear in all capitals.

The following keywords are preferred throughout this specification.

| Keyword | Meaning |
| --- | --- |
| MUST | An absolute requirement. |
| MUST NOT | An absolute prohibition. |
| SHOULD | A recommendation from which justified deviations are possible. |
| SHOULD NOT | A practice discouraged unless justified by specific circumstances. |
| MAY | A genuinely optional capability. |


### 4.2 Requirement identifiers

Normative requirements are assigned unique identifiers using the
following format:

`SPM-XXX-NNN`

| Component | Description |
| --- | --- |
| SPM | Technical specification identifier. |
| XXX | Three-letter requirement category. |
| NNN | Three-digit sequential number within the category. |

Example: `SPM-LOC-001`

Requirement identifiers are intended to support:

- Unambiguous references.
- Automated validation.
- Conformance testing.
- Issue tracking.
- Implementation documentation.
- Change tracking across specification versions.

Equivalent requirements retain the same identifier across translations.

An identifier assigned to a requirement is retained across specification
versions for as long as the normative meaning remains unchanged.

Retired identifiers are never reassigned to unrelated requirements.


#### 4.2.1 Requirement categories

The following category identifiers are reserved for use within this specification.

| Identifier | Category | Section |
| --- | --- | --- |
| `SPM-CON` | Conformance | 5 |
| `SPM-DIR` | Directory structure | 6 |
| `SPM-MAN` | Manifest | 7 |
| `SPM-FMT` | Documentation format | 8 |
| `SPM-LOC` | Localization | 9 |
| `SPM-ADM` | Administration integration | 10 |
| `SPM-NAV` | Navigation and discoverability | 11 |
| `SPM-AST` | Assets | 12 |
| `SPM-ACC` | Accessibility | 13 |
| `SPM-SEC` | Security and privacy | 14 |
| `SPM-PRF` | Performance | 15 |
| `SPM-VER` | Versioning | 16 |
| `SPM-VAL` | Validation | 17 |
| `SPM-EXT` | Extensibility | 18 |


#### 4.2.2 Identifier management

- Category identifiers consist of exactly three uppercase ASCII letters.
- Requirement numbers range from 001 to 999 within each category.
- Numbering begins at 001 independently for each category.
- Requirement identifiers are unique within the specification.
- Identifiers remain consistent across all language versions.
- Existing category identifiers retain their original meaning.
- Retired requirement identifiers remain reserved.
- New categories may be introduced in subsequent specification versions.
- Changes to category definitions are documented in the changelog.
- Extension-specific requirements use a separate namespace.

The following regular expression describes the syntactic format
of a requirement identifier:

`^SPM-[A-Z]{3}-(?!000)[0-9]{3}$`

A syntactically valid identifier is only recognized as an official
requirement identifier when its category and number are defined
within this specification.

### 4.3 Normative and informative content

Explicit requirements containing normative keywords define the
conditions for conformance.

Examples, explanatory notes, implementation suggestions and
illustrations are informative unless explicitly designated as normative.

The reference implementation is informative.


## 5. Conformance

### 5.1 General requirements

**SPM-CON-001**

An implementation claiming conformance MUST satisfy all applicable
MUST and MUST NOT requirements of the declared specification version.

**SPM-CON-002**

An implementation claiming conformance MUST identify the exact
specification version against which conformance is claimed.

**SPM-CON-003**

An implementation MUST NOT claim conformance solely on the basis
of using the reference implementation.

**SPM-CON-004**

An implementation SHOULD document deviations from applicable
SHOULD and SHOULD NOT requirements, including their rationale.


### 5.2 Conformance model

Conformance is evaluated against a specific version of this
specification.

This specification defines a single level of conformance.

Optional capabilities do not affect conformance unless their
implementation introduces additional applicable requirements.

Conformance with one specification version does not automatically
establish conformance with another version.


### 5.3 Conformance claims

A conformance claim may be made by the author or distributor of
an implementation.

Example:

> Conforms to the Documentation Standard for Shopware Extensions,
> specification version 0.1.0 (Independent Draft).

**SPM-CON-005**

A conformance claim MUST NOT imply official approval, endorsement
or certification by shopware AG or the maintainers of this
specification unless such approval has explicitly been granted.

**SPM-CON-006**

A conformance claim referring to a draft specification MUST clearly
identify its draft status.


### 5.4 Validation

Conformance may be evaluated through a combination of:

- Automated validation.
- Schema validation.
- Functional testing.
- Manual review.

Successful automated validation alone does not establish full
conformance where requirements require manual evaluation.


### 5.5 Reference implementation

The reference implementation demonstrates one possible approach
to implementing this specification.

Its use is entirely optional.

In the event of a discrepancy between the reference implementation
and this specification, the normative requirements of this
specification take precedence.


## 6. Directory structure

### 6.1 Documentation root

The documentation root provides a predictable location for the
discovery of manuals and their associated resources.

For the purposes of this specification, the extension root is the
directory containing the extension's primary `composer.json` file.

**SPM-DIR-001**

The documentation root MUST be located at `docs/` relative to the
extension root.

**SPM-DIR-002**

The documentation root MUST contain a manifest named `manual.json`.

The resulting path relative to the extension root is:

`docs/manual.json`

**SPM-DIR-003**

The manifest MUST be discoverable without executing extension code,
building administration assets or accessing external services.

**SPM-DIR-004**

The documentation root MAY contain additional files and directories
unrelated to this specification.

The presence of unrelated documentation does not affect conformance.


### 6.2 Manual documents

**SPM-DIR-005**

All source documents belonging to the manual MUST be located within
the documentation root.

**SPM-DIR-006**

Each supported locale MUST have an entry document identified by
the manifest.

**SPM-DIR-007**

Documents SHOULD be organized into individual directories according
to their locale.

The recommended directory structure is:

`docs/{locale}/`

Examples:

- `docs/en-GB/`
- `docs/de-DE/`
- `docs/fr-FR/`
- `docs/nl-NL/`

**SPM-DIR-008**

The entry document of each locale SHOULD be named `manual.md`.

The recommended entry document path is:

`docs/{locale}/manual.md`

**SPM-DIR-009**

An implementation MAY use alternative document names and directory
structures within the documentation root, provided that all entry
documents remain identifiable through the manifest.


### 6.3 Chapters and additional documents

**SPM-DIR-010**

A manual MAY consist of multiple documents.

**SPM-DIR-011**

Additional documents SHOULD be organized within a `chapters/`
directory belonging to their respective locale.

The recommended path is:

`docs/{locale}/chapters/`

Examples:

- `docs/en-GB/chapters/installation.md`
- `docs/en-GB/chapters/configuration.md`
- `docs/en-GB/chapters/troubleshooting.md`

**SPM-DIR-012**

Equivalent documents SHOULD use consistent relative paths and
filenames across supported locales wherever practical.


### 6.4 Assets

**SPM-DIR-013**

All local source assets belonging to the manual MUST be located
within the documentation root.

**SPM-DIR-014**

Assets shared across multiple locales MUST be located within:

`docs/assets/`

**SPM-DIR-015**

Locale-specific assets MAY also be located within:

`docs/{locale}/assets/`

Implementations may further organize their assets into
subdirectories.

Examples:

- `docs/assets/images/`
- `docs/assets/illustrations/`
- `docs/de-DE/assets/screenshots/`
- `docs/en-GB/assets/screenshots/`


### 6.5 Path resolution

**SPM-DIR-016**

Local file paths declared in the manifest MUST be relative to the
documentation root.

For example, the manifest entry:

`de-DE/manual.md`

resolves to:

`docs/de-DE/manual.md`

**SPM-DIR-017**

Relative document links and asset references within Markdown
documents MUST be resolved relative to the directory containing
the referencing document.

**SPM-DIR-018**

Local file paths MUST use forward slashes (`/`) as directory
separators.

**SPM-DIR-019**

Local file references MUST NOT resolve to resources outside the
documentation root.

This restriction applies after path normalization and resolution
of symbolic links.

**SPM-DIR-020**

Local file references MUST match the capitalization of their
corresponding files and directories exactly.

**SPM-DIR-021**

Files and directories belonging to the manual MUST NOT rely on
case differences alone to distinguish them from one another.

**SPM-DIR-022**

All local file references declared in the manifest MUST resolve
to existing, readable files within the distributed extension.


### 6.6 Naming conventions

**SPM-DIR-023**

Custom document and asset filenames SHOULD use lowercase ASCII
letters, digits and hyphens.

Filename extensions are separated by a period.

Examples:

- `manual.md`
- `getting-started.md`
- `advanced-configuration.md`
- `product-detail-page.webp`

**SPM-DIR-024**

Custom directory names SHOULD follow the same naming conventions.

Locale identifiers are exempt from these naming conventions and
follow the requirements defined in Section 9.

**SPM-DIR-025**

Filenames and directory names SHOULD avoid spaces, platform-specific
reserved names and characters that require special handling across
operating systems.


### 6.7 Generated resources

Implementations may transform source documents into formats suitable
for their respective runtime environments.

**SPM-DIR-026**

Generated resources MAY be stored outside the documentation root.

Examples include:

- Pre-rendered HTML.
- Generated JavaScript modules.
- Compiled administration assets.
- Search indexes.
- Optimized copies of images.

**SPM-DIR-027**

Generated resources MUST NOT replace the source documents and
manifest required by this specification in the distributed extension.

**SPM-DIR-028**

Consumers MUST be able to discover and process the source manual
independently of implementation-specific generated resources.


### 6.8 Distribution

**SPM-DIR-029**

The distributed extension MUST include the manifest, all declared
entry documents and all local resources required to read the manual.

**SPM-DIR-030**

Distribution and packaging processes MUST preserve the relative
directory structure required for resolving local references.

Extension authors should pay particular attention to exclusion
rules applied by version control, package managers, build systems
and release automation.


### 6.9 Examples

The following examples are informative.


#### 6.9.1 Minimal structure

A manual consisting of a single document in one language requires
the following files.

| Path | Purpose |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/de-DE/manual.md` | German entry document |


#### 6.9.2 Multilingual structure

A multilingual manual with chapters and shared assets may use
the following structure.

| Path | Purpose |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/assets/images/example.webp` | Shared image |
| `docs/de-DE/manual.md` | German entry document |
| `docs/de-DE/chapters/configuration.md` | German configuration guide |
| `docs/de-DE/assets/screenshots/settings.webp` | German screenshot |
| `docs/en-GB/manual.md` | English entry document |
| `docs/en-GB/chapters/configuration.md` | English configuration guide |
| `docs/en-GB/assets/screenshots/settings.webp` | English screenshot |


#### 6.9.3 Alternative structure

Existing documentation may retain alternative filenames and
directories when correctly described by the manifest.

| Path | Purpose |
| --- | --- |
| `docs/manual.json` | Manifest |
| `docs/german/index.md` | German entry document |
| `docs/english/index.md` | English entry document |
| `docs/assets/images/example.webp` | Shared image |

The alternative layout remains subject to all applicable mandatory
requirements of this specification.


## 7. Manifest

### 7.1 Purpose

The manifest is the machine-readable entry point of a manual.

It describes the available language versions, entry documents,
optional chapter structures, administration integration and
supplementary resources.

The manifest enables independent consumers to discover and process
documentation without requiring knowledge of the underlying
implementation.


### 7.2 General requirements

**SPM-MAN-001**

The manifest MUST be a valid JSON document conforming to
[RFC 8259](https://www.rfc-editor.org/rfc/rfc8259).

**SPM-MAN-002**

The manifest MUST be encoded in UTF-8 without a byte order mark.

**SPM-MAN-003**

The root value of the manifest MUST be a JSON object.

**SPM-MAN-004**

Property names within each JSON object MUST be unique.

**SPM-MAN-005**

Property names defined by this specification MUST be treated
as case-sensitive.

**SPM-MAN-006**

The manifest MUST conform to the JSON Schema associated with
the declared specification version.

**SPM-MAN-007**

The manifest MUST NOT contain executable code or require code
execution to resolve its property values.


### 7.3 Root properties

The following properties are defined at the root level.

| Property | Type | Requirement |
| --- | --- | --- |
| `$schema` | string | Recommended |
| `specificationVersion` | string | Required |
| `defaultLocale` | string | Required |
| `fallbackLocales` | array of strings | Optional |
| `manuals` | object | Required |
| `administration` | object | Optional |
| `links` | object | Optional |
| `x-*` | any JSON value | Optional |

**SPM-MAN-008**

The manifest MUST contain the properties `specificationVersion`,
`defaultLocale` and `manuals`.

**SPM-MAN-009**

The manifest SHOULD contain a `$schema` property referencing
the JSON Schema associated with the declared specification version.

**SPM-MAN-010**

If present, `$schema` MUST contain an absolute URI identifying
the applicable JSON Schema.

**SPM-MAN-011**

Reading and processing a manual MUST NOT require network access
to the resource identified by `$schema`.


### 7.4 Specification version

The `specificationVersion` property identifies the version of
this specification implemented by the manual.

**SPM-MAN-012**

The `specificationVersion` property MUST contain the exact
specification version as a string.

For this specification version, the value is:

```json
"0.1.0"
```

**SPM-MAN-013**

The `specificationVersion` property MUST NOT contain version
ranges, comparison operators, wildcards or a leading `v`.

Examples of invalid values include:

- `v0.1.0`
- `^0.1.0`
- `~0.1.0`
- `0.1.*`
- `>=0.1.0`


### 7.5 Default locale

The `defaultLocale` property identifies the primary fallback
language of the manual.

**SPM-MAN-014**

The `defaultLocale` property MUST contain a valid locale identifier
as defined in Section 9.

**SPM-MAN-015**

The value of `defaultLocale` MUST exactly match an existing
property name within the `manuals` object.


### 7.6 Manuals

The `manuals` object describes the available language versions
of a manual.

Each property name represents a locale identifier. Its value
describes the corresponding localized manual.

**SPM-MAN-016**

The `manuals` object MUST contain at least one localized manual.

**SPM-MAN-017**

Every property name within `manuals` MUST be a valid locale
identifier as defined in Section 9.

**SPM-MAN-018**

Each localized manual MUST be represented by a JSON object.

The following properties are defined for localized manuals.

| Property | Type | Requirement |
| --- | --- | --- |
| `entry` | string | Required |
| `title` | string | Recommended |
| `description` | string | Optional |
| `keywords` | array of strings | Optional |
| `chapters` | array of chapter objects | Optional |
| `x-*` | any JSON value | Optional |

**SPM-MAN-019**

Each localized manual MUST contain an `entry` property identifying
its Markdown entry document.

**SPM-MAN-020**

The `entry` property MUST contain a relative file path conforming
to Section 6.

**SPM-MAN-021**

Each localized manual SHOULD provide a human-readable `title`
in the corresponding language.

**SPM-MAN-022**

If a title is absent, consumers SHOULD derive a suitable title
from the first level-one heading of the entry document, when available.

**SPM-MAN-023**

A localized manual MAY provide a `description` containing a
short summary of its contents.

**SPM-MAN-024**

A localized manual MAY provide `keywords` to support search,
indexing and discovery.

**SPM-MAN-025**

If present, `keywords` MUST be a non-empty array of unique,
non-empty strings.


### 7.7 Chapters

Chapters provide an optional, machine-readable navigation structure
for a localized manual.

A chapter may reference an individual document or a specific
section within a document.

**SPM-MAN-026**

A localized manual MAY define a `chapters` property.

**SPM-MAN-027**

If present, `chapters` MUST be a non-empty array of chapter objects.

**SPM-MAN-028**

Consumers MUST preserve the order of chapters declared in
the manifest.

The following properties are defined for chapter objects.

| Property | Type | Requirement |
| --- | --- | --- |
| `id` | string | Required |
| `title` | string | Required |
| `entry` | string | Required |
| `anchor` | string | Optional |
| `children` | array of chapter objects | Optional |
| `x-*` | any JSON value | Optional |

**SPM-MAN-029**

Each chapter MUST contain the properties `id`, `title` and `entry`.

**SPM-MAN-030**

The `id` property MUST contain a language-independent identifier
matching the following pattern:

`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`

Examples:

- `installation`
- `getting-started`
- `cms-elements`
- `configuration`
- `api-v2`

**SPM-MAN-031**

Chapter identifiers MUST be unique within the complete chapter
hierarchy of each localized manual.

**SPM-MAN-032**

Equivalent chapters across language versions MUST use the same
chapter identifier.

**SPM-MAN-033**

Chapter identifiers SHOULD remain stable across extension releases
for as long as their subject remains substantially unchanged.

**SPM-MAN-034**

The `title` property MUST contain a non-empty, human-readable
chapter title in the corresponding language.

**SPM-MAN-035**

The `entry` property MUST reference an existing Markdown document
using a relative file path conforming to Section 6.

**SPM-MAN-036**

An `entry` property MUST NOT contain a URL fragment or query string.

**SPM-MAN-037**

A chapter MAY provide an `anchor` property identifying a specific
location within the referenced document.

**SPM-MAN-038**

If present, an `anchor` MUST contain a non-empty fragment identifier
without a leading number sign (`#`).

**SPM-MAN-039**

The specified anchor MUST identify an existing target within
the rendered document.

**SPM-MAN-040**

A chapter MAY contain a `children` property to define nested
chapters.

**SPM-MAN-041**

If present, `children` MUST be a non-empty array of chapter
objects conforming to the same requirements as top-level chapters.

**SPM-MAN-042**

Consumers SHOULD support hierarchical chapter navigation.


### 7.8 Administration integration

The `administration` object provides information about the
integration of a manual into the Administration.

**SPM-MAN-043**

The manifest MAY contain an `administration` object.

**SPM-MAN-044**

If present, the `administration` object MUST contain a `route`
property.

**SPM-MAN-045**

The `route` property MUST contain a non-empty string identifying
a registered Administration route that provides access to the manual.

**SPM-MAN-046**

The `route` property MUST NOT contain an absolute URL, executable
code or a URL path.

Example:

```json
{
    "administration": {
        "route": "sec.ip2location.manual"
    }
}
```

The absence of this property allows alternative integration
strategies, including modal dialogs, sidebars and embedded manuals.


### 7.9 External links

The `links` object provides optional references to supplementary
external resources.

| Property | Purpose |
| --- | --- |
| `documentation` | Additional online documentation |
| `support` | Support resources |
| `repository` | Source code repository |

**SPM-MAN-047**

The manifest MAY contain a `links` object.

**SPM-MAN-048**

If present, the `links` object MUST contain at least one
supported link property.

**SPM-MAN-049**

Each supported link property MUST contain an absolute HTTPS URL.

**SPM-MAN-050**

External resources referenced by `links` MUST NOT be required
for reading the locally distributed manual.

**SPM-MAN-051**

Consumers MUST NOT automatically request external resources
solely because they are declared in the manifest.

External links are intended for explicit user-initiated navigation.


### 7.10 Vendor-specific extensions

Vendor-specific properties provide a mechanism for extending
the manifest without modifying the standard data model.

**SPM-MAN-052**

Vendor-specific properties MAY be declared within the root object,
localized manual objects, chapter objects, the `administration`
object and the `links` object.

**SPM-MAN-053**

Vendor-specific property names MUST begin with `x-` and match
the following pattern:

`^x-[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`

**SPM-MAN-054**

Vendor-specific property names SHOULD include a vendor-specific
identifier to reduce naming conflicts.

**SPM-MAN-055**

Vendor-specific properties MAY contain any valid JSON value,
subject to the general security requirements of this specification.

**SPM-MAN-056**

Consumers MUST ignore vendor-specific properties they do not
recognize when processing standard functionality.

**SPM-MAN-057**

Vendor-specific properties MUST NOT alter the meaning of
standard properties or weaken mandatory requirements.

**SPM-MAN-058**

Reading the standard contents of a manual MUST NOT depend on
support for vendor-specific properties.

**SPM-MAN-059**

Properties not defined by this specification and not conforming
to the vendor-specific naming convention MUST be rejected during
manifest validation.

This restriction does not apply to the internal structure of
vendor-specific property values.

Example:

```json
{
    "x-sec": {
        "documentationId": "ip2location",
        "category": "shopping-experiences"
    }
}
```


### 7.11 General value constraints

**SPM-MAN-060**

String properties defined by this specification MUST NOT be empty
or consist exclusively of whitespace.

**SPM-MAN-061**

Optional standard properties MUST be omitted when no value is
available. A JSON `null` value MUST NOT be used as a substitute.

**SPM-MAN-062**

Human-readable titles, descriptions and keywords MUST be treated
as plain text.

**SPM-MAN-063**

Consumers MUST NOT interpret manifest property values as executable
code, HTML or template expressions.

These constraints apply to all standard properties unless
explicitly specified otherwise.


### 7.12 Minimal example

The following example describes a manual with a single German
language version.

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


### 7.13 Multilingual example

The following example illustrates optional metadata, hierarchical
chapters, anchors, administration integration and external links.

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

The examples in this section are informative.


## 8. Documentation format

### 8.1 Source files

Manuals use [GitHub Flavored Markdown (GFM) 0.29-gfm](https://github.github.com/gfm/). This profile defines the rendering of raw HTML, the support levels for individual features and the navigation behavior of the Administration. These rules take precedence over GFM where they differ.

**SPM-FMT-001**

Every manual document MUST use the lowercase filename extension `.md`, including entry documents and chapters.

**SPM-FMT-002**

Authors MUST encode documents as UTF-8 without a byte order mark.

**SPM-FMT-003**

Authors SHOULD use LF line endings and end each file with a newline.

**SPM-FMT-004**

Renderers MUST accept both LF and CRLF line endings.

**SPM-FMT-005**

Renderers MUST interpret documents according to GFM with the exceptions and additions in this section.

This profile sets no line length limit and defines no YAML front matter. The manifest supplies metadata.

### 8.2 Structure and formatting

**SPM-FMT-006**

Each document SHOULD contain exactly one level-one heading and use subsequent heading levels in logical order without skipping levels when descending.

**SPM-FMT-007**

Renderers MUST support heading levels 1–6, paragraphs, emphasis, strong emphasis, strikethrough, ordered and unordered lists including nesting, block quotes, thematic breaks, escapes, Unicode text, code spans, indented and fenced code blocks, links, images and GFM tables.

**SPM-FMT-008**

Renderers SHOULD show GFM task lists with their checked or unchecked state.

**SPM-FMT-009**

Renderers MAY recognize bare URLs using the GFM extended autolink rules. All generated links follow Section 8.5.

### 8.3 Raw HTML and code

**SPM-FMT-010**

Renderers MUST NOT activate raw HTML from Markdown, execute embedded scripts, evaluate template expressions, apply author-supplied styles or instantiate embedded frames. This includes inline handlers and Twig or Vue expressions.

**SPM-FMT-011**

Renderers MUST display code examples as literal text, including HTML examples and blocks with unknown language identifiers.

**SPM-FMT-012**

Renderers SHOULD provide syntax highlighting for recognized code block languages.

**SPM-FMT-013**

Renderers MAY provide a control for copying the original code.

### 8.4 Automatic heading anchors

**SPM-FMT-014**

Renderers MUST generate a unique logical fragment for each heading in document order, following the [GitHub section link convention](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#section-links). The rules below define the behavior for this version.

1. Extract the heading text, preserving link labels and inline code content. Remove formatting delimiters and trim outer whitespace.
2. Convert to lowercase without transliteration. Retain Unicode letters, combining marks, numbers, underscores and hyphens. Remove other punctuation, symbols and whitespace except ordinary spaces.
3. Replace each ordinary space with one hyphen. Preserve consecutive hyphens. For an empty result use `section` as a fallback in this profile.
4. If the result is in use, append `-1`, `-2` and so on to the original result until the first unused fragment is found. Reset the set of used fragments for each document.

**SPM-FMT-015**

Manifest anchors and document fragments MUST resolve to the same logical targets. A renderer may namespace physical DOM IDs to isolate manuals in the Administration.

This version defines no explicit heading attribute syntax such as `{#id}`. The following headings occur in the same document.

| Heading | Fragment |
| --- | --- |
| Größe & Maße | `größe--maße` |
| Einführung | `einführung` |
| API_v2 | `api_v2` |
| Setup | `setup` |
| Setup-1 | `setup-1` |
| Setup | `setup-2` |

### 8.5 Links and navigation

**SPM-FMT-016**

Consumers MUST open local Markdown links and fragments within the manual, using Section 6 for paths and Section 8.4 for targets. A fragment alone refers to the current document. A path with a fragment opens the target document before navigating to the heading.

**SPM-FMT-017**

External web links MUST use absolute HTTPS URLs and open on user activation in a separate browsing context with `target="_blank"` and `rel="noopener noreferrer"` or equivalent isolation and referrer protection.

**SPM-FMT-018**

Consumers MAY pass a user-activated `mailto:` link to the configured email application.

**SPM-FMT-019**

Consumers MUST NOT activate other external link schemes or network-path references such as `//example.org`. This excludes HTTP, JavaScript, data and file URLs.

These rules concern links in Markdown. Manifest entry paths never contain fragments. For example, a Markdown link may use `setup.md#api`, while a chapter declares `entry` and `anchor` separately.

### 8.6 Alerts and optional features

**SPM-FMT-020**

Renderers SHOULD recognize GitHub alerts in block quotes with the markers `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and `[!CAUTION]` on the first line and localize their displayed labels.

**SPM-FMT-021**

Renderers without alert support MUST preserve the message as a readable block quote.

**SPM-FMT-022**

Renderers MAY support footnotes, mathematical notation, Mermaid diagrams, generated tables of contents and image enlargement, subject to the same security and privacy requirements.

**SPM-FMT-023**

Essential instructions MUST remain understandable when optional features are unavailable.

**SPM-FMT-024**

Authors SHOULD provide essential information in text and supply meaningful alternative text for informative images.


## 9. Localization

### 9.1 Locale identifiers

This specification uses a subset of [BCP 47](https://www.rfc-editor.org/rfc/rfc5646). Examples include `de`, `de-CH`, `es-419`, `zh-Hans` and `zh-Hant-TW`.

**SPM-LOC-001**

Manifest locales MUST use a registered two- or three-letter lowercase language code, optionally followed by a title-case four-letter script and optionally a region of two uppercase letters or three digits. Separate subtags with hyphens. Only ASCII letters and digits are allowed in subtags.

**SPM-LOC-002**

Consumers MUST compare manifest identifiers exactly. For incoming user preferences, normalize case to the manifest convention before matching. An unavailable or unsupported preference does not stop fallback.

### 9.2 Language coverage

**SPM-LOC-003**

The default manual MUST cover all essential tasks and instructions. At least one locale is required under Section 7. A regional supplement may contain additional material specific to its audience.

**SPM-LOC-004**

Authors SHOULD provide English and the languages of their target markets.

**SPM-LOC-005**

Other translations MAY be partial. A missing chapter is represented by its absence from that locale's chapter tree.

### 9.3 Manufacturer preferences

**SPM-LOC-006**

The root property `fallbackLocales` MAY specify preferred alternatives after language matching. Omitting the property adds no alternatives.

**SPM-LOC-007**

If present, `fallbackLocales` MUST be a non-empty ordered array of unique locale identifiers. Every value must exactly match a key in `manuals`.

**SPM-LOC-008**

An explicitly listed `defaultLocale` MUST be the last array element. If omitted from the array, it is the implicit final candidate. A matching default locale can still win earlier during language matching.

### 9.4 Selection order

**SPM-LOC-009**

Consumers MUST use the active Administration interface locale independently of the storefront, sales channel and entity content language. A valid manual selection takes precedence.

**SPM-LOC-010**

Consumers MUST build the ordered list below, keeping only the first occurrence of each available locale. The order of JSON object properties has no effect.

1. Use the explicitly selected manual locale if still available. Otherwise use the Administration locale as the requested language.
2. Try the exact match, then the same language and script without a region if a script was requested, then the bare language.
3. Try remaining compatible locales of the same language. Prefer the default among these, then use ascending ASCII order of the full identifiers.
4. Try `fallbackLocales` in the declared order.
5. Try `defaultLocale` if not already considered.

**SPM-LOC-011**

Step 3 MUST NOT match conflicting explicit scripts. This restriction applies only to automatic same-language matching. Explicit manufacturer alternatives and the final default remain available.

**SPM-LOC-012**

Consumers MUST use the first candidate for the manual entry. When no usable user preference exists, start at step 4.

### 9.5 Manual selection

**SPM-LOC-013**

When multiple languages are available, consumers SHOULD offer a language selector with native language names and an option to restore automatic selection.

**SPM-LOC-014**

A manual selection MUST remain active while the manual is open and leave platform language settings unchanged.

**SPM-LOC-015**

Consumers MAY persist the selection across sessions.

**SPM-LOC-016**

Persisted preferences MUST be isolated by user and extension, be resettable and be ignored if the locale is no longer available.

### 9.6 Chapters and partial translations

**SPM-LOC-017**

Consumers MUST preserve the complete default chapter tree as a navigation baseline. Resolve each identifier across the full hierarchy using the first candidate containing that identifier, in the order of Section 9.4. Use the selected chapter's own title, document and anchor together.

**SPM-LOC-018**

The requested locale MUST remain unchanged while displaying a fallback chapter. A broken reference is a validation error, not a missing translation.

**SPM-LOC-019**

Translations MAY add locale-specific chapters. Preserve their declared order in a separate supplementary navigation group for that locale.

**SPM-LOC-020**

A language switch SHOULD keep the current chapter by ID where possible. If the ID is unavailable in the new candidate list, open the selected entry document.

**SPM-LOC-021**

Consumers MUST visibly identify the actual language whenever it differs from the requested locale, including fallback entries in navigation. Indicate the actual language of the displayed content with the HTML `lang` attribute or its equivalent.

**SPM-LOC-022**

Consumers MAY show chapter coverage as the number of matching default chapter IDs divided by the number of distinct default IDs, including nested chapters. Exclude fallback content and supplements. Omit the metric if no default IDs exist. This measures structure only.

### 9.7 Reading direction

**SPM-LOC-023**

Consumers SHOULD support both reading directions using `dir` or an equivalent mechanism, including fallback content. Code and technical identifiers should retain their intended direction independently.

External machine translation is outside the scope of this specification.

### 9.8 Example

With German as the default and English first in the fallback list, a request for Dutch opens English. A missing English chapter opens in German. A request for Austrian German opens German directly.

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


## 10. Administration integration

### 10.1 Access and scope

**SPM-ADM-001**

An installed and active extension MUST provide at least one persistent entry point to its complete manual within the Administration. Users must be able to return to it after initial setup.

**SPM-ADM-002**

The extension MUST provide this access without requiring a separately installed manual viewer. A central shortcut alone is insufficient if it depends on an additional extension.

**SPM-ADM-003**

Existing extension settings pages, including standard configuration views, and extension modules SHOULD each offer direct access to the manual.

**SPM-ADM-004**

Extensions MAY link directly to relevant chapters from editing contexts such as CMS element and block settings.

This section applies while the extension is installed and active. Access in other lifecycle states is outside the scope of this version.

### 10.2 Presentation

**SPM-ADM-005**

An extension MAY present its manual on a standalone page, in a tab, in a modal dialog or in a sidebar. Each form qualifies equally when it provides access to the full manual and meets the applicable requirements.

**SPM-ADM-006**

Vendors MAY choose their own visual design and components. This specification requires no particular component library.

The reference implementation uses a standalone page (variant A) as its design target. For example, an extension settings page can offer a manual button and the manual page can offer a localized return action.

### 10.3 Labels and placement

**SPM-ADM-007**

The primary entry point MUST use the Administration interface language independently of the manual language. Its action label is `Manual` in English and `Anleitung` in German. Other languages use a corresponding translation. In a shared list, the extension name may provide additional context.

**SPM-ADM-008**

The primary action SHOULD combine visible text with an open-book icon.

**SPM-ADM-009**

An icon-only control MUST expose the localized action label as its accessible name.

**SPM-ADM-010**

A vendor logo SHOULD NOT be the sole visual cue for accessing a manual.

**SPM-ADM-011**

Implementations MUST NOT use the Shopware logo to signal conformance with this independent specification.

**SPM-ADM-012**

On pages with an action area, the manual action SHOULD appear there before the save action, if present, with secondary visual emphasis.

### 10.4 Editing state and return navigation

**SPM-ADM-013**

Opening, reading or closing the manual MUST NOT automatically save, discard or modify extension settings or other edits.

**SPM-ADM-014**

The integration SHOULD retain the editing state, including unsaved field values and the active tab.

**SPM-ADM-015**

If navigation would lose unsaved changes, the integration MUST provide a safe alternative or obtain explicit confirmation before discarding them. Cancelling leaves the editor and its values intact.

**SPM-ADM-016**

Users MUST be able to return to the originating view or close the embedded manual. For direct page visits without a known origin, provide a return action to an accessible extension or Administration view.

**SPM-ADM-017**

On return, the integration SHOULD restore the previous scroll position and keyboard focus to the invoking control when it is still available.

### 10.5 Permissions

**SPM-ADM-018**

The integration MUST respect access controls and keep restricted data, credentials and privileged runtime information out of the manual.

**SPM-ADM-019**

Reading a manual MUST NOT require additional write permissions or automatically grant permissions.

**SPM-ADM-020**

An extension MAY define a dedicated read permission. If the settings page requires write access, provide another entry point for users with manual read access only.

### 10.6 Failure handling

**SPM-ADM-021**

The integration MUST isolate manual failures from the editor, extension and other modules. If a manual cannot be displayed, show a localized explanation and a working way back without exposing internal diagnostics.

**SPM-ADM-022**

Consumers MUST apply Section 9 to missing translations. If no chapter is available, offer the overview. If an anchor is missing, show the document from the beginning with a notice. Preserve alternative text for unavailable images. External outages leave the local manual usable.

### 10.7 Routes and central entry points

**SPM-ADM-023**

A named manual route SHOULD end in `.manual`, for example `sec.ip2location.manual`. Section 7.8 governs its optional declaration in the manifest.

**SPM-ADM-024**

A central extension management view MAY offer an additional action that opens the active extension's own manual. This version specifies no separate consumer or global keyboard shortcut.

### 10.8 Version information

**SPM-ADM-025**

The manual SHOULD display the installed extension version from available installation metadata, for example beside the title or in the footer.

**SPM-ADM-026**

A technical information area MAY also show the specification version, clearly labelled separately from the installed extension version.


## 11. Navigation and discoverability

### 11.1 Navigation model

A manual can link documents, organize chapters and expose sections within each document. The same model works for a single Markdown file.

**SPM-NAV-001**

When the manifest defines chapters, the primary navigation MUST follow the hierarchy, order and titles of the localized chapter tree resolved under Section 9. Document headings retain their original wording in the content.

**SPM-NAV-002**

Selecting a chapter MUST open its entry document at the declared anchor or, if none is declared, at the beginning. Section 10.6 covers missing targets.

**SPM-NAV-003**

A document with manifest navigation MAY offer an additional local outline of headings without changing the primary chapter tree.

### 11.2 Automatic table of contents

**SPM-NAV-004**

Without manifest chapters, a renderer SHOULD generate a table of contents for each document containing at least two headings at levels H2 and H3 combined.

**SPM-NAV-005**

A generated outline MUST omit H1, include H2 and H3 in document order and link to the fragments defined in Section 8.4. Nest each heading under the nearest preceding heading of a higher included level. Without a parent, place it at the top level.

**SPM-NAV-006**

A generated outline MAY include H4 through H6. All headings retain their anchors regardless of inclusion.

### 11.3 Position and controls

The right edge separates manual navigation from the Administration navigation on the left.

**SPM-NAV-007**

When present, the table of contents MUST appear on the right of the reading area or open from its right edge. On narrow screens it can overlay the document without reserving permanent space.

**SPM-NAV-008**

At every viewport size users MUST be able to collapse and reopen the entire table of contents without losing their reading position. The toggle remains reachable in both states and exposes its expanded state.

**SPM-NAV-009**

On wide screens the expanded outline SHOULD remain visible while reading and scroll independently when it exceeds the available height.

### 11.4 Current location

**SPM-NAV-010**

Navigation SHOULD identify the current item visually and semantically, update it as the reader scrolls and expand its ancestors while the outline is open. Scrolling leaves a collapsed outline closed.

**SPM-NAV-011**

The outline MAY scroll the current item into view without moving keyboard focus or the document itself.

**SPM-NAV-012**

Navigation MAY use transitions.

**SPM-NAV-013**

Transitions SHOULD respect the user's reduced motion preference.

### 11.5 Sequential navigation

**SPM-NAV-014**

Manuals with multiple chapters SHOULD offer previous and next actions at chapter boundaries with localized destination titles.

**SPM-NAV-015**

Sequential navigation MUST visit each parent before its children, completing each subtree before the next sibling. Follow the resolved navigation order even for collapsed branches. Omit the previous action at the start and the next action at the end.

**SPM-NAV-016**

Breadcrumbs MAY show the path from the manual title to the current chapter.

### 11.6 Deep links and browser history

**SPM-NAV-017**

Standalone pages SHOULD support direct links to chapters and restore the addressed location on reload. Prefer the language-independent chapter ID when available. Otherwise identify the document and its fragment. URL syntax is implementation-specific.

**SPM-NAV-018**

Deep links MUST respect authentication and permissions and exclude credentials and session tokens from the URL.

**SPM-NAV-019**

Route-based views SHOULD record opening the manual and explicit chapter selections so Back and Forward restore earlier and later positions. Keep the return action from Section 10.4 independent of the number of chapters visited.

**SPM-NAV-020**

Scrolling alone MUST NOT create browser history entries.

### 11.7 Optional full-text search

**SPM-NAV-021**

A manual MAY provide full-text search. The remaining requirements in this subsection apply only when this feature is available.

**SPM-NAV-022**

Search MUST be case-insensitive, stay within the current extension and cover document titles, chapter titles, headings and body text. Prioritize the selected language and include chapter fallbacks from Section 9.

**SPM-NAV-023**

Search SHOULD include manifest descriptions and keywords, table content and image alternative text.

**SPM-NAV-024**

Search MAY also cover code blocks and filenames.

**SPM-NAV-025**

Each result MUST identify the document or chapter by title and lead directly to the match. The interface must explicitly indicate when no results were found.

**SPM-NAV-026**

Results SHOULD highlight matching text.

**SPM-NAV-027**

Search MUST NOT automatically transmit queries to external services.


## 12. Assets

### 12.1 Storage and references

**SPM-AST-001**

Authors MUST place source assets in `docs/assets/` or, for assets specific
to one locale, in `docs/{locale}/assets/`. Both locations allow nested
directories. Section 6.7 covers generated copies.

**SPM-AST-002**

Documents MUST reference local media by relative paths as defined in
Section 6.5. The path explicitly selects the asset. Document language
fallbacks do not trigger a separate search for translated assets.

**SPM-AST-003**

Renderers MUST NOT embed remote resources or load them automatically.
External links remain subject to Section 8.5.

### 12.2 Images

**SPM-AST-004**

Authors MUST use standard Markdown image syntax for embedded images.

**SPM-AST-005**

Informative images MUST include alternative text conveying their purpose
or the information needed to follow the instructions.

**SPM-AST-006**

Authors MAY supply an image title in addition to the alternative text.

**SPM-AST-007**

Renderers MUST support WebP, PNG and JPEG images.

**SPM-AST-008**

Renderers SHOULD support SVG and AVIF images.

### 12.3 Video and display

**SPM-AST-009**

Authors MAY link to local videos using ordinary Markdown links.
An inline player is optional.

**SPM-AST-010**

Video playback MUST NOT start automatically.

**SPM-AST-011**

Images and embedded videos MUST adapt to the available content width
without exceeding it or changing their original aspect ratio.

### 12.4 Build process

**SPM-AST-012**

Build tools MUST NOT modify source assets in place. Any transformations
apply to separate output files.

### 12.5 Examples

The following references are relative to `docs/en-GB/manual.md`.

```markdown
![Location settings](assets/configuration.webp "Configure the radius")

![How location detection works](../assets/illustration.svg)

[Watch the demonstration](../assets/demonstration.mp4)
```


## 13. Accessibility

### 13.1 Scope

This section refers to selected criteria from [WCAG 2.2](https://www.w3.org/TR/WCAG22/) up to level AA. Full WCAG conformance is a separate assessment. Conformance with this specification neither requires nor establishes it.

Related requirements retain their original levels of obligation.

- Document structure and essential instructions — `SPM-FMT-006`, `SPM-FMT-023`
- Language and reading direction — `SPM-LOC-021`, `SPM-LOC-023`
- Accessible names and focus restoration — `SPM-ADM-009`, `SPM-ADM-017`
- Navigation controls and reduced motion — `SPM-NAV-008`, `SPM-NAV-013`
- Image alternatives, playback and resizing — `SPM-AST-005`, `SPM-AST-010`, `SPM-AST-011`

### 13.2 Semantics and keyboard interaction

**SPM-ACC-001**

Renderers MUST expose document structure, relationships and the names, roles, values and states of controls to assistive technologies.

**SPM-ACC-002**

Implementations MAY use native HTML elements such as `nav`, `button` and `table` to convey these semantics.

**SPM-ACC-003**

Implementations MAY offer full keyboard operation, including opening and closing the manual, navigating chapters, switching languages and using search.

**SPM-ACC-004**

Where keyboard focus is available, controls MUST follow a logical focus order and show a visible focus indicator. Users must be able to leave each component by keyboard. Content supplied by the manual must never completely obscure the focused control.

### 13.3 Contrast and color

**SPM-ACC-005**

Presentation MUST meet the applicable WCAG 2.2 criteria [1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) and [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast), including their exceptions.

**SPM-ACC-006**

The manual MUST NOT rely on color alone to convey information such as warnings or the current chapter.

### 13.4 Scaling and reflow

**SPM-ACC-007**

The manual MUST preserve content and functionality when text is resized to 200% under [WCAG 2.2, 1.4.4](https://www.w3.org/TR/WCAG22/#resize-text).

**SPM-ACC-008**

At a width of 320 CSS pixels, vertically scrolling manuals MUST keep text and controls usable without horizontal page scrolling. Confine any necessary two-dimensional scrolling to the affected content under [WCAG 2.2, 1.4.10](https://www.w3.org/TR/WCAG22/#reflow).

### 13.5 Link purpose

**SPM-ACC-009**

Authors MUST make each link's purpose clear from its text alone or together with its programmatically determinable context.

### 13.6 Video

**SPM-ACC-010**

Authors MAY provide captions for speech and text descriptions of visual information. Embedded players may offer keyboard controls. The general requirement for essential instructions in `SPM-FMT-023` still applies.


## 14. Security and privacy

### 14.1 Processing and display

**SPM-SEC-001**

Implementations MUST treat manual content and metadata as untrusted input,
encode values for their output context and sanitize potentially unsafe HTML
before display. See `SPM-FMT-010` and `SPM-MAN-063`.

**SPM-SEC-002**

Implementations MUST normalize and validate local paths before access,
including resolving symbolic links within the limits of `SPM-DIR-019`.

**SPM-SEC-003**

Renderers MUST restrict SVG to static images. Reject or remove scripts,
event handlers, external references and embedded HTML or foreignObject
elements before use. If safe rendering is uncertain, omit the image.

**SPM-SEC-004**

Implementations MUST block unsafe resources and links without exposing
internal paths, stack traces or credentials. Keep unaffected content
available where possible.

**SPM-SEC-005**

Builds SHOULD publish only the resources needed to display the manual.
Packaging the source under Section 6 does not require public HTTP access.

### 14.2 Privacy

**SPM-SEC-006**

Opening or using the manual MUST NOT automatically contact external
services. Users can still follow external links under Section 8.5.
See `SPM-AST-003` and `SPM-NAV-027`.

**SPM-SEC-007**

The manual MUST NOT track reading behavior or collect usage telemetry.
Language preferences under Section 9.5 remain permitted.

**SPM-SEC-008**

Authors MUST NOT include real customer data, credentials or confidential
production information in text, examples or media. Use synthetic data
or placeholders. See `SPM-ADM-018`.


## 15. Performance

**SPM-PRF-001**

Regular storefront requests MUST NOT trigger manual-specific processing
or load assets dedicated to the manual.

**SPM-PRF-002**

The Administration SHOULD load manual content and dependencies used
exclusively by the manual on demand.

**SPM-PRF-003**

Renderers SHOULD defer loading off-screen images and other media until
they approach the visible area or the user requests them.

**SPM-PRF-004**

Implementations SHOULD reuse processing results while the source content
and all inputs affecting the result remain unchanged.


## 16. Versioning

### 16.1 Releases

**SPM-VER-001**

Specification releases MUST follow [Semantic Versioning 2.0.0](https://semver.org/).
The public contract comprises the manifest format and normative requirements.
Before 1.0.0, use patch increments for compatible corrections and minor
increments for new features or structural changes, including breaking changes.

**SPM-VER-002**

The specification and its implementations MUST be versioned independently.
The extension version does not determine the specification version.

**SPM-VER-003**

Once a version is released, its normative requirements and JSON Schema
MUST remain unchanged and available at their versioned paths. This also
applies to released drafts. Unreleased working drafts may still change.

For example, the Git tag `v0.1.0` corresponds to `0.1.0` in the manifest
and in the directory names `spec/0.1.0/` and `schema/0.1.0/`.

### 16.2 Compatibility

**SPM-VER-004**

Validators MUST use the exact specification and schema version declared
by `specificationVersion`. If unsupported, report that version as unsupported
without substituting another version. See Sections 5 and 7.4.

**SPM-VER-005**

Implementations SHOULD continue to support earlier compatible versions.
Support for future versions is optional.

**SPM-VER-006**

Tools MUST NOT automatically change the declared specification version.
A migration requires an explicit decision by the maintainer.

**SPM-VER-007**

The distributed manual MUST describe the features and behavior of the
extension version it accompanies. No separate manual version is required.


## 17. Validation

### 17.1 Requirements

**SPM-VAL-001**

Validation MUST check the manifest against the JSON Schema for the exact
declared specification version as defined in Section 16.2.

**SPM-VAL-002**

A conformance assessment MUST cover all applicable mandatory requirements,
including semantic checks and functional behavior. Use manual review where
automated checks cannot establish the result.

**SPM-VAL-003**

Each finding SHOULD identify the relevant requirement by its identifier.

**SPM-VAL-004**

Reports MUST distinguish mandatory violations, unmet recommendations,
pending checks and verified non-applicability. A skipped check or a tool
error alone establishes neither a violation nor non-applicability.

**SPM-VAL-005**

An assessment MUST NOT confirm conformance while any mandatory requirement
is violated or unresolved, including uncertainty about its applicability.

### 17.2 Suggested reporting labels

The labels below are informative. Manual review is a method of assessment.
It can establish the same outcomes as an automated check.

| Result | Meaning |
| --- | --- |
| `PASS` | The requirement is satisfied. |
| `FAIL` | A mandatory requirement is violated. |
| `WARN` | A recommendation is unmet. |
| `N/A` | The requirement demonstrably does not apply. |
| `PENDING` | The outcome or applicability is unresolved. |

### 17.3 Overall result

Apply the first matching row.

| Result | Condition |
| --- | --- |
| `NON_COMPLIANT` | At least one mandatory violation is confirmed, even if other checks are pending. |
| `INCOMPLETE` | No mandatory violation is confirmed, but at least one mandatory check is pending. |
| `COMPLIANT` | Every mandatory requirement is satisfied or demonstrably inapplicable. |

Warnings and pending recommendations do not block conformance.


## 18. Extensibility

**SPM-EXT-001**

Implementations MAY provide additional features such as interactive
tutorials, contextual help or export options.

**SPM-EXT-002**

Additional features MUST NOT change the meaning of standard behavior
or requirements, restrict standard functionality or weaken safeguards.

**SPM-EXT-003**

The complete standard manual MUST remain accessible and usable without
proprietary extensions.

**SPM-EXT-004**

Vendor-specific manifest properties MUST comply with Section 7.10.

**SPM-EXT-005**

Additional features MUST NOT make the processing of standard content
dependent on a particular reference implementation.
