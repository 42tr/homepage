<script setup>
import { nodes, relations } from '../lib/network.js';

import Leetcode from './Leetcode.vue';
import marks from '../assets/skill-marks.svg?url';
import university from '../assets/uestc.webp?url';
import asia from '../assets/asiainfo.svg?url';
import rich from '../assets/rich.webp?url';
import recall from '../assets/huawei.webp?url';
import avatar from '../assets/avatar.webp?url';
// https://www.airia.cn/assets/images/logo.png — the left 62 × 52 of the header lockup is the mark.
import office from '../assets/airia.png?url';

const marked = new Set([
    'wifi', 'esp32', 'pi', 'qdrant', 'mcp',
    'vue', 'react', 'typescript', 'javascript', 'tailwindcss', 'nodejs',
    'postgres', 'mysql', 'tidb', 'doris', 'elasticsearch', 'kafka', 'redis',
    'docker', 'kubernetes', 'nginx', 'rust', 'python', 'java', 'c', 'go',
    'linux', 'prometheus', 'grafana', 'git', 'zed', 'nvim',
]);
const logos = { university, asia, rich, recall, office };
const affiliation = kind => kind === 'education' || kind === 'employment';
// The same nodes occupy four landscape rows or six portrait bands. An
// empty grid track after every row can expand for a caption without overlap.
const bands = Array.from({ length: 6 }, () => []);
for (const node of nodes) bands[Math.floor(node.compact[1] / 320)].push(node);
const position = ({ point: [x, y], compact: [u, v], id, color }) => ({
    '--brand': marked.has(id) ? color : undefined,
    '--row': 2 * Math.floor(y / 360) + 2, '--x': x / 12 + '%', '--y': (y % 360) / 3.6 + '%',
    // The final, shorter band stops just below the last tool.
    '--u': u / 3.2 + '%', '--v': (v % 320) / (v >= 1600 ? 2.2 : 3.2) + '%',
});
</script>

<template>
    <div class="atlas" role="group" aria-label="42tr 的个人图谱，方向键移动，回车选择，Esc 取消">
        <svg class="connections" aria-hidden="true">
            <g v-for="({from, to, kind, detail, overview}, i) in relations" :key="from + to"
               :data-edge="from + ' ' + to" :data-kind="kind" :data-info="detail" :data-overview="overview || undefined"
               :class="{ principal: affiliation(kind) }">
                <path />
                <path v-if="kind === 'practice' || kind === 'work' || (from === 'me' && kind !== 'expertise')" class="packet" pathLength="100" :style="{ animationDelay: (-i * .81) + 's' }"/>
            </g>
        </svg>
        <div class="band" v-for="(band, i) in bands" :key="i" :data-band="i">
            <button v-for="node in band" :key="node.id" type="button" class="node" :class="[node.kind, { featured: node.id === 'embedded', marked: marked.has(node.id) }]" :id="node.id"
                    :data-node="node.id" :data-label="node.name" :data-note="node.text" :data-group="node.parent"
                    :data-skill="node.kind === 'skill' ? node.id : undefined"
                    :data-category="node.kind === 'category' ? node.id : undefined"
                    :aria-label="node.period ? node.name + ' ' + node.period : marked.has(node.id) ? node.name : undefined"
                    :style="position(node)" disabled aria-pressed="false" aria-controls="graph-panel">
                <template v-if="node.kind === 'practice-hub'">
                    <Leetcode />
                    <span class="node-label">{{ node.name }}</span>
                </template>
                <template v-else>
                    <svg v-if="node.kind === 'person' || node.id === 'embedded' || node.id === 'assistant'" class="dial" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" aria-hidden="true">
                        <circle r="86" stroke-opacity=".26" stroke-dasharray="1 5"/>
                        <circle r="73" stroke-opacity=".28"/>
                        <circle r="58" stroke-opacity=".44" stroke-dasharray="1 5" stroke-width="5"/>
                        <circle r="44" stroke-opacity=".45"/>
                        <circle r="43" class="bezel" stroke-width="2.5" stroke-dasharray="36 18 5 21 18 37"/>
                    </svg>
                    <span class="marker">
                        <component v-if="node.icon" :is="node.icon" aria-hidden="true" />
                        <svg v-else-if="marked.has(node.id)" aria-hidden="true" fill="currentColor"><use :href="marks + '#' + node.id" /></svg>
                        <img v-if="node.period" :id="node.id === 'university' ? 'journey' : undefined" :src="logos[node.id]" alt="" width="36" height="36">
                        <img v-if="node.kind === 'person'" :src="avatar" alt="" width="256" height="256">
                    </span>
                    <span class="node-label">{{ node.name }}<small v-if="node.period">{{ node.period }}</small></span>
                </template>
            </button>
        </div>
        <slot />
    </div>
