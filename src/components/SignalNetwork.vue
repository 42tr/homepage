<script setup>
import Chip from '@vicons/carbon/es/Chip.js';
import Wifi from '@vicons/carbon/es/Wifi.js';
import Microphone from '@vicons/carbon/es/Microphone.js';
import Terminal from '@vicons/carbon/es/Terminal.js';

const signals = [
    { id: 'esp32', label: 'ESP32', x: 38, y: 71, icon: Chip },
    { id: 'wifi', label: 'Wi-Fi', x: 555, y: 115, icon: Wifi },
    { id: 'pi', label: '树莓派', preview: 'Raspberry Pi', x: 12, y: 287, icon: Terminal },
    { id: 'wakenet', label: 'WakeNet', x: 559, y: 321, icon: Microphone },
];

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
                <path opacity=".4" d="M-54 109 -26 179 -57 260 -24 350 104 346M-57 260 10 226M-104 184 -54 109 38 71 138 19 72 148 -26 179 10 226 38 71 200 126 12 287 104 346 164 403 196 291M-26 179 -57 260 12 287 10 226 104 346 26 384M-26 179 38 71M138 19 228 59M465 30 592 64 555 115 635 174 601 252 559 321 512 382 406 372M465 30 555 115 487 176 601 252 692 225 635 174 592 64 668 8M635 174 559 321 608 359 512 382M512 382 601 252 448 274"/>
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
        <a v-for="signal in signals" :key="signal.id" class="signal" :class="{ right: signal.x > 300 }" :data-explore="signal.id" :data-preview="signal.preview || signal.label"
           href="#toolbox" :aria-label="`在知识图谱中查看 ${signal.label}`"
           :style="{ '--x': signal.x / 6 + '%', top: signal.y / 4 + '%' }">
            <component :is="signal.icon" aria-hidden="true" />{{ signal.label }}
        </a>
    </div>
</template>

<style scoped>
.signals {
    --light: #ff833d;
    position: absolute;
    inset: 0 0 40px;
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
    color: #fff3e9;
    background: #1c1714f5;
    border: 1px solid color-mix(in srgb, var(--light) 58%, #231f1c);
    border-radius: 9px;
    padding: 8px 11px;
    box-shadow: 0 0 18px #0009, 0 0 14px color-mix(in srgb, var(--light) 20%, transparent);
    font: 600 13px/1.35 var(--mono);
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
    .signal { gap: 4px; font-size: 11px; padding: 6px; border-radius: 7px; }
    .signal svg { width: 14px; height: 14px; }
    .network { stroke-width: 1.6; }
}
@media (max-width: 1100px) {
    .signal.right { left: auto; right: -2%; transform: translateY(-50%); }
}
@media (max-width: 760px) {
    .signal:not(.right) { left: -1%; transform: translateY(-50%); }
}
</style>
