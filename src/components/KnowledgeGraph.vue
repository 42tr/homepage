<script setup>
import SkillGraph from './SkillGraph.vue';
import Leetcode from './Leetcode.vue';
import NvidiaCertificate from './NvidiaCertificate.vue';
import SoftExam from './SoftExam.vue';
import Patent from './Patent.vue';
import { nodes, practice } from '../lib/network.js';
const articles = nodes.filter(node => node.article);
</script>

<template>
    <div class="knowledge" id="skill-details">
        <SkillGraph>
            <div id="graph-panel" class="insight" aria-live="polite" hidden>
                <div class="readout">
                    <div class="lead">
                        <div class="node-heading">
                            <span class="badge" aria-hidden="true"></span>
                            <strong></strong>
                            <span class="period"></span>
                        </div>
                        <a v-for="item in articles" :key="item.id" :data-article="item.id" :href="item.article"
                           target="_blank" rel="noopener noreferrer" hidden>{{ item.read || '阅读全文' }} ↗</a>
                    </div>
                    <div class="fact"></div>
                    <div data-article="exam" hidden><SoftExam /></div>
                    <div class="resources">
                        <span data-article="patent" hidden><Patent /></span>
                        <span data-article="nvidia" hidden><NvidiaCertificate /></span>
                        <span data-article="leetcode" hidden><Leetcode details /></span>
                        <a v-for="[from, to, detail, href] in practice" :key="from + to" :data-source="from + ' ' + to"
                           :href="href" target="_blank" rel="noopener noreferrer" :title="detail" hidden></a>
                    </div>
                    <nav class="related" aria-label="关联节点"></nav>
                    <button type="button" class="close-detail" aria-label="关闭节点详情" title="关闭 (Esc)">
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                            <path d="m4 4 12 12M16 4 4 16"/>
                        </svg>
                    </button>
                </div>
            </div>
        </SkillGraph>
    </div>
</template>

