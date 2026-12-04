import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const FitkidAdultos = () => (
  <LandingPage
    h1="FitKid y acrobacia para adultos en Madrid"
    seoTitle="FitKid para adultos en Madrid | Acrobacia y danza desde cero | Evolut FitKid"
    seoDescription="Grupos Adultos (+16) y Premium (+30) en Ventorro del Cano, entre Boadilla y Pozuelo. Técnica, acrobacia y danza sin experiencia previa. Viernes por la tarde. Primera clase gratis."
    eyebrow="Adultos +16 y Premium +30"
    intro={[
      "Empezar de adulto no es empezar tarde. En Evolut FitKid hay dos grupos pensados para ti: Adultos (+16) y Premium (+30), ambos sin necesidad de experiencia previa en danza ni en acrobacia.",
      "El trabajo combina técnica, acondicionamiento físico y danza, en grupos reducidos y con progresiones adaptadas a cada persona. Es una actividad para mejorar fuerza, flexibilidad y coordinación mientras aprendes algo que disfrutas.",
    ]}
    sections={[
      {
        heading: "Dos grupos según lo que buscas",
        paragraphs: [
          "El grupo Adultos (+16) es para quien quiere técnica y acondicionamiento con ambiente cercano: se trabaja la base física y los elementos acrobáticos desde cero, sin exigencias previas.",
          "El grupo Premium (+30) añade danza y expresión corporal, y está pensado también como espacio de desconexión personal. Si después te apetece competir, existe la posibilidad de incorporarte al equipo de competición.",
        ],
      },
      {
        heading: "Por qué no necesitas experiencia",
        paragraphs: [
          "Nadie llega aquí sabiendo: el nivel de partida se adapta a cada persona, y las progresiones acrobáticas se construyen paso a paso, con la supervisión de una entrenadora formada en gimnasia artística y fisioterapia.",
          "El ambiente de grupo es cercano: aquí se empieza desde donde cada uno está, sin comparaciones ni prisas.",
        ],
      },
      {
        heading: "Cuándo entrenamos",
        paragraphs: [
          "Adultos entrena los viernes de 17:30 a 19:00 y Premium de 19:00 a 21:00. La escuela está en Calle Batres 10B, Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón, con parking sencillo en la zona.",
        ],
      },
    ]}
    schedule={[{ label: "Horarios de Adultos y Premium", rows: [...SCHEDULE.adultos, ...SCHEDULE.premium] }]}
    faqKeys={[9, 6, 3]}
    ctaTitle="Prueba una clase, gratis"
    ctaText="Dinos si te interesa Adultos o Premium y te proponemos un viernes para venir a probar con el grupo. Sin experiencia y sin compromiso."
  />
);

export default FitkidAdultos;
