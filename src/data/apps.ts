export interface AppData {
  id: string;
  name: string;
  description: string;
  url: string;
  screenshot: string;
  tags: string[];
}

export const apps: AppData[] = [
  {
    id: "wasmark",
    name: "WASMark",
    description:
      "Client-side Markdown editor with live preview and WASM-powered PDF export via Typst.",
    url: "https://cwmat.github.io/wasmark/",
    screenshot: "screenshots/wasmark.png",
    tags: ["Markdown", "PDF", "Typst"],
  },
  {
    id: "frame-ripper",
    name: "FrameRipper",
    description:
      "Extract video frames as PNG or JPG images entirely in the browser using FFmpeg.wasm.",
    url: "https://cwmat.github.io/frame-ripper/",
    screenshot: "screenshots/frame-ripper.png",
    tags: ["Video", "FFmpeg", "Frames"],
  },
  {
    id: "geo-forge",
    name: "GeoForge",
    description:
      "Client-side geospatial file viewer and format converter powered by GDAL WebAssembly.",
    url: "https://cwmat.github.io/geo-forge/",
    screenshot: "screenshots/geo-forge.png",
    tags: ["Geospatial", "GDAL", "Maps"],
  },
  {
    id: "json-surgeon",
    name: "JSONSurgeon",
    description:
      "Client-side JSON analysis tool with virtual-scrolling tree view and jq queries via WASM.",
    url: "https://cwmat.github.io/json-surgeon/",
    screenshot: "screenshots/json-surgeon.png",
    tags: ["JSON", "jq", "Analysis"],
  },
  {
    id: "geom-playground",
    name: "GeomForge",
    description:
      "Paste WKT, WKB, or GeoJSON geometries — visualize, edit, and convert them client-side with GEOS WASM.",
    url: "https://cwmat.github.io/geom-playground/",
    screenshot: "screenshots/geom-playground.png",
    tags: ["Geometry", "GEOS", "WKT"],
  },
  {
    id: "pixel-forge",
    name: "PixelForge",
    description:
      "Client-side batch image converter supporting AVIF, JPEG, PNG, and WebP via WebAssembly codecs.",
    url: "https://cwmat.github.io/pixel-forge/",
    screenshot: "screenshots/pixel-forge.png",
    tags: ["Images", "Conversion", "Codecs"],
  },
];
