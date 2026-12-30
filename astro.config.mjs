import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://username.github.io', // 실제 GitHub Pages 주소로 변경
  base: '/studio-portfolio',          // username.github.io 저장소일 경우 '/' 로 변경
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: 'assets'
  }
});
