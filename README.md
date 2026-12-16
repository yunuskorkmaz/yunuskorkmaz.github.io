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
3. DNS (Cloudflare > yunuskorkmaz.dev > DNS > Records). Hepsinde Proxy durumu **DNS only** (gri bulut) olsun:
   - `A` | `@` | 185.199.108.153
   - `A` | `@` | 185.199.109.153
   - `A` | `@` | 185.199.110.153
   - `A` | `@` | 185.199.111.153
   - `CNAME` | `www` | `yunuskorkmaz.github.io`
   Aynı isimde eski A/AAAA/CNAME kayıtları varsa sil.
4. GitHub, DNS'i doğrulayınca "Enforce HTTPS"i aç (birkaç dakika–saat). Sertifika geldikten sonra istersen Cloudflare proxy'sini açabilirsin; SSL/TLS modunu **Full** yap, "Flexible" döngüye sokar.

Alternatif: Cloudflare Pages veya Vercel'e repoyu bağla (build `npm run build`, çıktı `dist`), domaini orada ekle.
