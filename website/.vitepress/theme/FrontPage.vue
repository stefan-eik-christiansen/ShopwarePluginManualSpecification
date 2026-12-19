<script setup>
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

const { lang } = useData();
const de = computed(() => lang.value === 'de-DE');
const repo = 'https://github.com/stefan-eik-christiansen/ShopwarePluginManualSpecification';
const local = slug => withBase((de.value ? '/de/' : '/') + slug + '.html');
const sections = computed(() => [
    [de.value ? 'Manifest' : 'Manifesto', local('manifesto')],
    [de.value ? 'Spezifikation' : 'Specification', local('specification')],
    [de.value ? 'Beispiele' : 'Examples', repo + '/tree/main/examples'],
    ['Roadmap', local('roadmap')],
    ['Changelog', local('changelog')],
    [de.value ? 'Mitwirken' : 'Contributing', local('contributing')],
    [de.value ? 'Referenzimplementierung' : 'Reference implementation', repo.replace(/Specification$/, '')],
]);
</script>

<template>
    <div class="strip">
        <span><i></i> Independent Draft</span>
        <span>v0.1.0</span>
    </div>
    <section class="hero">
        <div>
            <h1 v-if="de">Jedes Plugin<br>verdient eine<br>Anleitung<span>.</span></h1>
            <h1 v-else>Every plugin<br>deserves a<br>manual<span>.</span></h1>
            <p>{{ de ? 'Und jeder Benutzer verdient es, sie zu finden.' : 'And every user deserves to find it.' }}</p>
            <div class="actions">
                <a class="primary" :href="sections[1][1]">{{ de ? 'Spezifikation lesen' : 'Read the specification' }} <b>↗</b></a>
                <a :href="repo">GitHub <b>↗</b></a>
            </div>
        </div>
        <figure aria-hidden="true">
            <svg viewBox="0 0 480 404" fill="none">
                <path v-for="x in [10,470]" :key="x" :d="'M'+x+' 0v20m-10-10h20M'+x+' 384v20m-10-10h20'" stroke="currentColor"/>
                <path d="M240 0v404M0 202h480" stroke="currentColor" stroke-dasharray="2 6" opacity=".38"/>
                <g v-for="side in [-1,1]" :key="side" :transform="'translate(240 0) scale('+side+' 1)'">
                    <path d="M0 155L212 102V324L0 378Z" fill="currentColor"/>
                    <path v-for="n in 12" :key="n"
                        :d="'M0 158 Q'+ (70-n*2)+' '+(118-n*6)+' '+(207-n*5)+' '+(104-n*6)+'v214 Q'+(70-n*2)+' '+(332-n*6)+' 0 372Z'"
                        :fill="side===1 ? 'var(--signal)' : 'var(--paper)'" stroke="currentColor" stroke-width="2.4"/>
                    <g v-if="side===-1" stroke="currentColor" stroke-width="3">
                        <path v-for="n in 10" :key="n" :d="'M25 '+(144+n*13)+' Q68 '+(73+n*13)+' 124 '+(70+n*13)"/>
                    </g>
                </g>
            </svg>
        </figure>
    </section>
    <section class="intro">
        <h2>{{ de ? 'Der Standard' : 'The standard' }}</h2>
        <p>{{ de ? 'Mit jeder Erweiterung kommt die passende Anleitung. Direkt in der Shopware Administration, in deiner Sprache und unabhängig von externen Diensten.' : 'Every extension ships with a manual that matches the installed version. Read it in your language, right in the Shopware Administration, without relying on external services.' }}</p>
    </section>
    <section class="index">
        <h2>{{ de ? 'Projekt' : 'Project' }}</h2>
        <div>
            <a v-for="([title, url], index) in sections" :key="title" :href="url">
                <small>0{{ index + 1 }}</small>{{ title }}<b>↗</b>
            </a>
        </div>
    </section>
</template>
