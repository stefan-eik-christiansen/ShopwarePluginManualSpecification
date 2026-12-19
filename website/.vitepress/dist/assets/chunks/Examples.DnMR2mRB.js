import{A as e,F as t,I as n,P as r,b as i,h as a,j as o,t as s,w as c,x as l,y as u}from"./framework.BcqCggs4.js";var d=`# Pickup notice

Use this example extension to display a collection point on the cart page.

## Show a notice

1. Open **Pickup notice** and select the sales channel.
2. Enter a pickup location, for example **Service desk, ground floor**.
3. Enable **Show notice** and save.
4. Add a product to the cart in that sales channel. Check the notice below the items.

## Hide the notice

Disable **Show notice** and save. The location remains available for later use.
`,f=`{
    "specificationVersion": "0.1.0",
    "defaultLocale": "en-GB",
    "manuals": {
        "en-GB": {
            "entry": "en-GB/manual.md"
        }
    }
}
`,p=`# Einstellungen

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
`,m=`# Abholhinweis

Die Beispielerweiterung zeigt unter den Warenkorbpositionen einen Abholort an.
Du kannst für jeden Verkaufskanal einen eigenen Hinweis hinterlegen.

## Erste Schritte

1. Öffne **Abholhinweis** und wähle den Verkaufskanal.
2. Gib einen Abholort ein, beispielsweise **Servicepunkt im Erdgeschoss**.
3. Aktiviere **Hinweis anzeigen** und speichere die Einstellungen.
4. Lege in diesem Verkaufskanal ein Produkt in den Warenkorb. Prüfe den Hinweis unter den Positionen.

[Hinweis konfigurieren](chapters/settings.md) oder
[Ursache für einen fehlenden Hinweis prüfen](chapters/settings.md#fehlerbehebung).
`,h=`# Settings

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
`,g=`# Pickup notice

The example extension displays a pickup location below the cart items.
Each sales channel can have its own notice.

## Getting started

1. Open **Pickup notice** and select the sales channel.
2. Enter a pickup location, for example **Service desk, ground floor**.
3. Enable **Show notice** and save.
4. Add a product to the cart in that sales channel. Check the notice below the items.

[Configure the notice](chapters/settings.md) or
[check why a notice is missing](chapters/settings.md#troubleshooting).
`,_=`{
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
`,v={class:`samples`},y=[`id`],b={key:0},x={key:1},S={class:`files`},C=[`aria-pressed`,`onClick`],w={class:`source`},T={class:`tools`},E=[`onClick`],D={role:`status`},O=[`aria-label`],k=s({__name:`Examples`,setup(s){let{lang:k}=a(),A=i(()=>k.value===`de-DE`),j=Object.assign({"../../../examples/minimal/docs/en-GB/manual.md":d,"../../../examples/minimal/docs/manual.json":f,"../../../examples/multilingual/docs/de-DE/chapters/settings.md":p,"../../../examples/multilingual/docs/de-DE/manual.md":m,"../../../examples/multilingual/docs/en-GB/chapters/settings.md":h,"../../../examples/multilingual/docs/en-GB/manual.md":g,"../../../examples/multilingual/docs/manual.json":_}),M=[`minimal`,`multilingual`].map(e=>{let t=`../../../examples/`+e+`/docs/`,n=Object.fromEntries(Object.entries(j).filter(([e])=>e.startsWith(t)).map(([e,n])=>[e.slice(t.length),n])),r=JSON.parse(n[`manual.json`]);return{name:e,files:n,paths:[`manual.json`,...Object.keys(n).filter(e=>e.endsWith(`.md`)).sort((e,t)=>e.split(`/`).length-t.split(`/`).length||e.localeCompare(t,`en`))],manifest:r}}),N=r({minimal:`manual.json`,multilingual:`manual.json`}),P=r({});async function F(e){let t=N[e.name];try{await navigator.clipboard.writeText(e.files[t]),P[e.name]=A.value?`Kopiert`:`Copied`}catch{P[e.name]=A.value?`Bitte manuell kopieren`:`Please copy manually`}}return(r,i)=>(e(),c(`div`,v,[l(`h1`,null,n(A.value?`Beispiele`:`Examples`),1),l(`p`,null,n(A.value?`Ein Abholhinweis im Warenkorb, zwei Varianten der Anleitung. Wähle eine Datei aus, um ihren Quelltext zu lesen.`:`One pickup notice in the cart, two ways to document it. Select a file to read its source.`),1),(e(!0),c(u,null,o(t(M),t=>(e(),c(`section`,{id:t.name,key:t.name},[l(`h2`,null,n(t.name===`minimal`?A.value?`01 / Minimalbeispiel`:`01 / Minimal example`:A.value?`02 / Mehrsprachige Anleitung`:`02 / Multilingual manual`),1),t.name===`minimal`?(e(),c(`p`,b,n(A.value?`Eine englische Anleitung und das Manifest, das auf sie verweist.`:`A single English manual and the manifest that points to it.`),1)):(e(),c(`p`,x,n(A.value?`Deutsch und Englisch mit eigenen Kapiteln und Sprungmarken. Die Reihenfolge für den Sprachrückfall steht im Manifest.`:`German and English with separate chapters and anchors. The manifest defines the language fallback order.`),1)),l(`div`,S,[l(`div`,null,[l(`strong`,null,n(t.name)+`/docs/`,1),(e(!0),c(u,null,o(t.paths,r=>(e(),c(`button`,{key:r,"aria-pressed":N[t.name]===r,onClick:e=>{N[t.name]=r,P[t.name]=``}},n(r),9,C))),128))]),l(`div`,w,[l(`div`,T,[l(`span`,null,n(N[t.name]),1),l(`button`,{onClick:e=>F(t)},n(A.value?`Kopieren`:`Copy`),9,E)]),l(`span`,D,n(P[t.name]),1),l(`pre`,{tabindex:`0`,"aria-label":N[t.name]},[l(`code`,null,n(t.files[N[t.name]]),1)],8,O)])])],8,y))),128))]))}},[[`__scopeId`,`data-v-2d7cb6f8`]]);export{k as t};