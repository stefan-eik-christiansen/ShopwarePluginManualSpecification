<script setup>
import { useData, useRoute, withBase } from 'vitepress';
import './reader.css';
import './project.css';
import Search from './Search.vue';
import { computed } from 'vue';

const { lang, isDark, page } = useData();
const de = computed(() => lang.value === 'de-DE');
const route = useRoute();

function languageLink(root) {
    if (page.value.frontmatter.examples) return withBase(root + 'examples.html');
    const project = page.value.frontmatter.project;
    if (project) return withBase(root + project + '.html');
    if (!page.value.frontmatter.spec) return withBase(root);
    const anchor = /^#(chapter-\d+|SPM-[A-Z0-9-]+)$/.test(route.hash) ? route.hash : '';
    return withBase(root + 'specification.html' + anchor);
}
</script>

<template>
    <div class="wrap">
        <a class="skip" href="#main">{{ de ? 'Zum Inhalt' : 'Skip to content' }}</a>
        <header>
            <a class="brand" :href="withBase(de ? '/de/' : '/')">
                <img :src="withBase('/mark.svg')" alt="" width="44" height="44">
                <span>Documentation Standard<br>for Shopware Extensions</span>
            </a>
            <nav :aria-label="de ? 'Sprache und Darstellung' : 'Language and appearance'">
                <a lang="en" :href="languageLink('/')" :aria-current="!de ? 'page' : undefined">EN</a>
                <span>/</span>
                <a lang="de" :href="languageLink('/de/')" :aria-current="de ? 'page' : undefined">DE</a>
                <Search :key="lang" :de="de" />
                <button :aria-label="de ? 'Dunkle Ansicht' : 'Dark mode'" :aria-pressed="isDark" @click="isDark = !isDark">
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" fill="none" stroke-width="1.7"/>
                        <path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor"/>
                    </svg>
                </button>
            </nav>
        </header>
        <main id="main">
            <a v-if="page.isNotFound" :href="withBase('/')">404 · Home</a>
            <Content v-else />
        </main>
        <footer>
            <span>{{ de ? 'Ein unabhängiges Projekt von' : 'An independent project by' }}
                <a href="https://uxcart.de/">Stefan Eik Christiansen</a> · MIT
            </span>
            <span>{{ de ? 'Dieses Projekt steht in keiner Verbindung zur shopware AG und wird von ihr nicht unterstützt. Shopware ist eine eingetragene Marke der shopware AG.' : 'This project is neither affiliated with nor endorsed by shopware AG. Shopware is a registered trademark of shopware AG.' }}</span>
        </footer>
    </div>
</template>
