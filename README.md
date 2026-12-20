# Documentation Standard for Shopware Extensions

**English** · [Deutsch](README.de.md)

**Every plugin deserves a manual.**

[![Specification](https://img.shields.io/badge/specification-0.1.0-475569.svg)](spec/0.1.0/SPECIFICATION.md)
![Status](https://img.shields.io/badge/status-independent%20draft-d97706.svg)
![Target platform](https://img.shields.io/badge/target-Shopware%206.6-64748b.svg)
[![License](https://img.shields.io/badge/license-MIT-15803d.svg)](LICENSE)
[![Validation](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/validate.yml/badge.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/validate.yml)
[![Deployment](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/actions/workflows/pages.yml)

[Website](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/) · [Specification](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/specification.html) · [Examples](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/examples.html)

An independent, open documentation standard for Shopware extensions.

This project proposes a shared convention for delivering versioned,
self-contained, Markdown-based user manuals directly within the
Shopware Administration.

> [!NOTE]
> This is an independent project and is neither affiliated with nor
> endorsed by shopware AG.


## Introduction

Installing a plugin should also install the knowledge required to use it.

Documentation for Shopware extensions is often distributed across
marketplace listings, external websites, repositories, PDFs and
support portals.

Users need to locate the documentation, determine whether it matches
their installed version and navigate between instructions and the
Administration.

The Documentation Standard for Shopware Extensions proposes a shared
convention for making documentation an integral part of every extension.


## Goals

- Make user manuals directly accessible within the Administration.
- Deliver documentation alongside the installed extension version.
- Enable consistent discovery across extensions from different vendors.
- Support multilingual documentation and language fallbacks.
- Eliminate external runtime dependencies for reading manuals.
- Encourage documentation maintenance alongside source code.
- Enable automated validation and machine-readable discovery.
- Provide a foundation for integrations with the platform and third-party tools.


## Principles

| Principle | Description |
| --- | --- |
| Accessible | Documentation is available where users work. |
| Versioned | Documentation corresponds to the installed extension version. |
| Self-contained | Reading documentation requires no external services. |
| Portable | Documentation uses open, widely supported formats. |
| Localizable | Documentation can be provided in multiple languages. |
| Discoverable | Manuals can be identified through predictable conventions. |
| Maintainable | Documentation can follow established development workflows. |
| Interoperable | Independent implementations can support the same specification. |
| Open | Adoption is independent of any vendor or specific implementation. |


## Specification

The specification defines conventions for:

- Documentation formats and directory structures
- Machine-readable manifests
- Language selection and fallback behavior
- Administration integration
- Navigation and discoverability
- Asset management
- Security and accessibility
- Validation and conformance

The specification is implementation-independent. Developers are free
to choose their own rendering engines, build tools, components and
integration strategies, provided their implementation satisfies the
applicable requirements.

Adoption is entirely voluntary.


## Project structure

| Resource | Purpose |
| --- | --- |
| [Manifesto](MANIFESTO.md) | Motivation and guiding principles |
| [Specification](spec/0.1.0/SPECIFICATION.md) | Normative requirements |
| [JSON Schema](schema/0.1.0/manual.schema.json) | Machine-readable manifest validation |
| [Examples](examples/) | Example implementations |
| [Roadmap](ROADMAP.md) | Planned development |
| [Contributing](#contributing) | How to participate |
| [Changelog](CHANGELOG.md) | Specification history |


## Conformance badge

**Example for an extension README**

[![Conforms to the Documentation Standard for Shopware Extensions 0.1.0 (Independent Draft)](website/public/badges/0.1.0/conformant-en.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/blob/v0.1.0/spec/0.1.0/SPECIFICATION.md#5-conformance)

The badge is a self-declaration by the author or distributor for a specific
extension version. It does not indicate certification by shopware AG or the
project maintainers.

Before using it, verify all applicable MUST and MUST NOT requirements of
version 0.1.0. Review anything the tests cannot cover manually. Unresolved
or skipped mandatory checks do not establish conformance. Using the reference
implementation alone is insufficient. Document the extension version assessed
and explain deviations from SHOULD and SHOULD NOT requirements.

Copy this Markdown

```markdown
[![Conforms to the Documentation Standard for Shopware Extensions 0.1.0 (Independent Draft)](https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/badges/0.1.0/conformant-en.svg)](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/blob/v0.1.0/spec/0.1.0/SPECIFICATION.md#5-conformance)
```


## Reference implementation

A separate reference implementation demonstrates how the specification
can be adopted in plugins for Shopware.

**[Plugin Manual for Shopware](https://github.com/stefan-eik-christiansen/ShopwarePluginManual)**

The reference implementation provides reusable source code, build
tooling and integration examples.

Using the reference implementation is optional. Independent
implementations are explicitly encouraged.

The specification and reference implementation are versioned
independently.


## Intended audience

- Extension developers
- Extension vendors
- Agencies and system integrators
- Merchants and shop administrators
- Documentation authors
- Developer tooling providers
- Members of the Shopware community


## Project status

| Property | Value |
| --- | --- |
| Specification | 0.1.0 |
| Status | Independent Draft |
| Initial target platform | Shopware 6.6 |
| Documentation languages | English and German |
| License | MIT |

This specification is under active development. Requirements,
terminology and data structures may change before the first
stable release.

The initial scope focuses on plugins for Shopware 6.6.

Feedback from independent implementations is particularly welcome.


## Languages

All project documentation is maintained in English and German.

Both language versions follow the same structure and are maintained
together.

The English version is authoritative in the event of discrepancies
in the interpretation of the specification.


## Contributing

This project is open to everyone interested in improving documentation
within the Shopware ecosystem.

Contributions are welcome in the following areas:

- Proposals and discussions
- Feedback from merchants and administrators
- Independent implementations
- Improvements to the specification
- Accessibility and security reviews
- Integration examples
- Translations

Feel free to [open an issue](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/issues)
to share your ideas, questions or concerns.


## About

Initiated and maintained by [Stefan Eik Christiansen](https://uxcart.de/).

The project aims to establish an open, vendor-independent convention
for extension documentation through collaboration with developers,
merchants and other members of the community.


## Disclaimer and trademarks

This is an independent project and is neither affiliated with nor
endorsed by shopware AG.

Shopware is a registered trademark of shopware AG.

References to Shopware identify the intended platform and describe
the scope and compatibility of this project.

This specification does not constitute an official requirement,
recommendation or certification by shopware AG.


## License

This project is distributed under the [MIT License](LICENSE).
