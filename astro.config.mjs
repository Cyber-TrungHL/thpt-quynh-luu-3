import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// When the school's own domain points here, set SITE_URL and SITE_BASE=/ in the deploy workflow.
const site = process.env.SITE_URL ?? 'https://cyber-trunghl.github.io';
const base = process.env.SITE_BASE ?? '/thpt-quynh-luu-3';
const to = (path) => `${base.replace(/\/$/, '')}${path}`;

// Links shared before the redesign keep working once the school's domain points at this site.
const redirects = {
  '/lich-su-nha-truong': to('/lich-su/'),
  '/phan-thuong-va-danh-hieu': to('/thanh-tich/'),
  '/hieu-truong-qua-cac-thoi-ky': to('/hieu-truong/'),
  '/cong-van': to('/van-ban/'),
  '/tai-chinh-cong-khai': to('/van-ban/'),
  '/cong-tac-thi-va-tuyen-sinh': to('/tin-tuc/chu-de/tuyen-sinh/'),
  '/tin-tuc-nha-truong': to('/tin-tuc/chu-de/nha-truong/'),
  '/hoat-dong-nha-truong': to('/tin-tuc/chu-de/nha-truong/'),
  '/hoat-dong-doan-truong': to('/tin-tuc/chu-de/doan-truong/'),
  '/hoat-dong-cong-doan': to('/tin-tuc/chu-de/cong-doan/'),
  '/tin-chuyen-mon': to('/tin-tuc/chu-de/hoc-tap/'),
  '/bai-viet-cua-thay-co': to('/tin-tuc/chu-de/hoc-tap/'),
};
const dir = new URL('./src/data/articles/', import.meta.url);
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  const a = JSON.parse(fs.readFileSync(new URL(file, dir), 'utf8'));
  if (a.source !== 'web') continue;
  const old = decodeURI(new URL(a.sourceUrl).pathname).replace(/\/$/, '');
  const live = !a.flags.includes('duplicate') && !(a.flags.includes('empty-body') && !a.attachments.length && !a.images.length);
  redirects[old] = to(live ? `/tin-tuc/${a.slug}-${a.id}/` : '/tin-tuc/');
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
