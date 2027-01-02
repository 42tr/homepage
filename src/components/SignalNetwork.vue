<script setup>
import { nodes } from '../lib/network.js';

// Use the same labels, artwork and IDs as the corresponding graph nodes.
const signals = [
    { id: 'assistant', preview: 'AI Assistant', x: 38, y: 71 },
    { id: 'qa', preview: 'Knowledge Q&A', x: 555, y: 115 },
    { id: 'embedded', preview: 'Embedded', x: 12, y: 287 },
    { id: 'leetcode', preview: 'LeetCode', x: 559, y: 321 },
].map(signal => {
    const { name, icon } = nodes.find(node => node.id === signal.id);
    return { ...signal, label: name, icon };
});

// These paths run behind the case. Their endpoints match the four clickable signals.
const traces = [
    'M38 71 Q178 -40 330 44 T555 115',
    'M38 71 C-61 136 -53 242 12 287 Q90 331 183 280',
    'M555 115 Q664 136 616 231 T559 321 L464 297',
    'M12 287 Q75 440 269 379 Q430 316 559 321',
];
const junctions = [
    [138, 19], [72, 148], [-26, 179], [10, 226], [104, 346], [164, 403], [-54, 109], [-57, 260],
    [465, 30], [592, 64], [635, 174], [601, 252], [512, 382], [608, 359],
];
</script>

<template>
    <div class="signals">
        <svg class="network" viewBox="-108 -48 816 496" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs>
                <radialGradient id="flare">
                    <stop stop-color="currentColor" stop-opacity=".8"/>
                    <stop offset=".25" stop-color="currentColor" stop-opacity=".28"/>
                    <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <g stroke="currentColor" stroke-width="1.1">
                <path opacity=".4" d="M-54 109 -26 179 -57 260 -24 350 104 346M-57 260 10 226M-104 184 -54 109 38 71 138 19 72 148 -26 179 10 226 38 71 200 126 12 287 104 346 164 403 196 291M-26 179 -57 260 12 287 10 226 104 346 26 384M-26 179 38 71M138 19 228 59M465 30 592 64 555 115 635 174 601 252 559 321 512 382 406 372M465 30 555 115 487 176 601 252 692 225 635 174 592 64M635 174 559 321 608 359 512 382M512 382 601 252 448 274"/>
                <ellipse cx="295" cy="201" rx="335" ry="145" transform="rotate(-24 295 201)" stroke-dasharray="3 7" opacity=".55"/>
            </g>
            <g v-for="(trace, i) in traces" :key="trace" class="trace">
                <path :d="trace" stroke="currentColor" opacity=".85"/>
                <path class="pulse" :d="trace" pathLength="100" :style="{ animationDelay: -i * 1.25 + 's' }"/>
            </g>
            <g v-for="([x, y], i) in junctions" :key="x" :transform="`translate(${x} ${y})`">
                <circle fill="url(#flare)" :r="i % 3 === 0 ? 32 : 22"/>
                <circle fill="currentColor" :r="i % 3 === 0 ? 5 : 3"/>
                <circle v-if="i % 3 === 0" fill="none" stroke="currentColor" opacity=".7" r="9"/>
                <circle fill="#fff6d4" r="1.8"/>
            </g>
        </svg>

        <!-- One arc passes in front of the lower edge, leaving the CRT clear. -->
        <svg class="orbit" viewBox="0 0 600 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="orbit-light" x1="0" y1="0" x2="1" y2="0">
                    <stop stop-color="currentColor" stop-opacity="0"/>
                    <stop offset=".18" stop-color="currentColor"/>
                    <stop offset=".56" stop-color="currentColor" stop-opacity=".38"/>
                    <stop offset=".84" stop-color="currentColor"/>
                    <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
                </linearGradient>
                <path id="orbit-edge" d="M-22 208 C-67 338 134 390 337 381 S688 270 615 170" pathLength="100"/>
            </defs>
            <use href="#orbit-edge" stroke="url(#orbit-light)" stroke-width="1.7"/>
            <use href="#orbit-edge" class="pulse"/>
        </svg>
        <a v-for="signal in signals" :key="signal.id" class="signal" :class="{ right: signal.x > 300 }" :data-explore="signal.id" :data-preview="signal.preview"
           :href="`#${signal.id}`" :aria-label="`在知识图谱中查看 ${signal.label}`"
           :style="{ '--x': signal.x / 6 + '%', top: signal.y / 4 + '%' }">
            <!-- LeetCode mark from Simple Icons 16.42.0 (CC0-1.0), https://leetcode.com/store -->
            <svg v-if="signal.id === 'leetcode'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
            </svg>
            <component v-else :is="signal.icon" aria-hidden="true" />
            {{ signal.label }}
        </a>
    </div>
