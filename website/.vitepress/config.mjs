import { configureSpec } from './spec.mjs';
import { defineConfig } from 'vitepress';

export default defineConfig({
    title: 'Documentation Standard for Shopware Extensions',
    base: '/ShopwarePluginManualSpecification/',
    head: [['link', { rel: 'icon', href: '/ShopwarePluginManualSpecification/mark.svg' }]],
    markdown: { config: configureSpec },
    locales: {
        root: { label: 'English', lang: 'en-GB' },
        de: { label: 'Deutsch', lang: 'de-DE' },
    },
    vite: {
        server: { host: '127.0.0.1' },
        preview: { host: '127.0.0.1' },
    },
});
