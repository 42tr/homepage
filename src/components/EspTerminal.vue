<script setup>
import Figures from '../assets/terminal-figures.webp?url';
import SignalNetwork from './SignalNetwork.vue';
import Shell from '../assets/esp42.webp?url';
import Touch from '@vicons/carbon/es/Touch1.js';
import ChartNetwork from '@vicons/carbon/es/ChartNetwork.js';
import ArrowUpRight from '@vicons/carbon/es/ArrowUpRight.js';
</script>

<template>
    <div class="terminal">
        <button class="terminal-switch" type="button" disabled aria-label="切换小电脑屏幕" aria-describedby="display-status local-clock">
            <span class="device" aria-hidden="true">
                <img :src="Shell" width="1024" height="1024" fetchpriority="high" alt="复古小电脑插画">
                <span class="display" lang="en">
                    <span class="link-preview" hidden></span>
                    <span class="signature" data-screen="42tr">
                        <strong>42tr</strong>
                        <time class="identity-time" id="local-clock"></time>
                    </span>
                    <svg class="face" hidden viewBox="0 0 120 84" fill="currentColor" data-screen="笑脸">
                        <g class="expression">
                            <path d="M29 19h12v4h4v24h-4v4H29v-4h-4V23h4zM79 19h12v4h4v24h-4v4H79v-4h-4V23h4z"/>
                            <path d="M45 56h6v5h18v-5h6v6h-5v5H50v-5h-5z"/>
                            <path fill="#ff6536" d="M14 51h5v7h-5zM22 51h5v7h-5zM93 51h5v7h-5zM101 51h5v7h-5z"/>
                        </g>
                    </svg>
                    <span class="calendar" data-screen="日历" hidden>
                        <span class="display-date">
                            <span class="day"></span>
                            <span class="weekday"></span>
                            <span class="month"></span>
                        </span>
                        <span class="week" aria-hidden="true"></span>
                        <span class="display-greeting"></span>
                    </span>
                    <svg viewBox="0 0 120 84" fill="currentColor" data-screen="爱心" hidden>
                        <path d="M25 24h10V14h15v5h5v5h10v-5h5v-5h15v10h10v20h-5v5h-5v5h-5v5h-5v5h-5v5h-5v5H55v-5h-5v-5h-5v-5h-5v-5h-5v-5h-5v-5h-5z"/>
                        <path fill="#fff7cd" d="M35 26h5v-5h8v6h-7v9h-6z"/>
                    </svg>
                </span>
            </span>
            <span class="switch-hint" aria-hidden="true"><Touch /> 切屏</span>
        </button>
        <span id="display-status" role="status">当前屏幕为 42tr 和本地时间</span>
        <div class="collection">
            <span class="figure haruhi" title="凉宫春日">
                <img :src="Figures" alt="凉宫春日">
            </span>
            <a class="figure architect" href="https://www.16personalities.com/intj-personality" target="_blank"
               rel="noopener noreferrer" title="INTJ-A 建筑师" aria-label="INTJ-A 建筑师">
                <img :src="Figures" alt="">
            </a>
            <button class="figure model" type="button" aria-label="42 号摩托车点火" aria-pressed="false" disabled>
                <img :src="Figures" alt="">
                <span class="lights" aria-hidden="true"></span>
            </button>
        </div>
        <a class="graph-jump" href="#embedded" data-explore="embedded"><ChartNetwork aria-hidden="true" />嵌入式</a>
        <a class="project" href="/blog/posts/post-56" aria-label="开发手记，从零开始开发 ESP32">
            开发手记 <ArrowUpRight aria-hidden="true" />
        </a>
        <SignalNetwork />
    </div>
</template>

