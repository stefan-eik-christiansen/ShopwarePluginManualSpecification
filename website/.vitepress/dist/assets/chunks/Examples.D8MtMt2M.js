import{C as e,D as t,F as n,G as r,I as i,N as a,P as o,R as s,S as c,V as l,W as u,h as d,l as f,t as p,w as m}from"./framework.DGlkaKHY.js";var h=`# Pickup notice

Use this example extension to display a collection point on the cart page.

## Show a notice

1. Open **Pickup notice** and select the sales channel.
2. Enter a pickup location, for example **Service desk, ground floor**.
3. Enable **Show notice** and save.
4. Add a product to the cart in that sales channel. Check the notice below the items.

## Hide the notice

Disable **Show notice** and save. The location remains available for later use.
`,g=`{
    "specificationVersion": "0.1.0",
    "defaultLocale": "en-GB",
    "manuals": {
        "en-GB": {
            "entry": "en-GB/manual.md"
        }
    }
}
`,_=`# Einstellungen

| Feld | Wirkung |
| --- | --- |
| Abholort | Text unter den Warenkorbpositionen |
| Hinweis anzeigen | Blendet den Text im gewählten Verkaufskanal ein oder aus |

## Hinweis ausblenden

Deaktiviere **Hinweis anzeigen** und speichere die Einstellungen.
Der Abholort bleibt für die spätere Verwendung erhalten.

## Fehlerbehebung

Fehlt der Hinweis, vergleiche den gewählten Verkaufskanal mit der geöffneten
Storefront. Prüfe, ob der Warenkorb eine Position enthält und der Abholort ausgefüllt ist.

[Zurück zu den ersten Schritten](../manual.md#erste-schritte)
`,v=`# Abholhinweis

Die Beispielerweiterung zeigt unter den Warenkorbpositionen einen Abholort an.
Du kannst für jeden Verkaufskanal einen eigenen Hinweis hinterlegen.

## Erste Schritte

1. Öffne **Abholhinweis** und wähle den Verkaufskanal.
2. Gib einen Abholort ein, beispielsweise **Servicepunkt im Erdgeschoss**.
3. Aktiviere **Hinweis anzeigen** und speichere die Einstellungen.
4. Lege in diesem Verkaufskanal ein Produkt in den Warenkorb. Prüfe den Hinweis unter den Positionen.

[Hinweis konfigurieren](chapters/settings.md) oder
[Ursache für einen fehlenden Hinweis prüfen](chapters/settings.md#fehlerbehebung).
`,y=`# Settings

| Field | Effect |
| --- | --- |
| Pickup location | Text customers see below the cart items |
| Show notice | Shows or hides the text in the selected sales channel |

## Hide the notice

Disable **Show notice** and save. The location remains available for later use.

## Troubleshooting

If the notice is missing, compare the selected sales channel with the storefront
you opened. Check that the cart contains an item and the location is filled in.

[Back to getting started](../manual.md#getting-started)
`,b=`# Pickup notice

The example extension displays a pickup location below the cart items.
Each sales channel can have its own notice.

## Getting started

1. Open **Pickup notice** and select the sales channel.
2. Enter a pickup location, for example **Service desk, ground floor**.
3. Enable **Show notice** and save.
4. Add a product to the cart in that sales channel. Check the notice below the items.

[Configure the notice](chapters/settings.md) or
[check why a notice is missing](chapters/settings.md#troubleshooting).
`,x=`{
    "$schema": "https://stefan-eik-christiansen.github.io/ShopwarePluginManualSpecification/schema/0.1.0/manual.schema.json",
    "specificationVersion": "0.1.0",
    "defaultLocale": "de-DE",
    "fallbackLocales": [
        "en-GB"
    ],
    "manuals": {
        "de-DE": {
            "title": "Abholhinweis",
            "entry": "de-DE/manual.md",
            "chapters": [
                {
                    "id": "start",
                    "title": "Erste Schritte",
                    "entry": "de-DE/manual.md",
                    "anchor": "erste-schritte"
                },
                {
                    "id": "settings",
                    "title": "Einstellungen",
                    "entry": "de-DE/chapters/settings.md",
                    "children": [
                        {
                            "id": "hide",
                            "title": "Hinweis ausblenden",
                            "entry": "de-DE/chapters/settings.md",
                            "anchor": "hinweis-ausblenden"
                        },
                        {
                            "id": "troubleshooting",
                            "title": "Fehlerbehebung",
                            "entry": "de-DE/chapters/settings.md",
                            "anchor": "fehlerbehebung"
                        }
                    ]
                }
            ]
        },
        "en-GB": {
            "title": "Pickup notice",
            "entry": "en-GB/manual.md",
            "chapters": [
                {
                    "id": "start",
                    "title": "Getting started",
                    "entry": "en-GB/manual.md",
                    "anchor": "getting-started"
                },
                {
                    "id": "settings",
                    "title": "Settings",
                    "entry": "en-GB/chapters/settings.md",
                    "children": [
                        {
                            "id": "hide",
                            "title": "Hide the notice",
                            "entry": "en-GB/chapters/settings.md",
                            "anchor": "hide-the-notice"
                        },
                        {
                            "id": "troubleshooting",
                            "title": "Troubleshooting",
                            "entry": "en-GB/chapters/settings.md",
                            "anchor": "troubleshooting"
                        }
                    ]
                }
            ]
        }
    }
}
`,S={class:`samples`},C=[`id`],w={key:0},T={key:1},E={class:`files`},D=[`aria-pressed`,`onClick`],O={class:`source`},k={class:`tools`},A=[`onClick`],j={role:`status`},M=[`aria-label`],N=p({__name:`Examples`,setup(p){let{lang:N}=d(),P=e(()=>N.value===`de-DE`),F=Object.assign({"../../../examples/minimal/docs/en-GB/manual.md":h,"../../../examples/minimal/docs/manual.json":g,"../../../examples/multilingual/docs/de-DE/chapters/settings.md":_,"../../../examples/multilingual/docs/de-DE/manual.md":v,"../../../examples/multilingual/docs/en-GB/chapters/settings.md":y,"../../../examples/multilingual/docs/en-GB/manual.md":b,"../../../examples/multilingual/docs/manual.json":x}),I=[`minimal`,`multilingual`].map(e=>{let t=`../../../examples/`+e+`/docs/`,n=Object.fromEntries(Object.entries(F).filter(([e])=>e.startsWith(t)).map(([e,n])=>[e.slice(t.length),n])),r=JSON.parse(n[`manual.json`]);return{name:e,files:n,paths:[`manual.json`,...Object.keys(n).filter(e=>e.endsWith(`.md`)).sort((e,t)=>e.split(`/`).length-t.split(`/`).length||e.localeCompare(t,`en`))],manifest:r}}),L=l({minimal:`manual.json`,multilingual:`manual.json`}),R=l({}),z=f();function B(){let[e,t]=z.hash.slice(1).split(`--`),n=I.find(t=>t.name===e);if(!n||!t)return;let r=n.paths.find(e=>e===t||encodeURIComponent(e)===t);r&&(L[e]=r,R[e]=``,a(()=>document.getElementById(e)?.scrollIntoView()))}o(B),s(()=>z.hash,B);async function V(e){let t=L[e.name];try{await navigator.clipboard.writeText(e.files[t]),R[e.name]=P.value?`Kopiert`:`Copied`}catch{R[e.name]=P.value?`Bitte manuell kopieren`:`Please copy manually`}}return(e,a)=>(n(),t(`div`,S,[m(`h1`,null,r(P.value?`Beispiele`:`Examples`),1),m(`p`,null,r(P.value?`Ein Abholhinweis im Warenkorb, zwei Varianten der Anleitung. Wähle eine Datei aus, um ihren Quelltext zu lesen.`:`One pickup notice in the cart, two ways to document it. Select a file to read its source.`),1),(n(!0),t(c,null,i(u(I),e=>(n(),t(`section`,{id:e.name,key:e.name},[m(`h2`,null,r(e.name===`minimal`?P.value?`01 / Minimalbeispiel`:`01 / Minimal example`:P.value?`02 / Mehrsprachige Anleitung`:`02 / Multilingual manual`),1),e.name===`minimal`?(n(),t(`p`,w,r(P.value?`Eine englische Anleitung und das Manifest, das auf sie verweist.`:`A single English manual and the manifest that points to it.`),1)):(n(),t(`p`,T,r(P.value?`Deutsch und Englisch mit eigenen Kapiteln und Sprungmarken. Die Reihenfolge für den Sprachrückfall steht im Manifest.`:`German and English with separate chapters and anchors. The manifest defines the language fallback order.`),1)),m(`div`,E,[m(`div`,null,[m(`strong`,null,r(e.name)+`/docs/`,1),(n(!0),t(c,null,i(e.paths,i=>(n(),t(`button`,{key:i,"aria-pressed":L[e.name]===i,onClick:t=>{L[e.name]=i,R[e.name]=``}},r(i),9,D))),128))]),m(`div`,O,[m(`div`,k,[m(`span`,null,r(L[e.name]),1),m(`button`,{onClick:t=>V(e)},r(P.value?`Kopieren`:`Copy`),9,A)]),m(`span`,j,r(R[e.name]),1),m(`pre`,{tabindex:`0`,"aria-label":L[e.name]},[m(`code`,null,r(e.files[L[e.name]]),1)],8,M)])])],8,C))),128))]))}},[[`__scopeId`,`data-v-a04b2d87`]]);export{N as t};