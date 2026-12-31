<script setup>
import stats from '../../data/leetcode.json';

// Keep the rating and solve count on the node. Rankings open on demand.
// The snapshot remains available offline while the API provides fresh data.
defineProps({ details: Boolean });
</script>

<template>
    <template v-if="details">
        <span class="ranking">全球 <b data-leetcode="global_ranking">{{ stats.global_ranking }}</b> / <span data-leetcode="global_total_participants">{{ stats.global_total_participants }}</span></span>
        <span class="ranking">全国 <b data-leetcode="local_ranking">{{ stats.local_ranking }}</b> / <span data-leetcode="local_total_participants">{{ stats.local_total_participants }}</span></span>
        <a :href="`https://leetcode.cn/u/${stats.user_slug}/`" target="_blank" rel="noopener noreferrer">个人主页 ↗</a>
    </template>
    <span v-else class="leetcode-card">
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="58" stroke="#edb44d77" stroke-dasharray="1 5"/>
            <circle cx="60" cy="60" r="52" stroke="#614121" stroke-width="3"/>
            <circle cx="60" cy="60" r="52" stroke="currentColor" stroke-width="5" stroke-linecap="round"
                    :stroke-dasharray="`${stats.rating / 3000 * 326.73} 326.73`" data-leetcode-ring />
        </svg>
        <strong data-leetcode="rating">{{ stats.rating }}</strong>
        <span>竞赛分</span>
        <span class="solve">已解答 <span data-leetcode="questions">{{ stats.question_solved }} / {{ stats.question_total }}</span></span>
    </span>
</template>

<style scoped>
.leetcode-card {
    position: absolute;
    inset: 0;
    background: radial-gradient(closest-side, #48270f, #17140e 83%, transparent 86%);
    border-radius: 50%;
    box-shadow: 0 0 45px #ff8c001f;
    display: grid;
    place-content: center;
    font: 12px/1.3 var(--mono);
    color: #ffb450;
}
.leetcode-card svg { position: absolute; width: 100%; transform: rotate(-90deg); }
strong { font: bold clamp(17px, 1.9vw, 26px)/1.2 var(--mono); color: #ffe8c3; }
.solve { position: absolute; top: calc(100% + 25px); left: 50%; transform: translateX(-50%); white-space: nowrap; color: #dac6a7; }
.ranking { white-space: nowrap; }
.ranking span { color: var(--home-muted); }
@media (max-width: 1100px) {
    .leetcode-card, .solve { font-size: 11px; }
    .solve { top: calc(100% + 24px); }
}
</style>
