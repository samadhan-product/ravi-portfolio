# Ravi Sinha — Portfolio

Interactive 3D portfolio for Ravi Sinha, Product & Technology Leader (Payments, Intelligent Automation & Applied AI).

**Stack:** Next.js 15 (static export) · TypeScript · Tailwind CSS v4 · Three.js via React Three Fiber + Drei

## 3D & interactive pieces

| Component | Tech | Interaction |
| --- | --- | --- |
| Tokenized card hero | WebGL — physical material, iridescence, studio lightformers, orbiting payment rails | Drag to tilt, click to flip, cursor parallax |
| Recon 360 flow | WebGL — instanced particles along Bézier money flows, 99.5% accuracy ring | Hover/tap nodes to trace a flow, drag to orbit |
| Applied AI core | Custom GLSL point-cloud shader (5,000 points) | Bulges toward the cursor; evaluation criteria orbit it |
| Capability sphere | CSS 3D (real DOM text) | Drag with inertia, filter by discipline |
| Experience deck | CSS 3D stacked cards + tilt | Keyboard-accessible tabs |
| Impact cards | CSS 3D tilt with depth layers & glare | Animated counters |

Light and dark mode follow the system preference, can be toggled, and every 3D scene re-themes live.

Performance: the 3D code is split from the first load (~111 kB JS), each scene mounts only when it nears the viewport and pauses rendering when off-screen. `prefers-reduced-motion` stops animation; touch devices keep native scrolling.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm start          # serve ./out locally
```

Content lives in [`src/lib/content.ts`](src/lib/content.ts) — edit text there, not in components.

## Deploy

### GitHub Pages (included)
1. Push to a GitHub repo on `main`.
2. **Settings → Pages → Source: GitHub Actions.**
3. Optional custom domain: add it under Settings → Pages, point DNS at GitHub, and set the repo variable `SITE_URL` (e.g. `https://ravisinhahub.com`) under Settings → Secrets and variables → Actions → Variables.

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) lints, type-checks, builds and deploys every push. Pull requests are built but not deployed.

### Vercel / Netlify / Cloudflare Pages
Import the repo. Build command `npm run build`, output directory `out`. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