</template>

<style scoped>
.atlas {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: 100%;
    grid-template-rows: auto clamp(315px, 24vw, 368px) auto clamp(350px, 27vw, 406px) auto
        clamp(268px, 21vw, 326px) auto clamp(242px, 20vw, 302px) auto;
    --cyan: #7de5d9;
    --amber: #ff904d;
    background: radial-gradient(ellipse 50% 13% at 50% 13%, #ff722315, transparent),
        radial-gradient(ellipse 48% 23% at 48% 45%, #23766c21, transparent);
}
.band { display: contents; }
#journey { scroll-margin-top: 90px; }
.connections, .atlas::before {
    pointer-events: none;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
}
.atlas::before {
    z-index: -2;
    inset: -8% -6%;
    width: 112%;
    height: 116%;
    mask-image: radial-gradient(ellipse, black 37%, transparent 76%);
}
.atlas::before { content: ""; background: radial-gradient(#729ba22e .8px, transparent 1px) center / 18px 18px; }
.connections { fill: none; overflow: visible; }
.connections path { transition-property: none; }
[data-edge] { stroke: var(--cyan); stroke-width: 1; opacity: 0; }
[data-overview] { opacity: .54; stroke-width: 1.15; }
[data-kind="tech"] { stroke: #81cfff; stroke-dasharray: 4 3; }
[data-kind="practice"] { stroke: var(--amber); stroke-width: 1.4; }
[data-kind="practice"][data-overview] { opacity: .74; }
[data-edge]:is([data-kind="activity"], [data-kind="credential"], [data-kind="achievement"], [data-kind="topic"]) { stroke: #f5b398; stroke-dasharray: 2 4; }
[data-overview]:is([data-kind="activity"], [data-kind="credential"], [data-kind="achievement"], [data-kind="topic"]) { opacity: .82; stroke-width: 1.45; }
[data-edge]:is([data-kind="work"],[data-kind="domain"]) { stroke: var(--amber); stroke-width: 1.5; opacity: .72; }
[data-edge].principal { stroke: #ffd399; stroke-width: 1.85; opacity: .93; }
[data-edge][data-kind="education"] { stroke: var(--cyan); }
[data-kind="employment"][data-edge$=" office"] { stroke: #8ddfff; }
.packet { display: none; }
:is(.selected,.previewing) [data-edge]:not(.lit,.peek) { opacity: 0; }
.previewing [data-edge].peek { opacity: .86; stroke-width: 1.8; }
.selected [data-edge].lit { opacity: 1; stroke-width: 2; }
.selected [data-edge].remote.lit { opacity: .68; stroke-width: 1.4; }
[data-kind="expertise"] { stroke: #56dace; stroke-width: 2.3; opacity: .9; }
.selected [data-kind="expertise"].lit.remote, .previewing [data-kind="expertise"].peek {
    stroke: #93fff1;
    stroke-width: 2.7;
    opacity: 1;
    filter: drop-shadow(0 0 3px #33c9c634);
}
.selected [data-kind="category"].lit { stroke: #cee4ee; stroke-dasharray: 2 4; }
.node {
    --ink: var(--cyan);
    scroll-margin: 66px 0;
    position: absolute;
    grid-column: 1 / -1;
    grid-row: var(--row) / span 1;
    left: var(--x);
    top: var(--y);
    transform: translate(-50%, -50%);
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    background: none;
    color: var(--ink);
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
}
.node:disabled { cursor: auto; opacity: 1; }
.marker {
    display: grid;
    place-items: center;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 8px currentColor;
}
.node-label {
    position: absolute;
    top: calc(50% + 6px);
    white-space: nowrap;
    padding: 2px 4px;
    font: 500 13px/1.4 var(--mono);
    border-radius: 4px;
    color: #c4d3d2;
    background: #10141695;
    text-shadow: 0 0 7px black;
}
.marked {
    --ink: color-mix(in srgb, var(--brand, #8ddfff) 45%, #c4f5ec);
    --mark: 24px;
}
.marked .marker {
    width: var(--mark);
    height: var(--mark);
    background: #101517;
    box-shadow: 0 0 0 4px #101517;
}
.marked .node-label {
    display: none;
    pointer-events: none;
    inset: var(--tip-y) auto auto var(--tip-x);
    padding: 3px 7px;
    color: #f4fffc;
    background: #111c20;
    border: 1px solid color-mix(in srgb, var(--ink) 54%, transparent);
    box-shadow: 0 3px 12px #0009;
    font: 600 13px/1.25 var(--mono);
}
.marked.show-name { z-index: 2; opacity: 1; }
.marked.show-name .node-label { display: block; }
@media (scripting: none) {
    .marked .node-label { display: block; inset: calc(50% + 6px) auto auto; padding: 1px; border: none; font-size: 11px; }
    .marked .marker { width: 6px; height: 6px; background: currentColor; }
    .marked .marker svg { display: none; }
}
.marked.show-name .marker { filter: brightness(1.18); }
#docker, #java, #rust, #go, #mysql, #react, #vue, #python { --mark: 28px; }
#javascript, #typescript, #tidb, #nvim { --mark: 21px; }
.category { --size: 38px; }
.note { --size: 19px; --ink: #ffc689; }
.award { --size: 20px; --ink: #d5bced; }
.milestone { --size: 54px; --ink: #ffdfa2; }
.person { --size: clamp(98px, 9vw, 136px); --ink: #ff964d; }
:is(.project,.featured) { --size: 52px; --ink: var(--amber); }
#embedded, #assistant { --size: 68px; }
.component { --ink: #ffb277; }
#qdrant { --ink: #fff; }
#postgres { --ink: #86c8ff; --mark: 28px; }
#redis { --ink: #ff7768; }
:is(.project,.featured,.person,#office)::before {
    content: "";
    position: absolute;
    pointer-events: none;
    background: radial-gradient(ellipse, currentColor, transparent 68%);
    width: calc(var(--size) * 4);
    height: calc(var(--size) * 3.6);
    opacity: .18;
    z-index: -1;
}
.dial { position: absolute; width: calc(var(--size) * 2.45); pointer-events: none; }
:is(.project,.featured,.category,.note,.award,.milestone,.person) .marker {
    position: absolute;
    width: var(--size);
    height: var(--size);
    background: #111619;
    box-shadow: none;
}
.marker svg { width: 100%; height: 100%; }
:is(.project,.featured,.category,.note,.award,.milestone,.person) .node-label {
    top: calc(50% + var(--size) / 2 + 4px);
    color: var(--ink);
    font: 600 14px/1.45 -apple-system, "PingFang SC", sans-serif;
}
.category:not(.featured) .marker {
    background: radial-gradient(circle, #153331, #0e1d20);
    box-shadow: 0 0 0 4px #0e1d20, 0 0 0 5px #66e7dc55, 0 0 22px #53e8cc40;
}
.category:not(.featured) .node-label {
    top: calc(50% + var(--size) / 2 + 7px);
    font-size: 16px;
    font-weight: 650;
}
:is(.project,.featured) .marker {
    border: 1px solid;
    background: radial-gradient(ellipse at center, #42250e, #22150c);
    box-shadow: 0 0 19px #fd751760, inset 0 0 13px #fc731d50;
}
:is(.project,.featured) .marker svg { width: 56%; }
:is(#crm,#nlp) .marker { box-shadow: 0 0 16px #fd751737; }
:is(#crm,#nlp)::before { display: none; }
:is(.project,.featured) .node-label { background: #1b1612; font-size: 16px; color: #ffb17b; }
:is(.project,.featured), .person, #office { width: var(--size); height: var(--size); }
.person .marker {
    border: 2px solid #ffb364;
    box-shadow: 0 0 14px #ffb96a85, 0 0 38px #ff6a2166;
}
.person .marker img { width: 100%; height: 100%; border-radius: 50%; }
.person .node-label {
    top: calc(100% - .75em);
    padding: .1em .55em .18em;
    border: 1px solid #ffac67;
    color: #fff4d9;
    background: #321b0d;
    font: 800 clamp(22px, 2vw, 30px)/1 var(--mono);
    letter-spacing: -.06em;
    border-radius: 100px;
    text-shadow: 0 0 10px #ff8f37;
}
.milestone .marker { background: #fffaed; box-shadow: 0 0 0 4px #1a1715, 0 0 0 5px #ffe59e66; }
.milestone img { width: 75%; height: 75%; object-fit: contain; }
.milestone .node-label { color: #f6eedf; top: calc(50% + var(--size)/2 + 8px); }
.milestone small { display: block; color: #edc789; font: 12px/1.5 var(--mono); }
#office { --size: 74px; --ink: #8ddfff; }
#office .marker {
    background: radial-gradient(circle at top, #143664, #0a142e 85%);
    border: 2px solid #aff1ff;
    box-shadow: 0 0 0 5px #102639, 0 0 0 6px #86e3ff77, 0 0 26px #4cbaff66;
}
#office img { width: 64%; height: auto; aspect-ratio: 62 / 52; object-fit: cover; object-position: left; }
#office .node-label { color: #d4f4ff; font-size: 16px; }
#office small { color: #93e5ff; }
.note .node-label, .award .node-label { font-weight: 500; font-size: 13px; }
.practice-hub { width: clamp(76px, 7vw, 102px); height: auto; aspect-ratio: 1; --ink: #ffc16d; }
.practice-hub .node-label { top: calc(100% + 1px); font-weight: 700; font-size: 15px; color: var(--ink); }
.node.dim { opacity: .34; }
.node.near .node-label { color: white; }
.node.near .marker { outline: 1px dashed var(--ink); outline-offset: 6px; }
.node:is(:focus-visible, [aria-pressed="true"]) { z-index: 1; }
.node[aria-pressed="true"]:not(.milestone) .marker { color: #fff; box-shadow: 0 0 0 2px var(--ink), 0 0 24px var(--ink); }
.node.marked[aria-pressed="true"] .marker {
    color: var(--ink);
    box-shadow: 0 0 0 5px #101517, 0 0 0 7px var(--ink), 0 0 24px var(--ink);
}
.node[aria-pressed="true"] .node-label { color: white; box-shadow: 0 0 0 1px var(--ink); }
.node:focus-visible { opacity: 1; }
@media (hover: hover) {
    .node:enabled:hover { opacity: 1; }
    .node:enabled:hover .node-label { color: white; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .node:enabled:hover .marker { transform: scale(1.12); }
    .person:enabled:hover .marker { transform: scale(1.05); }
}
/* Keep the captions in the gaps between spokes. */
:is(#infrastructure,#dsu) .node-label { top: auto; bottom: calc(50% + var(--size) / 2 + 7px); }
#rag .node-label { top: calc(50% + 10px); }
@media (min-width: 761px) {
    :is(#university,#asia,#recall) .node-label { top: auto; bottom: calc(50% + var(--size) / 2 + 7px); }
    :is(#pageindex,#exam,#nvidia,#patent) .node-label { top: auto; bottom: calc(50% + 16px); }
    :is(#wakenet,#tts,#llm) .node-label { top: auto; bottom: calc(50% + 6px); }
}
@media (min-width: 761px) and (max-width: 1100px) {
    .node-label { font-size: 11.5px; }
    .marked .node-label { font: 600 12px/1.25 system-ui; letter-spacing: -.025em; padding: 2px 4px; }
    .category:not(.featured) .node-label { font-size: 14px; }
    :is(.project,.featured) .node-label { font-size: 14px; }
    :is(.project,.featured) { --size: 46px; }
    #embedded, #assistant { --size: 56px; }
    #office { --size: 66px; }
    #office .node-label { font-size: 14px; }
    .milestone:not(#office) { --size: 46px; }
}
@media (max-width: 760px) {
    .atlas { display: flex; flex-direction: column; }
    .band { display: block; position: relative; height: clamp(285px, 67vw, 312px); }
    [data-band="0"] { height: clamp(450px, 106vw, 510px); }
    [data-band="1"] { height: clamp(211px, 50vw, 252px); }
    [data-band="2"], [data-band="3"] { height: 388px; }
    [data-band="4"] { height: 208px; }
    [data-band="5"] { height: clamp(196px, 42vw, 224px); }
    .node { left: var(--u); top: var(--v); scroll-margin: 30px 0 66px; }
    .node-label { font-size: 12px; padding-inline: 3px; }
    .marked .node-label { font-size: 12px; padding: 2px 4px; }
    :is(#llm,#tts) .node-label { top: auto; bottom: calc(50% + 6px); }
    #rag .node-label { left: 50%; }
    #ai .node-label { top: auto; bottom: calc(50% + var(--size) / 2 + 7px); }
    #asia .node-label { margin-left: -5px; }
    #recall .node-label { margin-left: 4px; }
    .category { --size: 36px; }
    :is(.project,.featured) { --size: 44px; }
    #embedded, #assistant { --size: 52px; }
    .category:not(.featured) .node-label { font-size: 14px; }
    :is(.project,.featured) .node-label { font-size: 13px; }
    .node.dim { opacity: .45; }
    :is(#university,#crm,#qa,#rich) .node-label { top: auto; bottom: calc(50% + var(--size) / 2 + 4px); }
    .person { --size: clamp(80px, 23vw, 100px); }
    .person .node-label { font-size: 19px; }
    .milestone { --size: 39px; }
    .milestone .node-label { font-size: 12px; top: calc(50% + 25px); }
    .milestone small { font-size: 10px; }
    #office { --size: 56px; }
    #office .node-label {
        top: auto;
        bottom: calc(100% + 7px);
        white-space: normal;
        width: calc(8em + 7px);
        font-size: 13px;
    }
    .note, .award { --size: 18px; }
    .note .node-label, .award .node-label { font-size: 12px; top: calc(50% + 10px); }
    #embedded .node-label { top: auto; bottom: calc(50% + var(--size)/2 + 4px); margin-left: -26px; }
    :is(#nvidia,#exam) .node-label { top: auto; bottom: calc(50% + 11px); }
    .practice-hub .node-label { font-size: 14px; }
    .practice-hub { width: 70px; }
}
@media (max-width: 359px) {
    #office .node-label { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
    /* Avoid creating short-lived transitions on every edge during a selection. */
    .atlas :deep(*) { transition-property: none; }
}
@media (prefers-reduced-motion: no-preference) {
    .node { transition: opacity .2s; }
    .marker { transition: transform .17s; }
    .running .person .bezel { transform-box: fill-box; transform-origin: center; animation: revolve 24s linear infinite; }
    .running:not(.selected,.previewing) :is(.project,.featured, #office)::before { animation: breathe 4.2s ease-in-out infinite alternate; }
    .running:not(.selected,.previewing) #office::before { animation-delay: -2s; }
    .running [aria-pressed="true"] .marker { animation: select .32s ease-out; }
    .running:not(.selected,.previewing) .principal .packet,
    .running .lit:not(.remote) .packet {
        display: inline;
        stroke: #fff3c5;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-dasharray: 1 99;
        animation: transmit 4.2s linear infinite;
    }
    @keyframes breathe { from { opacity: .1; transform: scale(.84); } to { opacity: .27; transform: scale(1.09); } }
    @keyframes select { 0% { scale: .9; } 55% { scale: 1.12; } 100% { scale: 1; } }
    @keyframes revolve { to { transform: rotate(1turn); } }
    @keyframes transmit { to { stroke-dashoffset: -100; } }
}
</style>
