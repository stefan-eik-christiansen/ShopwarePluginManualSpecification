# Manifest tests

**English** · [Deutsch](README.de.md)

Run `npm ci` and `npm test` from the repository root with Node.js 20 or later.
The tests compile the local Draft 2020-12 schema using Ajv and ajv-formats.
No remote schema is fetched during testing.

The locale pattern is provisional pending Section 9. The schema accepts
relative document paths without prescribing a Markdown filename extension
pending Section 8. URI validation requires format checks to be enabled.

Passing the schema tests alone does not establish conformance. Separate checks
are needed for duplicate keys before parsing, locale membership, chapter ID
uniqueness, resource containment after normalization, target existence,
anchor resolution and registered routes.
