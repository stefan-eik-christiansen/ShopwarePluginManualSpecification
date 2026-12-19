import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

function plain(html) {
    return html.replace(/<[^>]+>/g, ' ').replace(/\u200b/g, '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/&#(?:39|x27);/gi, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

export async function buildSearch({ outDir, srcDir }) {
    const examples = join(srcDir, '../examples');
    for (const locale of ['', 'de']) {
        const dir = join(outDir, locale);
        const rows = [];
        for (const file of (await readdir(dir)).sort()) {
            if (!file.endsWith('.html') || file === '404.html') continue;
            const html = await readFile(join(dir, file), 'utf8');
            const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
            const article = main.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? main;
            const title = plain(article.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
            const page = file === 'index.html' ? '' : file;
            const markers = [...article.matchAll(/<(h[2-6]|a)\b[^>]* id="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)]
                .filter(m => m[1] !== 'a' || m[2].startsWith('SPM-'));
            rows.push([page, title, '', plain(article.slice(0, markers[0]?.index))]);
            markers.forEach((m, i) => {
                const text = article.slice(m.index + m[0].length, markers[i + 1]?.index);
                rows.push([page + '#' + m[2], title, plain(m[3]), plain(text)]);
            });
        }
        for (const name of ['minimal', 'multilingual']) {
            const dir = join(examples, name, 'docs');
            for (const path of await readdir(dir, { recursive: true })) {
                if (path !== 'manual.json' && !path.endsWith('.md')) continue;
                const file = path.replaceAll('\\', '/');
                const text = await readFile(join(dir, path), 'utf8');
                rows.push(['examples.html#' + name + '--' + encodeURIComponent(file),
                    locale ? 'Beispiele' : 'Examples', name + '/docs/' + file, plain(text)]);
            }
        }
        await writeFile(join(dir, 'search.json'), JSON.stringify(rows));
    }
}
