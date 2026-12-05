import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Red de seguridad del prerender (P0.2). Corre tras `npm run build`.
// Si el postbuild deja de generar HTML por ruta, o el dominio vuelve a apuntar
// a Lovable, estos tests fallan.
const DIST = join(process.cwd(), "dist");
const read = (p: string) => readFileSync(join(DIST, p), "utf8");

describe("postbuild: prerender por ruta", () => {
  it("la home tiene contenido visible y canonical propio", () => {
    const html = read("index.html");
    expect(html).toContain('<link rel="canonical" href="https://evolutfitkid.com/"');
    expect(html).not.toContain("lovable.app");
    expect(html).toContain("<h1");
    expect(html).toContain("Preguntas Frecuentes");
    expect(html).toContain('"@type": "FAQPage"');
  });

  it("cada ruta genera su HTML con title y canonical propios", () => {
    for (const [file, canonical] of [
      ["aviso-legal.html", "https://evolutfitkid.com/aviso-legal"],
      ["prueba.html", "https://evolutfitkid.com/prueba"],
      ["precios.html", "https://evolutfitkid.com/precios"],
      ["que-es-el-fitkid.html", "https://evolutfitkid.com/que-es-el-fitkid"],
      ["fitkid-boadilla-del-monte.html", "https://evolutfitkid.com/fitkid-boadilla-del-monte"],
      ["fitkid-pozuelo-de-alarcon.html", "https://evolutfitkid.com/fitkid-pozuelo-de-alarcon"],
    ] as const) {
      const html = read(file);
      expect(html).toContain(`<link rel="canonical" href="${canonical}"`);
      expect(html).toContain("<h1");
      expect(html).not.toContain("lovable.app");
    }
  });

  it("las legales quedan en noindex mientras el CIF está sin confirmar", () => {
    expect(read("aviso-legal.html")).toContain('name="robots" content="noindex, follow"');
    expect(read("politica-de-privacidad.html")).toContain('name="robots" content="noindex, follow"');
  });

  it("el 404.html es noindex y en español", () => {
    const html = read("404.html");
    expect(html).toContain('name="robots" content="noindex, follow"');
    expect(html).toContain("Esta página no existe");
  });

  it("el sitemap solo lista URLs indexables del dominio propio", () => {
    const xml = read("sitemap.xml");
    expect(xml).toContain("https://evolutfitkid.com/");
    expect(xml).toContain("https://evolutfitkid.com/prueba");
    expect(xml).not.toContain("lovable.app");
    // Mientras las legales sean noindex no deben aparecer
    expect(xml).not.toContain("/aviso-legal");
  });

  it("no quedan referencias a buckets de terceros ni /src/assets sin mapear", () => {
    const html = read("index.html");
    expect(html).not.toContain("storage.googleapis.com");
    expect(html).toContain('og:image" content="https://evolutfitkid.com/og-image.jpg"');
    expect(existsSync(join(DIST, "og-image.jpg"))).toBe(true);
  });

  it("las imágenes del prerender usan los assets hasheados del build", () => {
    const html = read("index.html");
    const urls = html.match(/\/(?:src\/)?assets\/[a-zA-Z0-9._-]+\.(?:jpg|png)/g) ?? [];
    const unhashed = urls.filter((u) => !/-[A-Za-z0-9_-]{8,}\.(jpg|png)$/.test(u));
    expect(unhashed).toEqual([]);
  });
});