<style scoped>
.terminal {
    position: relative;
    isolation: isolate;
    width: 100%;
    display: grid;
    justify-items: center;
    --size: min(68%, 400px);
}
.terminal::before {
    content: "";
    z-index: -1;
    position: absolute;
    inset: -18% -27%;
    background: radial-gradient(circle, #fa823967 1px, transparent 1.4px) center / 18px 18px,
        radial-gradient(ellipse at center, #ff680f51 0%, #ff66281d 46%, transparent 72%);
    mask-image: radial-gradient(ellipse closest-side, #000 22%, transparent 100%);
}
.terminal-switch {
    z-index: 1;
    display: grid;
    justify-items: center;
    position: relative;
    width: var(--size);
    padding: 0;
    border: 0;
    border-radius: 12%;
    color: var(--home-muted);
    background: transparent;
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
}
.terminal-switch:disabled { cursor: default; opacity: 1; }
.device {
    display: block;
    position: relative;
    width: 100%;
}
/* Match the case's square and transform origin, including during a press. */
.device, .collection { transition: transform .23s cubic-bezier(.2,.75,.3,1); }
.collection {
    position: absolute;
    z-index: 2;
    width: var(--size);
    top: 0;
    aspect-ratio: 1;
    pointer-events: none;
    container-type: inline-size;
}
.figure {
    position: absolute;
    display: grid;
    place-items: center;
    translate: -50% -100%;
    height: 25%;
    width: 20%;
    min-width: 44px;
    min-height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    pointer-events: auto;
    border-radius: 8px;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}
/* Slice one transparent 1983 × 793 strip at the gaps between the bases.
   Keep the targets finger-sized independently of the visible figurines. */
.figure img, .lights {
    position: absolute;
    height: 100%;
    width: auto;
    aspect-ratio: 570 / 793;
    object-fit: cover;
    object-position: var(--crop) center;
    transform-origin: bottom center;
    rotate: 2deg;
    -webkit-user-drag: none;
}
.haruhi {
    top: 4.5%;
    left: min(26.5%, 47% - 45px);
    --shift: clamp(0px, 45px - 20.5cqi, 5px);
    --crop: 3%;
    --light: #ffbd59;
}
.architect { top: 4.7%; left: 47%; --crop: 42.5%; --light: #bb85ff; }
.model {
    top: 5.9%;
    left: max(69.5%, 47% + 48px);
    width: 24%;
    --shift: clamp(-4px, 22.5cqi - 48px, 0px);
    --crop: 98.2%;
    --light: #ff7837;
}
.figure img, .lights, .figure::before { translate: var(--shift, 0); }
.model:enabled { cursor: pointer; }
.model:disabled { opacity: 1; }
.model img, .lights { aspect-ratio: 768 / 793; }
.lights { pointer-events: none; opacity: 0; }
.model[aria-pressed="true"] .lights { opacity: 1; }
.lights::before, .lights::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: #fffbe2;
    box-shadow: 0 0 2px 1px currentColor, 0 0 8px 3px currentColor, 0 0 18px 5px currentColor;
}
.lights::before { left: 12%; top: 37%; width: 6%; height: 3%; rotate: 30deg; color: #ff4b1a; }
.lights::after { right: 12%; top: 51.5%; width: 10%; height: 3%; rotate: 17deg; color: #73edff; }
@media (prefers-reduced-motion: no-preference) {
    .model[aria-pressed="true"] .lights { animation: ignition .48s ease-out; }
    @keyframes ignition {
        0%, 35% { opacity: .25; }
        22%, 57% { opacity: 1; filter: brightness(1.8); }
    }
}
.figure::before {
    content: "";
    position: absolute;
    pointer-events: none;
    inset: 90% 10% -2%;
    rotate: 2deg;
    background: radial-gradient(ellipse, #301c10e6 18%, #492d21b0 45%, transparent 72%);
    filter: blur(.7px);
}
:is(.architect, .model:enabled):is(:hover, :focus-visible) img {
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--light) 50%, transparent)) brightness(1.14);
}
.figure:focus-visible::after {
    content: attr(title);
    position: absolute;
    top: 100%;
    padding: 3px 6px;
    background: #201b19;
    border-radius: 4px;
    color: #fff3e6;
    white-space: nowrap;
    font: 11px/1.2 var(--mono);
}
.device::before {
    content: "";
    position: absolute;
    inset: 81% -10% -8%;
    background: radial-gradient(ellipse, #000, transparent 68%);
    z-index: -1;
}
.device > img { width: 100%; display: block; height: auto; user-select: none; -webkit-user-drag: none; }
/* Continue the ivory bezel over the printed model name, following its slope. */
.device::after {
    content: "";
    position: absolute;
    inset: 62.6% auto auto 9.5%;
    width: 14.2%;
    height: 4.5%;
    transform: rotate(5deg);
    background: linear-gradient(#cbb9a9, #c6b4a2);
    mask-image: linear-gradient(90deg, transparent, black 11% 89%, transparent),
                linear-gradient(transparent, black 16% 84%, transparent);
    mask-composite: intersect;
    pointer-events: none;
}
/* Follow the slope of the glass and scale with the housing. */
.display {
    position: absolute;
    inset: 16% 28% 40% 11.8%;
    transform: rotate(2.8deg) skewX(.6deg);
    border-radius: 20%;
    overflow: hidden;
    container-type: inline-size;
    display: grid;
    place-items: center;
    color: #ff9a43;
    background: radial-gradient(ellipse, #ea53072e 0%, transparent 72%);
}
.display:has(:is(.signature, .calendar):not([hidden]))::after { opacity: .5; }
.display::after {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(#160c0240 0 1px, transparent 1px 3px);
}
[data-screen], .link-preview { width: 100%; filter: drop-shadow(0 0 5px #ff5900af); }
[data-screen][hidden], .link-preview:not([hidden]) ~ [data-screen] { display: none; }
.link-preview:not([hidden]) {
    display: grid;
    justify-items: center;
    gap: 3cqw;
    font: 700 11.5cqw/1.3 var(--mono);
    white-space: nowrap;
}
.link-preview :deep(svg), .link-preview :deep(img) { width: 28cqw; height: 28cqw; }
.expression { transform: translate(var(--look-x, 0), var(--look-y, 0)); transition: transform .18s ease-out; }
.signature {
    display: grid;
    justify-items: center;
    gap: 5cqw;
    filter: none;
    transform: skewX(-1deg);
}
.signature strong {
    font: 800 24cqw/1 var(--mono);
    letter-spacing: -.065em;
    padding-right: .065em;
    color: #ff9a47;
    text-shadow: 0 0 2cqw #ff7300a6;
}
.identity-time {
    text-align: center;
    height: 1em;
    color: #ffcd8c;
    font: 650 17.1cqw/1 var(--mono);
    font-variant-numeric: tabular-nums;
    letter-spacing: .005em;
    text-shadow: 0 0 2cqw #ff70158c;
}
@media (scripting: none) {
    .identity-time { display: none; }
}
.calendar {
    display: grid;
    justify-items: center;
    gap: 3.5cqw;
    font: 700 9.5cqw/1 var(--mono);
    text-align: center;
    color: #ffb76b;
    text-shadow: 0 0 2cqw #fa630880;
    filter: none;
    white-space: nowrap;
}
.display-date { display: grid; grid-template-columns: auto auto; align-items: center; column-gap: 5cqw; }
.day { grid-row: span 2; font-size: 35cqw; line-height: .94; letter-spacing: -.07em; margin-left: -.07em; }
.weekday {
    color: #79ede4;
    text-shadow: 0 0 2.3cqw #5dffe080;
    text-transform: uppercase;
    font-size: 18cqw;
    letter-spacing: .09em;
    padding-left: .09em;
}
.month { color: #ffddad; font-size: 9.2cqw; }
/* One segment per day, starting on Monday. */
.week {
    width: 77cqw;
    height: 1.6cqw;
    background: linear-gradient(90deg, transparent 1cqw, #ff924e70 1cqw 10cqw, transparent 10cqw) 0 0 / 11cqw 100%;
}
.week::after {
    content: "";
    display: block;
    width: 9cqw;
    height: 100%;
    margin-left: calc(1cqw + var(--weekday) * 11cqw);
    background: #79ede4;
    box-shadow: 0 0 1.6cqw #5dffe080;
}
.switch-hint, .project, .graph-jump {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 44px;
    font: 12px var(--mono);
    white-space: nowrap;
    transition: color .2s;
}
.switch-hint { margin: 6px 0 -10px; transform: translateX(-40px); }
.graph-jump { position: absolute; left: calc(50% + 10px); bottom: -10px; z-index: 2; color: var(--home-accent); }
.graph-jump:hover { color: #ffd4a5; }
.terminal-switch:disabled .switch-hint, .terminal-switch:disabled ~ .graph-jump { visibility: hidden; }
.switch-hint svg, .project svg, .graph-jump svg { width: 16px; height: 16px; }
.terminal-switch:focus-visible, .project:hover { color: var(--home-accent); }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .terminal-switch:enabled:hover { color: var(--home-accent); }
    .terminal-switch:enabled:hover .device, .terminal-switch:enabled:hover ~ .collection { transform: translateY(-5px); }
    .terminal-switch:enabled:hover .expression path:first-child {
        transform-origin: center;
        transform-box: fill-box;
        animation: blink .28s;
    }
}
@media (prefers-reduced-motion: no-preference) {
    .terminal-switch:enabled:active .device { transform: translateY(3px) scale(.98); transition-duration: .09s; }
    .terminal-switch:enabled:active ~ .collection { transform: translateY(3px) scale(.98); transition-duration: .09s; }
    .terminal-switch:enabled [data-screen]:not(.signature), .link-preview { animation: power-on .24s ease-out; }
}
@keyframes blink {
    45% { transform: scaleY(.14); }
}
@keyframes power-on {
    from { clip-path: inset(49% 0); }
    to { clip-path: inset(0); }
}
.project { z-index: 2; position: absolute; top: -36px; right: 0; color: #c1bdb8; }
.project svg { color: var(--home-accent); }
#display-status { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 760px) {
    .terminal { --size: min(66%, 312px); }
    .terminal::before { inset: -14% -18%; background-size: 14px 14px, auto; }
    .project { font-size: 11px; }
}
@media (max-width: 500px) {
    .project { top: -44px; right: -3px; }
}
</style>
