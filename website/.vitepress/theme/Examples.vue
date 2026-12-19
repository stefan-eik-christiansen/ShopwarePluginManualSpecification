<script setup>
import { computed, reactive, watch, nextTick, onMounted } from 'vue';
import { useData, useRoute } from 'vitepress';

const { lang } = useData();
const de = computed(() => lang.value === 'de-DE');
const sources = import.meta.glob('../../../examples/{minimal,multilingual}/docs/{manual.json,**/*.md}', {
    eager: true,
    import: 'default',
    query: '?raw',
});
const samples = ['minimal', 'multilingual'].map(name => {
    const prefix = '../../../examples/' + name + '/docs/';
    const files = Object.fromEntries(Object.entries(sources)
        .filter(([path]) => path.startsWith(prefix))
        .map(([path, text]) => [path.slice(prefix.length), text]));
    const manifest = JSON.parse(files['manual.json']);
    const paths = ['manual.json', ...Object.keys(files).filter(path => path.endsWith('.md'))
        .sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b, 'en'))];
    return { name, files, paths, manifest };
});
const selected = reactive({ minimal: 'manual.json', multilingual: 'manual.json' });
const status = reactive({});
const route = useRoute();
function followFile() {
    const [name, path] = route.hash.slice(1).split('--');
    const sample = samples.find(item => item.name === name);
    if (!sample || !path) return;
    const file = sample.paths.find(item => item === path || encodeURIComponent(item) === path);
    if (!file) return;
    selected[name] = file;
    status[name] = '';
    nextTick(() => document.getElementById(name)?.scrollIntoView());
}
onMounted(followFile);
watch(() => route.hash, followFile);

async function copy(sample) {
    const path = selected[sample.name];
    try {
        await navigator.clipboard.writeText(sample.files[path]);
        status[sample.name] = de.value ? 'Kopiert' : 'Copied';
    } catch {
        status[sample.name] = de.value ? 'Bitte manuell kopieren' : 'Please copy manually';
    }
}
</script>

<template>
    <div class="samples">
        <h1>{{ de ? 'Beispiele' : 'Examples' }}</h1>
        <p>{{ de ? 'Ein Abholhinweis im Warenkorb, zwei Varianten der Anleitung. Wähle eine Datei aus, um ihren Quelltext zu lesen.' : 'One pickup notice in the cart, two ways to document it. Select a file to read its source.' }}</p>
        <section v-for="sample in samples" :id="sample.name" :key="sample.name">
            <h2>{{ sample.name === 'minimal' ? (de ? '01 / Minimalbeispiel' : '01 / Minimal example') : (de ? '02 / Mehrsprachige Anleitung' : '02 / Multilingual manual') }}</h2>
            <p v-if="sample.name === 'minimal'">{{ de ? 'Eine englische Anleitung und das Manifest, das auf sie verweist.' : 'A single English manual and the manifest that points to it.' }}</p>
            <p v-else>{{ de ? 'Deutsch und Englisch mit eigenen Kapiteln und Sprungmarken. Die Reihenfolge für den Sprachrückfall steht im Manifest.' : 'German and English with separate chapters and anchors. The manifest defines the language fallback order.' }}</p>
            <div class="files">
                <div>
                    <strong>{{ sample.name }}/docs/</strong>
                    <button v-for="path in sample.paths" :key="path" :aria-pressed="selected[sample.name] === path"
                        @click="selected[sample.name] = path; status[sample.name] = ''">{{ path }}</button>
                </div>
                <div class="source">
                    <div class="tools">
                        <span>{{ selected[sample.name] }}</span>
                        <button @click="copy(sample)">{{ de ? 'Kopieren' : 'Copy' }}</button>
                    </div>
                    <span role="status">{{ status[sample.name] }}</span>
                    <pre tabindex="0" :aria-label="selected[sample.name]"><code>{{ sample.files[selected[sample.name]] }}</code></pre>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.samples { padding: 48px 0; }
.samples h1 { font-size: clamp(40px, 6vw, 88px); }
.samples p { font-size: clamp(18px, 1.6vw, 24px); line-height: 1.45; margin: 18px 0 28px; max-width: 62ch; }
.samples section { border-top: 2px solid; margin-top: 48px; padding-top: 20px; }
.files { display: grid; gap: 24px; grid-template-columns: minmax(270px, 29%) minmax(0, 1fr); }
.files, .files button, .files code { font: 14px/1.6 var(--mono); overflow-wrap: anywhere; }
.files strong { display: block; padding: 12px 0; }
.files button { border-top: 1px solid var(--line); display: block; margin: 0; text-align: left; width: 100%; }
.files button[aria-pressed="true"] { background: var(--ink); border-left: 5px solid var(--signal); color: var(--paper); }
.files button:hover { color: inherit; text-decoration: underline 2px var(--signal); }
.files button[aria-pressed="true"]:hover { color: var(--paper); }
.source { border: 1px solid var(--line); min-width: 0; padding: 0 16px; }
.tools { align-items: center; border-bottom: 1px solid var(--line); display: flex; gap: 12px; justify-content: space-between; }
.tools button { border: 0; flex-shrink: 0; width: auto; }
.source pre { max-height: 60vh; overflow: auto; white-space: pre-wrap; }
@media (max-width: 850px) {
    .files { grid-template-columns: minmax(0, 1fr); }
}
</style>
