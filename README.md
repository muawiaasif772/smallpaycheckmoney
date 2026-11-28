# Small Paycheck Money

Next.js 16 + Tailwind 4, static export (`out/`).

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

Env vars (Vercel → Settings → Environment Variables):
- `NEXT_PUBLIC_SITE_URL` – e.g. https://smallpaycheckmoney.vercel.app (used for canonical, sitemap)
- `NEXT_PUBLIC_GSC_VERIFICATION` – Google Search Console HTML-tag verification code
