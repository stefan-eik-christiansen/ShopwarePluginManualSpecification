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
