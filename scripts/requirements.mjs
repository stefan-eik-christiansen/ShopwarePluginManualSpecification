import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const version = '0.1.0';
const categories = {
    CON: 6, DIR: 30, MAN: 63, FMT: 24, LOC: 23, ADM: 26, NAV: 27,
    AST: 12, ACC: 10, SEC: 8, PRF: 4, VER: 7, VAL: 5, EXT: 5,
};

function ensure(condition, message) {
    if (!condition) throw new Error(message);
}

function withoutExamples(source) {
    let fence;
    const lines = source.replace(/\r\n?/g, '\n').split('\n').map(line => {
        if (fence) {
            if (fence.test(line)) fence = undefined;
            return '';
        }
        const start = line.match(/^ {0,3}(`{3,}|~{3,})/);
        if (!start) return line.trimEnd();
        fence = new RegExp('^ {0,3}' + start[1][0] + '{' + start[1].length + ',}\\s*$');
        return '';
    });
    ensure(!fence, 'Unclosed code fence');
    return lines.join('\n');
}

// Keep normative continuations such as paths, regexes and ordered algorithms.
function bodyOf(block, id) {
    const paragraphs = block.trim().split(/\n\s*\n/);
    const [first, next] = paragraphs;
    let text = first.replace(/\s*\n\s*/g, ' ');
    if (next && (/^1\. /.test(next) || /^\x60[^\n]+\x60$/.test(next)
        || ['SPM-DIR-019', 'SPM-MAN-059', 'SPM-MAN-063'].includes(id))) {
        text += '\n\n' + (/^1\. /.test(next) ? next : next.replace(/\n/g, ' '));
    }
    return text;
}

export function parse(source, locale) {
    const content = withoutExamples(source);
    const markers = [...content.matchAll(/^(?:#{2,6} +(\d+(?:\.\d+)*)\.? +.*|\*\*(SPM-[A-Z]{3}-\d{3})\*\*)$/gm)];
    const records = [];
    const seen = new Set();
    let section;
    for (const [i, marker] of markers.entries()) {
        const [raw, number, id] = marker;
        if (number) {
            section = number;
            continue;
        }
        const label = locale + ' ' + id;
        ensure(section, label + ': missing section');
        ensure(!seen.has(id), label + ': duplicate');
        seen.add(id);
        const block = content.slice(marker.index + raw.length, markers[i + 1]?.index ?? content.length);
        const text = bodyOf(block, id);
        const plain = text.replace(/`[^`]*`/g, '');
        const levels = [...plain.matchAll(/\b(MUST NOT|SHOULD NOT|MUST|SHOULD|MAY)\b/g)].map(m => m[1]);
        ensure(levels.length, label + ': missing keyword');
        if (locale === 'de-DE') {
            ensure(plain.includes('(' + levels[0] + ')'), label + ': missing German keyword marker');
        }
        records.push({ id, section, text, levels });
    }
    return { records, references: [...content.matchAll(/\bSPM-[A-Z]{3}-\d{3}\b/g)].map(m => m[0]) };
}

export function generate(en, de) {
    const english = parse(en, 'en-GB');
    const german = parse(de, 'de-DE');
    const expected = Object.entries(categories).flatMap(([category, count], i) =>
        Array.from({ length: count }, (_, n) => ({
            id: 'SPM-' + category + '-' + String(n + 1).padStart(3, '0'),
            category,
            chapter: String(i + 5),
        })));
    const ids = new Set(expected.map(item => item.id));
    for (const doc of [english, german]) {
        ensure(doc.records.length === expected.length, 'Expected ' + expected.length + ' IDs, found ' + doc.records.length);
        for (const ref of doc.references) ensure(ids.has(ref), 'Unknown reference: ' + ref);
    }
    const requirements = expected.map(({ id, category, chapter }, i) => {
        const a = english.records[i];
        const b = german.records[i];
        ensure(a.id === id && b.id === id, id + ': order mismatch (' + a.id + ', ' + b.id + ')');
        ensure(a.section === b.section && a.section.split('.')[0] === chapter,
            id + ': section mismatch (' + a.section + ', ' + b.section + ')');
        ensure(a.levels.join('|') === b.levels.join('|'), id + ': keywords differ (' + a.levels + ', ' + b.levels + ')');
        return { id, category, section: a.section, level: a.levels[0], text: { 'en-GB': a.text, 'de-DE': b.text } };
    });
    return JSON.stringify({ specificationVersion: version, requirements }, null, 4) + '\n';
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const dir = new URL('../spec/' + version + '/', import.meta.url);
        const read = name => readFileSync(new URL(name, dir), 'utf8');
        const result = generate(read('SPECIFICATION.md'), read('SPECIFICATION.de.md'));
        const mode = process.argv[2];
        if (mode === '--check') {
            let current;
            try {
                current = read('requirements.json');
            } catch (error) {
                if (error.code !== 'ENOENT') throw error;
            }
            ensure(current === result, 'Missing or stale requirements.json. Run npm run build:requirements');
        } else {
            ensure(mode === '--build', 'Expected --build or --check');
            writeFileSync(new URL('requirements.json', dir), result);
        }
        console.log(version + ': ' + JSON.parse(result).requirements.length + ' requirements ' +
            (mode === '--check' ? 'verified' : 'written'));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
