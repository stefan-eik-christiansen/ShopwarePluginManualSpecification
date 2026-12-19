const test = require('node:test');
const assert = require('node:assert/strict');
const Ajv = require('ajv/dist/2020');
const ajv = new Ajv({ strict: true });
require('ajv-formats')(ajv);
const validate = ajv.compile(require('../../schema/0.1.0/manual.schema.json'));

function manifest(keys, fallbackLocales) {
    return {
        specificationVersion: '0.1.0',
        defaultLocale: keys[0],
        manuals: Object.fromEntries(keys.map(key => [key, { entry: key + '/manual.md' }])),
        ...(fallbackLocales === undefined ? {} : { fallbackLocales }),
    };
}

function check(data) {
    if (!validate(data)) return false;
    const { defaultLocale, manuals, fallbackLocales = [] } = data;
    const has = key => Object.hasOwn(manuals, key);
    return has(defaultLocale) && fallbackLocales.every(has)
        && (!fallbackLocales.includes(defaultLocale) || fallbackLocales.at(-1) === defaultLocale);
}

function candidates(data, ui, manual) {
    const keys = Object.keys(data.manuals);
    const requested = keys.includes(manual) ? manual : ui;
    const order = new Set();
    function add(key) {
        if (keys.includes(key)) order.add(key);
    }
    const match = /^([a-z]{2,3})(?:-([a-z]{4}))?(?:-([a-z]{2}|[0-9]{3}))?$/i.exec(requested ?? '');
    if (match) {
        const lang = match[1].toLowerCase();
        const script = match[2] && match[2][0].toUpperCase() + match[2].slice(1).toLowerCase();
        const region = match[3]?.toUpperCase();
        add([lang, script, region].filter(Boolean).join('-'));
        if (script) add(lang + '-' + script);
        add(lang);
        for (const key of [data.defaultLocale, ...keys.sort()]) {
            const [language, other] = key.split('-');
            if (language === lang && !(script && other?.length === 4 && other !== script)) add(key);
        }
    }
    for (const key of data.fallbackLocales ?? []) add(key);
    add(data.defaultLocale);
    return [...order];
}

for (const key of ['de', 'de-CH', 'es-419', 'zh-Hans', 'zh-Hant-TW', 'fil-PH']) {
    test('accept ' + key, () => assert.equal(validate(manifest([key])), true));
}
for (const key of ['DE', 'de_DE', 'zh-hans', 'en-us', 'e', 'en-001-x']) {
    test('reject ' + key, () => assert.equal(validate(manifest([key])), false));
}
const base = ['de-DE', 'en-GB'];
for (const list of [[], null, 'en-GB', ['de_de'], ['en-GB', 'en-GB']]) {
    test('reject fallback ' + JSON.stringify(list), () => assert.equal(validate(manifest(base, list)), false));
}
for (const list of [undefined, ['en-GB'], ['en-GB', 'de-DE']]) {
    test('accept list ' + JSON.stringify(list), () => assert.ok(check(manifest(base, list))));
}
test('missing locale', () => assert.ok(!check(manifest(base, ['fr']))));
test('default must be last', () => assert.ok(!check(manifest(base, base))));
const data = manifest(base, ['en-GB', 'de-DE']);
test('regional before manufacturer', () => assert.deepEqual(candidates(data, 'de-AT'), base));
test('manufacturer before default', () => assert.deepEqual(candidates(data, 'nl-NL'), ['en-GB', 'de-DE']));
test('explicit language', () => assert.deepEqual(candidates(data, 'en-GB', 'de-DE'), base));
test('stale language', () => assert.deepEqual(candidates(data, 'DE-at', 'fr'), base));
test('script conflict', () => assert.deepEqual(candidates(manifest(['en', 'zh-Hans']), 'zh-Hant'), ['en']));
test('bare language', () => assert.deepEqual(candidates(manifest(['de-DE', 'de']), 'de-CH'), ['de', 'de-DE']));
test('ASCII order', () => assert.deepEqual(candidates(manifest(['en', 'de-DE', 'de-AT']), 'de-CH'), ['de-AT', 'de-DE', 'en']));
test('nested chapter fallback', () => {
    const chapters = {
        'de-DE': [{ id: 'start', children: [{ id: 'details' }] }],
        'en-GB': [{ id: 'start' }],
    };
    const contains = (list, id) => list.some(item => item.id === id || contains(item.children ?? [], id));
    const select = id => candidates(data, 'nl-NL').find(key => contains(chapters[key], id));
    assert.deepEqual(['start', 'details', 'start'].map(select), ['en-GB', 'de-DE', 'en-GB']);
});
