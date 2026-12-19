export function configureSpec(md) {
    md.core.ruler.before('normalize', 'specification', state => {
        if (!state.env.frontmatter?.spec) return;

        const de = state.src.includes('## Spezifikation ');
        const chapters = [];
        const ids = new Set();
        let fence = '';
        const body = state.src.replace(/\r\n?/g, '\n').split('\n').map(line => {
            const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
            if (marker && !fence) {
                fence = marker[1];
                return line;
            }
            if (fence) {
                if (line.trim().startsWith(fence) && /^(`+|~+)$/.test(line.trim())) fence = '';
                return line;
            }
            if (line.startsWith('# ') || line.includes('](SPECIFICATION.')) return '';
            if (/^## (Specification|Spezifikation) /.test(line)) return line.slice(1);
            const chapter = line.match(/^## (\d+)\. (.+)$/);
            if (chapter) {
                const [, number, title] = chapter;
                if (+number !== chapters.length + 1) throw Error('Invalid chapter order');
                chapters.push(`<a href="#chapter-${number}"><span>${number.padStart(2, '0')}</span>${title}</a>`);
                return line + ' {#chapter-' + number + '}';
            }
            const requirement = line.match(/^\*\*(SPM-[A-Z0-9-]+)\*\*$/);
            if (!requirement) return line;
            const id = requirement[1];
            if (ids.has(id)) throw Error('Duplicate requirement ' + id);
            ids.add(id);
            return `<a class="req" id="${id}" href="#${id}">${id}</a>\n`;
        }).join('\n');
        if (!chapters.length || !ids.size) throw Error('Missing specification content');
        const label = de ? 'Inhaltsverzeichnis' : 'Contents';
        state.src = [
            '<div class="reader">',
            '<details open class="chapters"><summary>' + label + '</summary>' + chapters.join('') + '</details>',
            '<article>',
            body,
            '</article>',
            '</div>',
        ].join('\n\n');
    });
}
