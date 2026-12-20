# Roadmap

**English** · [Deutsch](ROADMAP.de.md)

Documentation Standard for Shopware Extensions

This roadmap outlines the intended development of the specification
and its reference implementation.

Priorities may change based on practical experience, community feedback
and independent implementations.


## Specification

### 0.1.0 – Independent Draft

- [x] Define terminology and conformance requirements.
- [x] Establish documentation directory conventions.
- [x] Define the machine-readable manual manifest.
- [x] Provide a versioned JSON Schema.
- [x] Define the Markdown profile and rendering requirements.
- [x] Define localization and fallback behavior.
- [x] Establish Administration integration conventions.
- [x] Define navigation and discoverability requirements.
- [x] Define asset handling conventions.
- [x] Establish accessibility, security and privacy requirements.
- [x] Define performance and versioning requirements.
- [x] Establish validation and extensibility requirements.
- [x] Generate machine-readable requirement definitions.
- [x] Provide minimal and multilingual examples.
- [x] Establish automated consistency checks.
- [x] Publish the project website.
- [x] Publish the initial draft release.


### Future revisions

- [ ] Evaluate feedback from extension developers and merchants.
- [ ] Evaluate independent implementations.
- [ ] Explore context-sensitive documentation.
- [ ] Evaluate standardized chapter and locale route parameters.
- [ ] Explore native Administration integration.
- [ ] Provide reusable conformance badges and visual assets.
- [ ] Evaluate compatibility with additional platform versions.
- [ ] Evaluate support for additional extension types.


### 1.0.0 – Stable specification

The first stable release is intended to follow practical evaluation
of the draft specification and feedback from independent implementations.

The objective is a stable, interoperable and maintainable standard
with a predictable compatibility policy.


## Reference implementation

The reference implementation is maintained in a separate repository
and follows its own release cycle.

[Plugin Manual for Shopware](https://github.com/stefan-eik-christiansen/ShopwarePluginManual)


### Initial implementation

- [ ] Align the existing implementation with specification 0.1.0.
- [ ] Provide reusable integration through a copy-and-paste workflow.
- [ ] Support manifest-based documentation discovery.
- [ ] Provide build-time Markdown rendering.
- [ ] Support multilingual manuals and language fallbacks.
- [ ] Provide a standalone Administration page.
- [ ] Implement a collapsible right-hand table of contents.
- [ ] Support hierarchical chapters and automatic heading anchors.
- [ ] Support internal document navigation and deep links.
- [ ] Support responsive local assets.
- [ ] Preserve the editing context when opening a manual.
- [ ] Display the installed extension version.


### Performance

- [ ] Load manual content through dynamic imports.
- [ ] Load language-specific resources on demand.
- [ ] Load manual-specific dependencies on demand.
- [ ] Implement lazy loading for media.
- [ ] Reuse previously loaded documentation where appropriate.


### Future improvements

- [ ] Full-text search with build-time indexing.
- [ ] Image enlargement through a lightbox.
- [ ] Optional build-time image optimization.
- [ ] Integrated playback of local videos.
- [ ] Context-sensitive chapter navigation.
- [ ] Additional Administration integration variants.


## Tooling

- [ ] Standalone command-line validator.
- [ ] Semantic validation of manifests and document references.
- [ ] Machine-readable validation reports.
- [ ] Reusable validation workflows for extension repositories.


## Participation

Suggestions, implementation experience and feedback are welcome.

[Open an issue](https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification/issues)

---

[Project overview](README.md) · [Manifesto](MANIFESTO.md) · [Specification](spec/0.1.0/SPECIFICATION.md)
