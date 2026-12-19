import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { generate, parse } from '../../scripts/requirements.mjs';

const read = name => readFileSync(new URL('../../spec/0.1.0/' + name, import.meta.url), 'utf8');
const en = read('SPECIFICATION.md');
const de = read('SPECIFICATION.de.md');

test('stable output with LF and CRLF', () => {
    assert.equal(generate(en, de), generate(en.replace(/\r?\n/g, '\r\n'), de));
});
test('retains identifiers, paths and algorithms', () => {
    const list = JSON.parse(generate(en, de)).requirements;
    assert.equal(list.length, 250);
    assert.equal(list.at(-1).section, '18');
    const entry = id => list.find(item => item.id === id);
    assert.match(entry('SPM-DIR-014').text['en-GB'], /docs\/assets\//);
    assert.match(entry('SPM-LOC-010').text['de-DE'], /5\. /);
    assert.match(entry('SPM-FMT-014').text['en-GB'], /4\. /);
});
test('code examples are not requirements', () => {
    const sample = '## 1. Heading\n~~~md\n**SPM-ABC-001**\n~~~';
    assert.equal(parse(sample, 'en-GB').records.length, 0);
});
test('duplicates', () => assert.throws(() => generate(en + '\n**SPM-EXT-005**\n', de), /duplicate/));
test('missing identifier', () => assert.throws(() => generate(en, de.replace('**SPM-EXT-005**', '')), /IDs/));
test('unknown reference', () => assert.throws(() => generate(en + '\nSPM-XXX-999', de), /Unknown reference/));
test('changed keyword', () => assert.throws(() => generate(en, de.replace(/(\*\*SPM-EXT-001\*\*[^]*?)\(MAY\)/, '$1(MUST)')), /keywords differ/));
test('section mismatch', () => assert.throws(() => generate(en, de.replace('## 18. ', '## 19. ')), /section mismatch/));
