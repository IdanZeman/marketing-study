// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// אוטומטי ל-GitHub Pages: קורא owner/repo מ-GITHUB_REPOSITORY בזמן ה-Action.
// מקומית (ללא המשתנה) — base נשאר '/'.
const GHR = process.env.GITHUB_REPOSITORY;
let site, base;
if (GHR) {
  const [owner, repo] = GHR.split('/');
  const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
  site = isUserSite ? `https://${owner}.github.io` : `https://${owner}.github.io/${repo}`;
  base = isUserSite ? '/' : `/${repo}/`;
}

// https://astro.build/config
export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
