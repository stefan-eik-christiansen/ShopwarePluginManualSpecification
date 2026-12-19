const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Ajv = require('ajv/dist/2020');
const ajv = new Ajv({ strict: true, allErrors: true });
require('ajv-formats')(ajv);
const validate = ajv.compile(require('../../schema/0.1.0/manual.schema.json'));

for (const name of ['minimal', 'multilingual']) {
    const root = fs.realpathSync(path.resolve(__dirname, '../../examples', name, 'docs'));
    const data = JSON.parse(fs.readFileSync(path.join(root, 'manual.json'), 'utf8'));
    const manuals = Object.entries(data.manuals);
    const locations = manuals.map(([locale]) => locale);
    const documents = new Map();

    function file(base, relative) {
        const target = fs.realpathSync(path.resolve(base, relative));
        assert.ok(target.startsWith(root + path.sep), relative);
        assert.equal(path.extname(target), '.md');
        return target;
    }

    // These examples use plain, unique ATX headings and inline Markdown links.
    function inspect(target, anchor) {
        if (!documents.has(target)) {
            const text = fs.readFileSync(target, 'utf8');
            const headings = [...text.matchAll(/^#{1,6} +(.+)$/gm)].map(match =>
                match[1].trim().toLowerCase().replaceAll(' ', '-'));
            assert.equal(new Set(headings).size, headings.length, target);
            assert.equal([...text.matchAll(/^# .+$/gm)].length, 1, target);
            documents.set(target, { text, headings });
        }
        const doc = documents.get(target);
        if (anchor !== undefined) assert.ok(doc.headings.includes(anchor), target + '#' + anchor);
        return doc;
    }

    test(name + ': schema and locale references', () => {
        assert.ok(validate(data), ajv.errorsText(validate.errors));
        assert.ok(locations.includes(data.defaultLocale));
        const list = data.fallbackLocales ?? [];
        for (const locale of list) assert.ok(locations.includes(locale));
        if (list.includes(data.defaultLocale)) assert.equal(list.at(-1), data.defaultLocale);
        if (name === 'minimal') {
            assert.equal(locations.length, 1);
            assert.deepEqual(Object.keys(data).sort(), ['defaultLocale', 'manuals', 'specificationVersion']);
        } else {
            assert.deepEqual(locations.sort(), ['de-DE', 'en-GB']);
            assert.equal(data.defaultLocale, 'de-DE');
            assert.deepEqual(list, ['en-GB']);
        }
    });

    test(name + ': chapters, IDs and targets', () => {
        for (const [locale, manual] of manuals) {
            const ids = new Set();
            function visit(item) {
                assert.ok(item.entry.startsWith(locale + '/'), item.entry);
                inspect(file(root, item.entry), item.anchor);
                if (item.id) {
                    assert.ok(!ids.has(item.id), item.id);
                    ids.add(item.id);
                }
                return [item.id, (item.children ?? []).map(visit)];
            }
            inspect(file(root, manual.entry));
            const tree = (manual.chapters ?? []).map(visit);
            const expected = [['start', []], ['settings', [['hide', []], ['troubleshooting', []]]]];
            assert.deepEqual(tree, name === 'minimal' ? [] : expected);
        }
    });

    test(name + ': document links and fragments', () => {
        documents.clear();
        for (const [, manual] of manuals) inspect(file(root, manual.entry));
        for (const [target, doc] of documents) {
            for (const link of doc.text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
                const [relative, anchor] = link[1].split('#');
                inspect(relative ? file(path.dirname(target), relative) : target, anchor);
            }
        }
        assert.equal(documents.size, name === 'minimal' ? 1 : 4);
    });
}
