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
    <article class="profile">
        <p class="identity">全栈开发<span aria-hidden="true">·</span>系统架构<span aria-hidden="true">·</span>AI 探索</p>
        <h1>把想法，写成<br><span>可以运行</span>的日常。</h1>
        <nav class="social-links" aria-label="我的个人链接">
            <a v-for="link in links" :key="link.label" :href="link.href" :data-preview="link.preview || link.label" target="_blank" rel="noopener noreferrer">
                <img v-if="link.img" :src="link.img" class="link-icon" alt="" aria-hidden="true" width="20" height="20">
                <component v-else :is="link.icon" aria-hidden="true" />
                {{ link.label }}
            </a>
        </nav>
    </article>
</template>

<style scoped>
.profile { position: relative; z-index: 1; }
.identity {
    display: flex;
    gap: 12px;
    align-items: center;
    margin: 0;
    font: 500 clamp(13px, 1.13vw, 16px)/1.5 var(--mono);
    color: #d8d6d4;
}
.identity span, h1 span { color: var(--home-accent); }
h1 {
    margin: 20px 0 32px;
    font-size: clamp(43px, 4.94vw, 72px);
    font-weight: 750;
    line-height: 1.23;
    letter-spacing: -.042em;
}
.social-links { display: flex; gap: 12px; }
.social-links a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: #f1f0ed;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 10px;
    padding: 0 clamp(3px, .65vw, 11px);
    min-height: 46px;
    font-size: 14px;
    font-weight: 550;
    transition: background .18s, border-color .18s, transform .18s;
}
.social-links a:first-child { padding-inline: 18px; background: var(--home-accent); border-color: var(--home-accent); color: #1b1009; }
.social-links svg, .link-icon { width: 19px; height: 19px; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .social-links a:hover { background: #2b2c2d; border-color: #656568; transform: translateY(-3px); }
    .social-links a:first-child:hover { background: #ff9257; border-color: #ffa26b; }
}
@media (prefers-reduced-motion: no-preference) {
    .social-links a:active { transform: translateY(2px); }
}
@media (min-width: 761px) and (max-width: 1040px), (max-width: 530px) {
    .social-links { gap: 8px; }
    .social-links a { padding-inline: 0; gap: 5px; flex: 1; font-size: 13px; min-height: 44px; }
    .social-links a:first-child { padding-inline: 0; }
    .social-links a:nth-child(2) { flex: 1.17; }
}
@media (max-width: 760px) {
    h1 { font-size: clamp(32px, 10.8vw, 58px); margin: 14px 0 20px; }
    .identity { font-size: 13px; gap: 9px; }
}
@media (max-width: 365px) {
    .identity { font-size: 12px; }
    .social-links svg, .link-icon { width: 16px; height: 16px; }
}
</style>
