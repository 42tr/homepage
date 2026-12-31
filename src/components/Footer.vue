<script setup>
const currentYear = new Date().getFullYear();
</script>

<template>
    <footer class="footer">
        <span><b>42tr.</b> © {{ currentYear }}</span>
        <a href="#home">回到顶部 ↑</a>
    </footer>
</template>

<style scoped>
.footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 14px;
    color: var(--home-muted);
    font: 13px/1.5 var(--mono);
}
b { color: #d1ccdf; margin-right: 6px; }
a { display: flex; align-items: center; min-height: 44px; color: #ff9560; }
</style>
