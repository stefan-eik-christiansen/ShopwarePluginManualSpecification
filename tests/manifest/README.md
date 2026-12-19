# Manifest tests

**English** · [Deutsch](README.de.md)

Run `npm ci` and `npm test` from the repository root with Node.js 20 or later.
The tests compile the local Draft 2020-12 schema using Ajv and ajv-formats.
No remote schema is fetched during testing.

The schema checks locale syntax and unique fallback entries. It requires .md files and URI format checks. The locale tests illustrate selection and check membership and default placement separately. They do not execute the Administration renderer or verify registry assignments.

Passing the schema tests alone does not establish conformance. Separate checks
are needed for duplicate keys before parsing, locale membership, chapter ID
uniqueness, resource containment after normalization, target existence,
anchor resolution and registered routes.
