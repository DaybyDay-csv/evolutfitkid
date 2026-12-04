import { LandingPage } from "@/components/landing/LandingPage";

const QueEsElFitkid = () => (
  <LandingPage
    h1="¿Qué es el FitKid?"
    seoTitle="Qué es el FitKid: danza y acrobacia en Madrid | Evolut FitKid"
    seoDescription="El FitKid combina danza y acrobacia: técnica de baile, flexibilidad, fuerza y elementos acrobáticos. Escuela en Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón."
    eyebrow="Definición"
    intro={[
      "El FitKid es una disciplina que combina danza y acrobacia: técnica de baile, flexibilidad, fuerza y elementos acrobáticos en una misma coreografía. En Evolut FitKid, escuela y club en Ventorro del Cano (entre Boadilla del Monte y Pozuelo de Alarcón, Madrid), se practica desde los 4 años en cuatro grupos: Escuela (4-12), Competición, Adultos (+16) y Premium (+30).",
      "No es gimnasia artística ni danza clásica: es una especialidad propia, reconocida y con competiciones federadas, pensada para formar bailarines completos y versátiles.",
    ]}
    sections={[
      {
        heading: "En qué se diferencia de la danza y de la gimnasia",
        paragraphs: [
          "Si solo danzas, añades la parte atlética que te falta; si solo haces gimnasia, recuperas la expresión y la musicalidad que no trabaja un aparato. El FitKid entrena las dos cosas a la vez: un número de competición puede contener trabajo de flexibilidad, fuerza, saltos, equilibrios y coreografía de danza urbana o fantasía.",
          "En las competiciones, los participantes no solo pueden competir en FitKid, sino también en otras especialidades como Dance Show, Danza Urbana y Fantasía.",
        ],
      },
      {
        heading: "Qué se trabaja en clase",
        paragraphs: ["La formación es física y artística a la vez:"],
        bullets: [
          "Versatilidad: bailarines completos en múltiples disciplinas.",
          "Acrobacia: fusión de danza y elementos acrobáticos.",
          "Fuerza y flexibilidad: desarrollo físico integral.",
          "Danza y técnica: expresión corporal y musicalidad.",
          "Compañerismo: compromiso, esfuerzo y trabajo en equipo.",
        ],
      },
      {
        heading: "Quién enseña en Evolut FitKid",
        paragraphs: [
          "Belén, fundadora, coordinadora y entrenadora, tiene doble grado en Fisioterapia y Ciencias de la Actividad Física y del Deporte, maestría en gimnasia artística y Máster en formación del profesorado de Educación Física. Acredita 8 años en un equipo de alto rendimiento de gimnasia artística y 5 años como entrenadora y co-coordinadora en un club de FitKid en Madrid.",
        ],
      },
    ]}
    faqKeys={[0, 1, 6]}
  />
);

export default QueEsElFitkid;
