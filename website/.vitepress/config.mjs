import { buildSearch } from './search.mjs';
import { configureProject } from './project.mjs';
import { configureSpec } from './spec.mjs';
import { defineConfig } from 'vitepress';

export default defineConfig({
    title: 'Documentation Standard for Shopware Extensions',
    base: '/ShopwarePluginManualSpecification/',
    buildEnd: buildSearch,
    head: [['link', { rel: 'icon', href: '/ShopwarePluginManualSpecification/mark.svg' }]],
    markdown: {
        config(md) {
            configureSpec(md);
            configureProject(md);
        },
    },
    locales: {
        root: { label: 'English', lang: 'en-GB' },
        de: { label: 'Deutsch', lang: 'de-DE' },
    },
    vite: {
        server: { host: '127.0.0.1' },
        preview: { host: '127.0.0.1' },
    },
});
