<script setup>
import SelfInfo from '../components/SelfInfo.vue';
import EspTerminal from '../components/EspTerminal.vue';
import KnowledgeGraph from '../components/KnowledgeGraph.vue';
import Footer from '../components/Footer.vue';
</script>

<template>
    <div class="home-page" id="home">
        <div class="home-shell">
            <main>
                <section class="intro-grid" aria-label="关于我">
                    <SelfInfo />
                    <EspTerminal />
                </section>

                <section id="toolbox" aria-labelledby="toolbox-title">
                    <h2 id="toolbox-title">42tr 的个人图谱</h2>
                    <KnowledgeGraph />
                </section>
            </main>
            <Footer />
        </div>
    </div>
</template>

<style scoped>
.home-page {
    min-height: 100vh;
    overflow: clip;
    background: radial-gradient(ellipse 58% 490px at 50% 260px, #d8510f14, transparent),
        radial-gradient(ellipse 70% 630px at 30% 54%, #1b7f790d, transparent),
        var(--home-bg);
}
.home-shell { width: min(1240px, 88%); margin-inline: auto; }
.intro-grid {
    display: grid;
    grid-template-columns: 100%;
    padding: clamp(82px, 12vh, 102px) 0 clamp(36px, 5vh, 58px);
    row-gap: 28px;
    justify-items: center;
    align-items: center;
}
.intro-grid .terminal { grid-area: 1 / 1; width: min(87%, 670px); }
#toolbox { position: relative; scroll-margin-top: 14px; }
#toolbox-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0; }
@media (max-width: 1100px) {
    .home-shell { width: 92%; }
}
@media (max-width: 760px) {
    .home-shell { width: calc(100% - 44px); max-width: 550px; }
    .intro-grid { padding: clamp(60px, 17vw, 92px) 0 34px; gap: 24px; }
    .intro-grid .terminal { width: min(100%, 495px); }
}
@media (prefers-reduced-motion: reduce) {
    /* Keep the hero and the graph origin in sync when a device rotates. */
    .home-shell, .intro-grid, .intro-grid :deep(*) { transition-property: none; }
}
</style>
