// Metadatos de todas las rutas de la web (SEO).
// Usado por scripts/postbuild-routes.mjs para generar el HTML por ruta y el sitemap.
// Las legales quedan en noindex mientras el CIF y el domicilio fiscal estén sin confirmar
// (siteConfig.ts:135). Cuando lleguen, cámbialas a "index, follow" y añade sitemap: true.

export const SITE = "https://evolutfitkid.com";
export const LASTMOD = "2026-12-05";

export const ROUTES = [
  {
    path: "/",
    title: "Escuela de FitKid, Danza y Acrobacia en Madrid | Boadilla · Pozuelo | Evolut FitKid",
    description:
      "Escuela y club de FitKid (danza + acrobacia) en Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón. Grupos de 4 a 12 años, competición, adultos y +30. Clase de prueba gratuita.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/que-es-el-fitkid",
    title: "Qué es el FitKid: danza y acrobacia en Madrid | Evolut FitKid",
    description:
      "El FitKid combina danza y acrobacia: técnica de baile, flexibilidad, fuerza y elementos acrobáticos. Escuela en Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/prueba",
    title: "Clase de prueba gratuita de FitKid en Madrid | Evolut FitKid",
    description:
      "Primera clase de FitKid gratis y sin compromiso en Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón. Grupos de 4 a 12 años, competición, adultos y +30. Reserva por WhatsApp.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/precios",
    title: "Precios y cuotas de la escuela de FitKid | Evolut FitKid",
    description:
      "Primera clase gratuita. Cuota mensual según grupo y horas semanales: 2 h en Escuela, 4,5-5 h en Competición. Pide la tarifa exacta de tu grupo por WhatsApp, sin compromiso.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/clases-de-danza-para-ninos-madrid",
    title: "Danza para niños en Madrid | Escuela de FitKid en Ventorro del Cano",
    description:
      "Clases de danza dentro del FitKid para niñas y niños de 4 a 12 años: técnica de baile, musicalidad y expresión corporal. En Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/gimnasia-artistica-ninos-boadilla",
    title: "Gimnasia y acrobacia para niños en Boadilla del Monte | Evolut FitKid",
    description:
      "Base gimnástica y acrobacia dentro del FitKid en Ventorro del Cano (Boadilla/Pozuelo). Entrenadora con maestría en gimnasia artística. Grupos de 4 a 12 años y competición.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/fitkid-boadilla-del-monte",
    title: "FitKid en Boadilla del Monte | Escuela Evolut FitKid en Ventorro del Cano",
    description:
      "Escuela de FitKid junto a Boadilla del Monte: Calle Batres 10B, Ventorro del Cano. Grupos de 4 a 12 años, competición, adultos y +30. Primera clase gratuita.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/fitkid-pozuelo-de-alarcon",
    title: "FitKid en Pozuelo de Alarcón | Escuela Evolut FitKid en Ventorro del Cano",
    description:
      "Escuela de FitKid junto a Pozuelo de Alarcón: Calle Batres 10B, Ventorro del Cano. Danza y acrobacia para niños de 4 a 12 años, competición y adultos. Primera clase gratuita.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/fitkid-adultos-madrid",
    title: "FitKid para adultos en Madrid | Acrobacia y danza desde cero | Evolut FitKid",
    description:
      "Grupos Adultos (+16) y Premium (+30) en Ventorro del Cano, entre Boadilla y Pozuelo. Técnica, acrobacia y danza sin experiencia previa. Viernes por la tarde. Primera clase gratis.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/escuela-fitkid-4-12",
    title: "Grupo Escuela FitKid 4-12 años | Danza y acrobacia en Ventorro del Cano",
    description:
      "Grupo Escuela de Evolut FitKid para niñas y niños de 4 a 12 años: 2 horas semanales, progresión por niveles y exhibiciones. En Ventorro del Cano (Boadilla/Pozuelo). Clase de prueba gratis.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/competicion-fitkid",
    title: "Grupo de Competición FitKid | Camino oficial en Madrid | Evolut FitKid",
    description:
      "Grupo de Competición de Evolut FitKid: 4,5 a 5 horas semanales, licencia oficial de FitKid y campeonatos autonómicos, nacionales e internacionales. En Ventorro del Cano (Madrid).",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/premium-30",
    title: "Grupo Premium +30 | Danza y acrobacia para adultos en Madrid | Evolut FitKid",
    description:
      "Grupo Premium (+30) de Evolut FitKid: técnica, acondicionamiento y danza los viernes de 19:00 a 21:00 en Ventorro del Cano. Sin experiencia previa y con opción de competición.",
    robots: "index, follow",
    sitemap: true,
  },
  {
    path: "/aviso-legal",
    title: "Aviso legal | Evolut FitKid",
    description:
      "Aviso legal de Evolut FitKid, escuela y club de FitKid en Ventorro del Cano (Boadilla del Monte / Pozuelo de Alarcón, Madrid).",
    robots: "noindex, follow",
    sitemap: false,
  },
  {
    path: "/politica-de-privacidad",
    title: "Política de privacidad | Evolut FitKid",
    description: "Política de privacidad y tratamiento de datos personales de Evolut FitKid.",
    robots: "noindex, follow",
    sitemap: false,
  },
  {
    path: "/condiciones-de-servicio",
    title: "Condiciones de servicio | Evolut FitKid",
    description: "Condiciones de servicio de las clases y grupos de Evolut FitKid.",
    robots: "noindex, follow",
    sitemap: false,
  },
  {
    path: "/politica-de-cookies",
    title: "Política de cookies | Evolut FitKid",
    description: "Qué cookies usa evolutfitkid.com y cómo puedes configurarlas.",
    robots: "noindex, follow",
    sitemap: false,
  },
  {
    path: "/eliminar-datos",
    title: "Eliminación de datos | Evolut FitKid",
    description: "Cómo solicitar la eliminación de tus datos personales en Evolut FitKid.",
    robots: "noindex, follow",
    sitemap: false,
  },
];
