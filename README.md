# yunuskorkmaz.dev

Vite + React + TypeScript kişisel site. İçerik: `src/content.ts`.

```
npm install
npm run dev     # geliştirme
npm run build   # dist/
```

## Yayın: GitHub Pages + yunuskorkmaz.dev
1. Repoyu GitHub'a gönder (`master`). Settings > Pages > Source: **GitHub Actions**.
2. Pages > Custom domain: `yunuskorkmaz.dev`, sonra "Enforce HTTPS".
3. DNS (alan adı sağlayıcında):
   - `A` @ -> 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` www -> `yunuskorkmaz.github.io`
4. Yayılması birkaç dakika-saat sürer; sertifika otomatik gelir.

Alternatif: Cloudflare Pages veya Vercel'e repoyu bağla (build `npm run build`, çıktı `dist`), domaini orada ekle.