<style scoped>
.knowledge { position: relative; scroll-margin-top: 18px; }
.insight {
    --width: min(var(--limit, 654px), 100% - 32px);
    --edge: clamp(16px, var(--pin) - var(--width) / 2, 100% - var(--width) - 16px);
    --hairline: color-mix(in srgb, var(--accent) 55%, transparent);
    grid-column: 1;
    position: relative;
    padding-block: 18px;
    color: #e1dddb;
    font-size: 14px;
    line-height: 1.6;
}
.insight[data-for="me"] { --limit: 760px; }
.insight:not(:has(.related a:nth-child(4))) { --limit: 460px; }
.insight[data-above] { order: -1; }
.insight [hidden], .insight :empty:is(.period, .fact, .related) { display: none; }
.readout {
    box-sizing: border-box;
    position: relative;
    margin-left: var(--edge);
    width: var(--width);
    padding: 16px 16px 8px;
    background: linear-gradient(115deg, color-mix(in srgb, var(--accent) 7%, transparent), transparent 80%);
}
.insight::before, .insight::after {
    content: '';
    position: absolute;
    z-index: 1;
    pointer-events: none;
    top: 18px;
}
.insight::before {
    width: var(--width);
    left: var(--edge);
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--hairline) 15% 85%, transparent);
}
.insight::after {
    left: clamp(22px, var(--pin), 100% - 22px);
    width: 6px;
    height: 6px;
    transform: translate(-50%, -50%);
    background: var(--accent);
    border-radius: 50%;
    box-shadow: 0 0 10px 2px var(--hairline);
}
.insight[data-above]::before, .insight[data-above]::after { top: calc(100% - 18px); }
.lead, .node-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 3px 12px; }
.lead { min-height: 44px; padding-right: 38px; justify-content: space-between; }
.lead a { font-size: 14px; }
.node-heading { flex: 1 0 auto; max-width: 100%; }
.badge {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    color: var(--accent);
    flex-shrink: 0;
    border-radius: 50%;
    background: #12171b;
    box-shadow: 0 0 0 1px var(--hairline);
}
.badge :deep(svg) { width: 65%; height: 65%; }
.badge :deep(img) { width: 76%; height: 76%; object-fit: contain; }
.badge:has(img) { background: #fcfaf2; }
[data-for="office"] .badge { background: #0a1e40; }
[data-for="office"] .badge :deep(img) { width: 65%; height: auto; aspect-ratio: 62 / 52; object-fit: cover; object-position: left; }
[data-for="me"] .badge :deep(img) { width: 100%; height: 100%; border-radius: 50%; }
.node-heading strong { font-size: 20px; line-height: 1.35; color: #fff7ef; text-wrap: balance; flex: 0 1 auto; }
.period { color: var(--accent); font: 12px var(--mono); }
.fact { margin: 4px 0 10px; color: #d9dddf; text-wrap: pretty; }
.insight .resources, .insight .related { display: flex; gap: 0 18px; flex-wrap: wrap; align-items: center; }
.insight .related:not(:empty) { margin-top: 4px; border-top: 1px solid #ffffff14; }
.insight :deep(a:not([hidden])) {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: #8ae1d7;
    white-space: nowrap;
}
.insight .related :deep([data-jump="me"]),
.insight[data-for="me"] :deep([data-affiliation]),
.insight :is(.resources,.lead) :deep(a:not([hidden])) { color: #ffb07a; }
.insight .lead a:not([hidden]) { font-weight: 600; }
.insight .resources:not(:has([data-article]:not([hidden]), [data-source]:not([hidden]))) { display: none; }
.insight .resources [data-source]:not([hidden]) { color: #e1cdbd; font-size: 13px; }
.insight :deep(a:hover) { text-decoration: underline; text-underline-offset: 4px; }
.close-detail:hover { color: white; }
.insight span[data-article]:not([hidden]) { display: contents; }
.close-detail {
    position: absolute;
    top: 14px;
    right: 0;
    width: 44px;
    height: 44px;
    cursor: pointer;
    padding: 12px;
    background: none;
    border: 0;
    color: #c6ccce;
}
@media (max-width: 760px) {
    .insight { font-size: 13px; padding-block: 14px; }
    .readout { padding: 13px 6px 4px; }
    .insight::before, .insight::after { top: 14px; }
    .insight[data-above]::before, .insight[data-above]::after { top: calc(100% - 14px); }
    .lead { gap: 0 6px; }
    .lead a { font-size: 13px; }
    .node-heading { display: grid; grid-template-columns: auto 1fr; gap: 3px 9px; }
    [data-for="office"] .lead { display: grid; grid-template-columns: auto 1fr auto; }
    [data-for="office"] .node-heading { display: contents; }
    [data-for="office"] .node-heading strong { word-break: keep-all; grid-column: 2 / -1; }
    .fact { margin-block: 7px 10px; }
    .badge { width: 32px; height: 32px; }
    .node-heading strong { font-size: 17px; }
    .period { grid-column: 2; }
    .close-detail { top: 13px; }
    .insight :deep([data-article="nvidia"] img) { width: min(76px, 19vw); }
    .insight :deep([data-article="nvidia"] a) { gap: 8px; }
    /* Swap only the two neighboring flex items. Tab still enters details after the node. */
    .insight[data-above] { order: 0; }
    .knowledge :deep(.band:has(+ .insight[data-above])) { order: 1; }
    .knowledge :deep(.insight[data-above] ~ .band) { order: 2; }
    .insight .resources, .insight .related { column-gap: 12px; }
    .insight :deep(.ranking) { line-height: 1.9; }
    .insight :deep([data-article="exam"] p) { word-break: keep-all; text-wrap: pretty; }
}
@media (max-width: 375px) {
    [data-for="me"] .related { column-gap: 6px; font-size: 12px; }
}
@media (prefers-reduced-motion: no-preference) {
    .readout { animation: reveal .18s ease-out; }
    @keyframes reveal { from { opacity: .4; } }
}
</style>
