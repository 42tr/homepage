<script setup>
import YuqueIcon from '../assets/yuque.svg?url';
import LogoGithub from '@vicons/carbon/es/LogoGithub.js';
import Notebook from '@vicons/carbon/es/Notebook.js';
import Document from '@vicons/carbon/es/Document.js';

const links = [
    { label: '博客', preview: 'Blog', href: '/blog', icon: Notebook },
    { label: 'GitHub', href: 'https://github.com/42tr', icon: LogoGithub },
    { label: '语雀', preview: 'Yuque', href: 'https://www.yuque.com/42tr/knowledge', img: YuqueIcon },
    { label: '简历', preview: 'Resume', href: '/resume', icon: Document },
];
</script>

<template>
    <div class="profile">
        <h1>42tr 的个人主页</h1>
        <nav class="social-links" aria-label="我的个人链接">
            <a v-for="link in links" :key="link.label" :href="link.href" :data-preview="link.preview || link.label" target="_blank" rel="noopener noreferrer">
                <img v-if="link.img" :src="link.img" class="link-icon" alt="" aria-hidden="true" width="20" height="20">
                <component v-else :is="link.icon" aria-hidden="true" />
                {{ link.label }}
            </a>
        </nav>
    </div>
</template>

<style scoped>
h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0; }
.profile {
    grid-area: 2 / 1;
    width: min(100%, 490px);
    z-index: 1;
}
.social-links {
    display: grid;
    grid-template-columns: 1fr 1.16fr 1fr 1fr;
    gap: clamp(8px, 1.4vw, 16px);
}
.social-links a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 48px;
    color: #fff1df;
    font-size: 16px;
    font-weight: 600;
    background: linear-gradient(#42403f, #282728);
    border: 1px solid #5d5956;
    border-radius: 9px;
    box-shadow: inset 0 2px 0 #ffffff19, 0 4px 0 #19181a, 0 5px 0 #45413f, 0 9px 12px #0009;
    touch-action: manipulation;
}
.social-links a:first-child {
    background: linear-gradient(#ff985b, #fb7229);
    border-color: #ffab74;
    color: #30160a;
    box-shadow: inset 0 2px 0 #ffffff31, 0 4px 0 #963808, 0 5px 0 #dc621f, 0 8px 20px #ff5c141e;
}
.social-links :is(img, svg) { width: 20px; height: 20px; }
.social-links a:is(:hover,:focus-visible) { filter: brightness(1.22); }
@media (prefers-reduced-motion: no-preference) {
    .social-links a { transition: translate .16s, filter .16s; }
    .social-links a:is(:hover,:focus-visible) { translate: 0 -2px; }
    .social-links a:active { translate: 0 3px; }
}
@media (max-width: 510px) {
    .social-links a { gap: 5px; min-height: 42px; font-size: 14px; }
    .social-links :is(img, svg) { width: 17px; height: 17px; }
}
@media (max-width: 365px) {
    .social-links a { flex-direction: column; gap: 2px; min-height: 49px; font-size: 12px; }
}
</style>
