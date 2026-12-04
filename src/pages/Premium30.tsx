import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const Premium30 = () => (
  <LandingPage
    h1="Grupo Premium (+30): danza y acrobacia para adultos"
    seoTitle="Grupo Premium +30 | Danza y acrobacia para adultos en Madrid | Evolut FitKid"
    seoDescription="Grupo Premium (+30) de Evolut FitKid: técnica, acondicionamiento y danza los viernes de 19:00 a 21:00 en Ventorro del Cano. Sin experiencia previa y con opción de competición."
    eyebrow="Premium +30"
    intro={[
      "El grupo Premium (+30) es para quien quiere moverse, aprender técnica y disfrutar de la danza sin importar la edad ni el nivel de partida. Se trabaja acondicionamiento físico, danza y expresión corporal en un ambiente sin juicios.",
      "Es también un espacio de desconexión personal y de pertenencia: un grupo reducido donde cada uno entrena a su ritmo y celebra el progreso de los demás.",
    ]}
    sections={[
      {
        heading: "Qué se trabaja",
        paragraphs: [
          "Técnica y acondicionamiento físico como base, con progresiones acrobáticas adaptadas, y danza y expresión corporal para desarrollar musicalidad y disfrute del movimiento.",
          "No hace falta experiencia previa en danza ni en acrobacia: el grupo parte de cero y cada alumno construye su propio camino.",
        ],
      },
      {
        heading: "Y si quieres competir",
        paragraphs: [
          "El grupo Premium tiene la posibilidad de incorporarse al equipo de competición: no es obligatorio ni el objetivo de todos, pero está ahí para quien lo quiera. La licencia y el camino son los oficiales de la Organización de FitKid.",
        ],
      },
      {
        heading: "Cuándo y dónde",
        paragraphs: [
          "Los viernes de 19:00 a 21:00, en Calle Batres 10B, Ventorro del Cano (entre Boadilla del Monte y Pozuelo de Alarcón), con parking sencillo en la zona. La primera clase es gratuita, así que puedes probar antes de decidir.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Premium", rows: SCHEDULE.premium }]}
    faqKeys={[9, 6, 3]}
    ctaTitle="Prueba el grupo Premium gratis"
    ctaText="Dinos que te interesa Premium y te proponemos un viernes para venir a una sesión con el grupo. Sin experiencia y sin compromiso."
  />
);

export default Premium30;
