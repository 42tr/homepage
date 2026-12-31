import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import resumePdf from './scripts/resume-pdf.mjs';

export default defineConfig({
  site: process.env.SITE_URL || 'https://42tr.cn',
  output: 'static',
  integrations: [vue(), resumePdf],
  vite: {
    ssr: { noExternal: ['@vicons/carbon'] },
    // WSL 下 inotify 文件事件不可靠，轮询保证模块热更新
    server: { watch: { usePolling: true } },
  },
  build: { format: 'directory' },
});
