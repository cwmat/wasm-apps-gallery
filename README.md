# WASMApps Gallery

A visual showcase of client-side, WebAssembly-powered developer tools.

**Live:** https://cwmat.github.io/wasm-apps-gallery/

MIT License | Fully Client-Side | No Server Required | Your Data Stays Local

---

## Apps

| App | What it does |
|-----|-------------|
| [WASMark](https://cwmat.github.io/wasmark/) | Markdown editor with live preview and WASM-powered PDF export via Typst |
| [FrameRipper](https://cwmat.github.io/frame-ripper/) | Extract video frames as PNG/JPG in the browser using FFmpeg.wasm |
| [GeoForge](https://cwmat.github.io/geo-forge/) | Geospatial file viewer and format converter powered by GDAL WASM |
| [JSONSurgeon](https://cwmat.github.io/json-surgeon/) | JSON analysis with virtual-scrolling tree view and jq queries via WASM |
| [GeomForge](https://cwmat.github.io/geom-playground/) | WKT/WKB/GeoJSON geometry visualizer and converter using GEOS WASM |
| [PixelForge](https://cwmat.github.io/pixel-forge/) | Batch image converter supporting AVIF, JPEG, PNG, and WebP via WASM codecs |

Every app runs entirely in the browser — no server, no accounts, your data never leaves your machine.

---

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Three.js (floating particle background)
- Lucide React (icons)

---

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Adding an App

Edit `src/data/apps.ts` and add an entry:

```typescript
{
  id: "my-app",
  name: "MyApp",
  description: "What it does in one sentence.",
  url: "https://cwmat.github.io/my-app/",
  screenshot: "screenshots/my-app.png",
  tags: ["Tag1", "Tag2"],
}
```

Add a screenshot to `public/screenshots/` (~800px wide, 16:9 aspect ratio).

---

## Deployment

Pushes to `main` auto-deploy to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

---

## License

MIT
