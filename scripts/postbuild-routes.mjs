// Postbuild: prerender real de cada ruta (P0.2 de la auditoría SEO).
// Renderiza la app con react-dom/server y escribe dist/<ruta>/index.html con su head propio.
// También genera dist/404.html (noindex) y dist/sitemap.xml desde routes.mjs.
import { createServer } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, SITE, LASTMOD } from "./routes.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const shell = await readFile(join(DIST, "index.html"), "utf8");

// Manifiesto de Vite para mapear los assets del SSR (/src/assets/x.jpg -> /assets/x-HASH.jpg)
let manifest = {};
try {
  manifest = JSON.parse(await readFile(join(DIST, ".vite", "manifest.json"), "utf8"));
} catch {
  console.warn("Sin .vite/manifest.json; las imágenes del SSR conservarán su ruta de origen.");
}

// Índice por nombre de archivo: hero-class-1.jpg -> assets/hero-class-1-HASH.jpg
const assetByName = new Map();
for (const [key, entry] of Object.entries(manifest)) {
  if (key.startsWith("src/assets/") && entry.file) {
    assetByName.set(key.split("/").pop(), entry.file);
  }
}

// El SSR de Vite emite dos formas no hasheadas: /src/assets/x.jpg y /assets/x.jpg.
// Ambas 404 en producción: se reescriben al nombre hasheado del build.
function mapAssets(html) {
  return html.replace(/\/(?:src\/)?assets\/([^"'()\s]+\.(?:png|jpe?g|webp|svg|mp4))/g, (match, rel) => {
    const file = assetByName.get(rel.split("/").pop());
    return file ? `/${file}` : match;
  });
}

function renderHead(route) {
  const url = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(route.description)}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${route.robots}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(route.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(route.description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(route.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(route.description)}" />`);
}

const vite = await createServer({
  root: ROOT,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");

  for (const route of ROUTES) {
    const body = await render(route.path);
    let html = renderHead(route);
    if (route.path !== "/") {
      html = html.replace(/<!-- faq-schema:start -->[\s\S]*?<!-- faq-schema:end -->/, "");
    }
    html = html.replace('<div id="root"></div>', `<div id="root">${mapAssets(body)}</div>`);

    const out = route.path === "/" ? join(DIST, "index.html") : join(DIST, `${route.path}.html`);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html, "utf8");
    console.log("prerender:", route.path);
  }

  // 404 real, con el componente NotFound y noindex
  const notFoundBody = await render("/404-not-found");
  const notFoundHtml = renderHead({
    path: "/404",
    title: "Página no encontrada | Evolut FitKid",
    description: "La página que buscas no existe en evolutfitkid.com.",
    robots: "noindex, follow",
  })
    .replace(/<!-- faq-schema:start -->[\s\S]*?<!-- faq-schema:end -->/, "")
    .replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
  await writeFile(join(DIST, "404.html"), notFoundHtml, "utf8");

  // Sitemap generado desde el manifiesto de rutas
  const urls = ROUTES.filter((r) => r.sitemap)
    .map(
      (r) => `  <url>\n    <loc>${r.path === "/" ? `${SITE}/` : `${SITE}${r.path}`}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`
    )
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(join(DIST, "sitemap.xml"), sitemap, "utf8");
  console.log("sitemap.xml:", ROUTES.filter((r) => r.sitemap).length, "URLs · 404.html listo");
} finally {
  await vite.close();
}

// El fallback ciego rompe el prerender (los _redirects se evalúan antes que los assets).
await rm(join(DIST, "_redirects"), { force: true });
