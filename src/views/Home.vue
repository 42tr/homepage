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
    background: radial-gradient(ellipse 65% 520px at 71% 12%, #d8510f0c, transparent),
        radial-gradient(ellipse 70% 630px at 30% 54%, #1b7f790d, transparent),
        var(--home-bg);
}
.home-shell { width: min(1240px, 88%); margin-inline: auto; }
.intro-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
    align-items: center;
    gap: 2%;
    padding: clamp(70px, 8.4vw, 126px) 0 clamp(24px, 3vw, 44px);
}
#toolbox { position: relative; scroll-margin-top: 14px; }
#toolbox-title { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0; }
@media (max-width: 1100px) {
    .home-shell { width: 92%; }
}
@media (max-width: 760px) {
    .home-shell { width: calc(100% - 44px); max-width: 550px; }
    .intro-grid { grid-template-columns: minmax(0, 1fr); padding: 24px 0 18px; gap: clamp(58px, 17vw, 88px); }
}
</style>
