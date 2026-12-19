import { access, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/';
const project = 'Documentation Standard for Shopware Extensions';
const descriptions = {
    index: [
        'An independent draft standard for delivering versioned user manuals with Shopware extensions, directly in the Administration.',
        'Ein unabhängiger Standardentwurf für Shopware-Erweiterungen. Die passende Anleitung zur installierten Version ist direkt in der Administration verfügbar.',
    ],
    manifesto: [
        'Why every Shopware extension deserves a manual that users can find and read in the Administration, in their own language.',
        'Warum jede Shopware-Erweiterung eine Anleitung verdient, die Benutzer direkt in der Administration in ihrer Sprache finden und lesen können.',
    ],
    specification: [
        'Read the draft specification for Shopware extension manuals, including the JSON manifest, Markdown, language selection and Administration integration.',
        'Der Spezifikationsentwurf für Anleitungen zu Shopware-Erweiterungen beschreibt JSON-Manifest, Markdown, Sprachauswahl und Integration in die Administration.',
    ],
    examples: [
        'Explore a minimal manual and a multilingual manual for Shopware extensions. View and copy the JSON manifests and Markdown source files.',
        'Vergleiche ein einfaches und ein mehrsprachiges Handbuch für Shopware-Erweiterungen. Sieh dir die JSON-Manifeste und Markdown-Dateien an und kopiere den Quelltext.',
    ],
    roadmap: [
        'Explore the next steps for the independent documentation standard for Shopware extensions and its reference implementation.',
        'Die nächsten Schritte für den unabhängigen Dokumentationsstandard für Shopware-Erweiterungen und die zugehörige Referenzimplementierung.',
    ],
    changelog: [
        'Track changes to the specification for user manuals delivered with Shopware extensions.',
        'Verfolge die Änderungen an der Spezifikation für Benutzeranleitungen, die mit Shopware-Erweiterungen ausgeliefert werden.',
    ],
    contributing: [
        'Help improve manuals for Shopware extensions through feedback, translations, implementation examples and reviews of the specification.',
        'Hilf mit, Anleitungen für Shopware-Erweiterungen zu verbessern. Bringe Feedback, Übersetzungen, Praxisbeispiele oder Anmerkungen zur Spezifikation ein.',
    ],
};

function url(slug, de) {
    return root + (de ? 'de/' : '') + (slug === 'index' ? '' : slug + '.html');
}

export function enrichPage(page) {
    const de = page.relativePath.startsWith('de/');
    const slug = page.relativePath.replace(/^de\//, '').replace(/\.md$/, '');
    const head = page.frontmatter.head ??= [];
    if (!Object.hasOwn(descriptions, slug)) return;
    const canonical = url(slug, de);
    const description = descriptions[slug][Number(de)];
    page.description = description;
    page.frontmatter.description = description;
    const image = root + 'social/' + (de ? 'de' : 'en') + '.png';
    const alt = de ? 'Jedes Plugin verdient eine Anleitung. Und jeder Benutzer verdient es, sie zu finden.' :
        'Every plugin deserves a manual. And every user deserves to find it.';
    const title = slug === 'index' ? project : page.title + ' | ' + project;
    head.push(['link', { rel: 'canonical', href: canonical }]);
    for (const hreflang of ['en', 'de', 'x-default']) {
        head.push(['link', { rel: 'alternate', hreflang, href: url(slug, hreflang === 'de') }]);
    }
    const tags = {
        'og:type': 'website',
        'og:site_name': project,
        'og:title': title,
        'og:description': description,
        'og:url': canonical,
        'og:locale': de ? 'de_DE' : 'en_GB',
        'og:locale:alternate': de ? 'en_GB' : 'de_DE',
        'og:image': image,
        'og:image:type': 'image/png',
        'og:image:width': '1200',
        'og:image:height': '630',
        'og:image:alt': alt,
        'twitter:card': 'summary_large_image',
        'twitter:title': title,
        'twitter:description': description,
        'twitter:image': image,
        'twitter:image:alt': alt,
    };
    for (const [key, content] of Object.entries(tags)) {
        head.push(['meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content }]);
    }
}

export async function writeSitemap({ outDir }) {
    const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
    for (const de of [false, true]) {
        for (const slug of Object.keys(descriptions)) {
            await access(join(outDir, de ? 'de' : '', slug + '.html'));
            lines.push('    <url><loc>' + url(slug, de) + '</loc></url>');
        }
    }
    await writeFile(join(outDir, 'sitemap.xml'), [...lines, '</urlset>', ''].join('\n'));
}