</template>

<style scoped>
.signals {
    --light: #ff833d;
    position: absolute;
    inset: 0;
    pointer-events: none;
    color: var(--light);
}
:global(.terminal:has(.calendar:not([hidden])) .signals) { --light: #68ded0; }
:global(.terminal:has([data-screen="爱心"]:not([hidden])) .signals) { --light: #ff6b75; }
.network, .orbit { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.network {
    inset: -12% -18%;
    width: 136%;
    height: 124%;
    mask-image: linear-gradient(to right, transparent, #000 14% 86%, transparent);
    transition: color .45s;
}
.orbit { z-index: 1; }
.orbit use:not(.pulse) { filter: drop-shadow(0 0 4px currentColor); }
.pulse {
    stroke: #fff4dc;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-dasharray: .35 99.65;
    stroke-dashoffset: -17;
    filter: drop-shadow(0 0 3px currentColor) drop-shadow(0 0 6px currentColor);
}
.orbit .pulse { stroke-width: 3; stroke-dasharray: 1.6 98.4; }
.signal {
    position: absolute;
    left: var(--x);
    z-index: 2;
    pointer-events: auto;
    transform: translate(-50%, -50%);
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: #e3c9b5;
    background: #181412e8;
    border: 1px solid transparent;
    border-radius: 9px;
    padding: 8px 11px;
    font: 500 13px/1.35 var(--mono);
    white-space: nowrap;
    transition: color .2s, box-shadow .2s, border-color .2s;
}
.signal::after { content: ""; position: absolute; inset: -8px 0; }
.signal svg { color: var(--light); width: 18px; height: 18px; }
.signal[aria-current] { --light: #89ebe0; }
.signal:hover, .signal:focus-visible, .signal[aria-current] {
    border-color: var(--light);
    box-shadow: 0 0 22px color-mix(in srgb, var(--light) 43%, transparent);
    color: var(--light);
}
@media (prefers-reduced-motion: no-preference) {
    .signals.is-visible .pulse { animation: transmit 5.4s linear infinite; }
    .signals.is-visible .orbit .pulse { animation-duration: 4s; }
    @keyframes transmit { to { stroke-dashoffset: -117; } }
}
@media (min-width: 761px) and (max-width: 1100px), (max-width: 490px) {
    .network { stroke-width: 1.6; }
}
@media (max-width: 1100px) {
    .signal { gap: 4px; font-size: 11px; padding: 6px; border-radius: 7px; }
    .signal svg { width: 14px; height: 14px; }
    .signal.right { left: auto; right: -2%; transform: translateY(-50%); }
}
/* The CRT takes 66% of the terminal on mobile. Use the two side gutters
   and a little of the page margin to keep each label clear of the cable. */
@media (max-width: 760px) {
    .signal { font-size: clamp(11px, 2.1vw, 12px); }
    .signal:not(.right) { left: -14px; transform: translateY(-50%); }
    .signal.right { right: -14px; }
}
@media (max-width: 490px) {
    .signal {
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: min(68px, 17% + 8px);
        height: 44px;
        gap: 3px;
        padding: 0;
        font: 500 clamp(11px, 3vw, 12px)/1.2 system-ui, sans-serif;
    }
    .signal svg { width: 16px; height: 16px; }
    .signal:focus-visible { outline-offset: 1px; }
    .signal::after { inset: 0; }
}
</style>
