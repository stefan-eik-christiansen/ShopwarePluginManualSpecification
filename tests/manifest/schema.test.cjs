const test = require('node:test');
const assert = require('node:assert/strict');
const Ajv = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const schema = require('../../schema/0.1.0/manual.schema.json');
const ajv = new Ajv({ strict: true, allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);
const chapter = { id: 'start', title: 'Start', entry: 'de-DE/manual.md' };
const minimal = {
    specificationVersion: '0.1.0',
    defaultLocale: 'de-DE',
    manuals: { 'de-DE': { entry: chapter.entry } },
};
function check(name, data, expected) {
    test(name, () => {
        const actual = validate(data);
        assert.equal(actual, expected, ajv.errorsText(validate.errors));
    });
}
function manual(fields) {
    return { ...minimal, manuals: { 'de-DE': { entry: chapter.entry, ...fields } } };
}
check('minimal', minimal, true);
check('localized chapters and extensions', {
    ...minimal,
    $schema: schema.$id,
    manuals: {
        'de-DE': {
            entry: chapter.entry,
            keywords: ['Start', 'Hilfe'],
            chapters: [{
                ...chapter,
                children: [{ ...chapter, id: 'intro', anchor: 'intro', 'x-demo': null }],
            }],
            'x-demo': true,
        },
        'en-GB': { entry: 'en-GB/manual.md', title: 'Help' },
    },
    administration: { route: 'sec.demo.manual', 'x-demo': 1 },
    links: { support: 'https://example.org/help', 'x-demo': [] },
    'x-demo': { arbitrary: 'metadata' },
}, true);
for (const key of Object.keys(minimal)) {
    const data = { ...minimal };
    delete data[key];
    check('missing ' + key, data, false);
}
for (const [name, fields] of Object.entries({
    version: { specificationVersion: 'v0.1.0' },
    schema: { $schema: 'local.json' },
    unknown: { license: 'MIT' },
    vendor: { 'x-': true },
    manuals: { manuals: {} },
    locale: { defaultLocale: ' ' },
    emptyRoute: { administration: {} },
    routePath: { administration: { route: '/admin' } },
    routeParameter: { administration: { route: 'manual', chapterParameter: 'id' } },
    emptyLinks: { links: {} },
    vendorOnly: { links: { 'x-demo': true } },
    http: { links: { support: 'http://example.org' } },
})) {
    check(name, { ...minimal, ...fields }, false);
}
for (const [name, fields] of Object.entries({
    emptyTitle: { title: '   ' },
    nullDescription: { description: null },
    duplicateKeywords: { keywords: ['help', 'help'] },
    blankKeyword: { keywords: [' '] },
    emptyChapters: { chapters: [] },
    fragment: { entry: 'manual.md#help' },
    query: { entry: 'manual.md?x' },
    absolute: { entry: '/manual.md' },
    parent: { entry: '../manual.md' },
    windows: { entry: 'de-DE\\manual.md' },
    url: { entry: 'https://example.org/manual.md' },
    unknownField: { keywrods: [] },
})) {
    check(name, manual(fields), false);
}
for (const [name, fields] of Object.entries({
    invalidId: { id: 'Get Started' },
    anchor: { anchor: '#intro' },
    children: { children: [] },
    nested: { children: [{ id: 'test' }] },
    contexts: { contexts: [] },
})) {
    check(name, manual({ chapters: [{ ...chapter, ...fields }] }), false);
}

for (const entry of ['manual.MD', 'manual.markdown', 'manual', 'manual.html', 'manual.md.txt']) {
    check('invalid document extension: ' + entry, manual({ entry }), false);
}
check('invalid chapter extension', manual({
    chapters: [{ ...chapter, entry: 'de-DE/start.html' }],
}), false);
check('relative chapter link in manifest', manual({
    chapters: [{ ...chapter, entry: 'de-DE/chapters/start.md', anchor: 'größe--maße' }],
}), true);
