// Function catch-all de Cloudflare Pages (P0.2/P0.4 de la auditoría).
// _redirects no sirve aquí: se evalúa ANTES que los assets y no puede devolver 404.
// 1) www -> apex, 2) sirve los HTML prerenderizados (la barra final la
// normaliza el propio handler estático de Pages), 3) 404 real + noindex.

export const onRequest = async (context) => {
  const url = new URL(context.request.url);

  // Un solo host: www -> apex
  if (url.hostname.startsWith("www.")) {
    url.hostname = url.hostname.slice(4);
    return Response.redirect(url.toString(), 301);
  }

  // Normalizar barra final (excepto la raíz)
  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
    return Response.redirect(url.toString(), 301);
  }

  // Servir el asset estático si existe (aquí entran los HTML prerenderizados).
  // OJO: no normalizamos la barra final nosotros — el handler estático de Pages
  // ya redirige /ruta -> /ruta/ (308) y mezclar ambas reglas crea un bucle.
  const res = await context.next();
  if (res.status !== 404) return res;

  // Ruta desconocida: 404.html generado en el build, con noindex.
  // Se pide /404 (sin extensión): el handler de Pages redirige /404.html -> /404.
  const notFound = await context.env.ASSETS.fetch(
    new Request(new URL("/404", url), context.request)
  );
  const html = await notFound.text();
  return new Response(html, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
};
