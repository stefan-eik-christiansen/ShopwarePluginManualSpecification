# Documentation Standard for Shopware Extensions

**English** · [Deutsch](SPECIFICATION.de.md)

## Specification 0.1.0

| Property | Value |
| --- | --- |
| Version | 0.1.0 |
| Status | Independent Draft |
| Initial target platform | Shopware 6.6 |
| Publication date | Pending |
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

Assets shared across multiple locales SHOULD be located within:

`docs/assets/`

**SPM-DIR-015**

Locale-specific assets SHOULD be located within:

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
| `docs/images/example.webp` | Shared image |

The alternative layout remains subject to all applicable mandatory
requirements of this specification.
