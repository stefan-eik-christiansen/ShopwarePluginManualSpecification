<script setup>
import { computed, ref, shallowRef } from 'vue';
import { withBase } from 'vitepress';

const props = defineProps({ de: Boolean });
const root = withBase(props.de ? '/de/' : '/');
const label = props.de ? 'Suchen' : 'Search';
const dialog = ref();
const field = ref();
const query = ref('');
const rows = shallowRef();
const failed = ref(false);
const limit = ref(12);
const normalize = text => text.toLowerCase().replaceAll('ß', 'ss').normalize('NFD').replace(/\p{M}/gu, '');

async function open() {
    dialog.value.showModal();
    field.value.focus();
    field.value.select();
    if (rows.value) return;
    failed.value = false;
    try {
        const response = await fetch(root + 'search.json');
        if (!response.ok) throw Error();
        rows.value = (await response.json()).map(([url, title, section, text]) => ({
            url, title, section, text,
            key: normalize(section || title),
            body: normalize([title, section, text].join(' ')),
        }));
    } catch {
        failed.value = true;
    }
}

const results = computed(() => {
    const q = normalize(query.value.trim());
    if (!q || !rows.value) return [];
    const words = q.split(/\s+/);
    const score = row => row.key === q ? 0 : row.key.startsWith(q) ? 1 : row.key.includes(q) ? 2 : 3;
    return rows.value.filter(row => words.every(word => row.body.includes(word)))
        .sort((a, b) => score(a) - score(b));
});
function snippet(text) {
    const start = Math.max(0, normalize(text).indexOf(normalize(query.value.trim()).split(/\s+/)[0]) - 45);
    return (start ? '…' : '') + text.slice(start, start + 165) + (text.length > start + 165 ? '…' : '');
}
</script>

<template>
    <button class="find" :aria-label="label" aria-haspopup="dialog" @click="open">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/>
        </svg>
    </button>
    <dialog ref="dialog" @keydown.esc.prevent="dialog.close()" :aria-label="label" @click.self="dialog.close()">
        <div class="panel">
            <div class="bar">
                <input ref="field" v-model="query" type="search" :aria-label="label" maxlength="160"
                    :placeholder="de ? 'Suchbegriff oder ID' : 'Search term or ID'" @input="limit = 12"
                    @keydown.enter.prevent="dialog.querySelector('a')?.click()">
                <button :aria-label="de ? 'Schließen' : 'Close'" @click="dialog.close()">×</button>
            </div>
            <p role="status">
                <template v-if="failed">{{ de ? 'Suchindex fehlt. Bitte die gebaute Vorschau öffnen.' : 'Search index unavailable. Open the built preview.' }}</template>
                <template v-else-if="!rows">{{ de ? 'Index wird geladen …' : 'Loading index…' }}</template>
                <template v-else-if="!query.trim()">{{ de ? 'Zum Beispiel' : 'Try' }} fallbackLocales, SPM-CON-001</template>
                <template v-else>{{ results.length }} {{ de ? 'Treffer' : 'results' }}</template>
            </p>
            <a v-for="row in results.slice(0, limit)" :key="row.url" :href="root + row.url" @click="dialog.close()">
                <small v-if="row.section">{{ row.title }}</small>
                <strong>{{ row.section || row.title }}</strong>
                <span>{{ snippet(row.text) }}</span>
            </a>
            <button v-if="results.length > limit" @click="limit += 12">{{ de ? 'Weitere Treffer' : 'Show more' }}</button>
        </div>
    </dialog>
</template>

<style scoped>
.find { margin: 0; padding: 5px; }
dialog { background: var(--paper); border: 1px solid; color: var(--ink); max-height: 80dvh; padding: 0; width: min(94vw, 720px); }
dialog::backdrop { background: #1119; }
.panel { padding: clamp(14px, 3vw, 32px); }
.bar { align-items: center; display: flex; }
.bar button { font-size: 30px; margin: 0; }
input { background: transparent; border: 0; border-bottom: 2px solid; color: inherit; flex: 1; font: 550 clamp(17px, 3vw, 28px) 'Instrument Sans Variable', sans-serif; min-width: 0; padding: 10px 0; }
p { color: var(--muted); margin: 18px 0; }
.panel a { border-top: 1px solid var(--line); display: block; font: 16px/1.45 'Instrument Sans Variable', sans-serif; overflow-wrap: anywhere; padding: 16px 0; }
.panel a:hover { text-decoration: none; }
.panel a:hover strong { text-decoration: underline 2px var(--signal); }
.panel strong { display: block; font-size: 21px; margin: 4px 0; }
@media (max-width: 480px) {
    .find { padding: 2px; }
    .find + dialog + button { padding: 2px; }
}
</style>
