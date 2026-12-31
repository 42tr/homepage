<script setup>
import certificateImg from "../assets/nvidia_certificate_dl_start.webp?url";

const certificateUrl = "https://learn.nvidia.com/certificates?id=Bzp6L9x0Ty6tZJK_T38j2A#";
</script>

<template>
    <a :href="certificateUrl" target="_blank" rel="noopener noreferrer">
        <img :src="certificateImg" loading="lazy" alt="" width="640" height="537">
        NVIDIA 深度学习认证 ↗
    </a>
</template>

<style scoped>
a { display: flex; align-items: center; gap: 14px; color: #ffab77; font-size: 14px; }
a:hover { color: white; }
img { width: 96px; height: auto; }
</style>
