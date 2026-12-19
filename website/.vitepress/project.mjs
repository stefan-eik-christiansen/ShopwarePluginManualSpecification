export function configureProject(md) {
    md.core.ruler.before('normalize', 'project-pages', state => {
        const page = state.env.frontmatter?.project;
        if (!page) return;

        let source = state.src.replace(/\r\n?/g, '\n');
        if (page === 'contributing') {
            const start = source.search(/^## (Contributing|Mitwirken)$/m);
            if (start < 0) throw Error('Missing README contribution section');
            source = source.slice(start + 1).split('\n## ')[0];
        } else {
            source = source.replace(/^(?:\*\*English\*\* · \[Deutsch\]|\[English\].* · \*\*Deutsch\*\*).*$/m, '');
        }

        const root = state.env.relativePath.startsWith('de/') ? '/de/' : '/';
        source = source
            .replace(/\]\(README(?:\.de)?\.md#(?:mitwirken|contributing)\)/g, '](' + root + 'contributing.md)')
            .replace(/\]\(README(?:\.de)?\.md\)/g, '](' + root + 'index.md)')
            .replace(/\]\(MANIFESTO(?:\.de)?\.md\)/g, '](' + root + 'manifesto.md)')
            .replace(/\]\(spec\/0\.1\.0\/SPECIFICATION(?:\.de)?\.md\)/g, '](' + root + 'specification.md)');
        state.src = ['<div class="reader project"><article>', source, '</article></div>'].join('\n\n');
    });
}
