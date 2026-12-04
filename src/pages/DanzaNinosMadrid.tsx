import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const DanzaNinosMadrid = () => (
  <LandingPage
    h1="Danza para niños en Madrid: FitKid en Ventorro del Cano"
    seoTitle="Danza para niños en Madrid | Escuela de FitKid en Ventorro del Cano"
    seoDescription="Clases de danza dentro del FitKid para niñas y niños de 4 a 12 años: técnica de baile, musicalidad y expresión corporal. En Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón."
    eyebrow="Escuela 4-12 años"
    intro={[
      "Si buscas clases de danza para tu hija o hijo en Madrid, el FitKid es una forma más completa de aprender a bailar: trabaja técnica de danza y musicalidad, pero también fuerza, flexibilidad y elementos acrobáticos que hacen al niño un bailarín más versátil.",
      "En Evolut FitKid, en Ventorro del Cano (entre Boadilla del Monte y Pozuelo de Alarcón), el grupo Escuela admite de 4 a 12 años y no hace falta experiencia previa: se empieza desde cero y se progresa por niveles.",
    ]}
    sections={[
      {
        heading: "Qué parte de danza se trabaja",
        paragraphs: [
          "El FitKid no es gimnasia artística ni danza clásica: es una disciplina propia en la que la danza es una de las patas centrales. Los alumnos aprenden coordinación, musicalidad, expresión corporal y trabajo en equipo mientras preparan coreografías.",
          "Además del FitKid, en competición se puede optar por otras especialidades de baile como Dance Show, Danza Urbana y Fantasía, de modo que el alumno que quiere bailar encuentra un camino amplio y variado.",
        ],
      },
      {
        heading: "Por qué no solo danza",
        paragraphs: [
          "La diferencia respecto a una escuela de baile tradicional es que aquí el niño desarrolla a la vez las capacidades físicas que sostienen al bailarín: flexibilidad, fuerza y control corporal. Esa base acrobática se nota después en la calidad de los saltos, los equilibrios y la resistencia en el escenario.",
        ],
      },
      {
        heading: "Una progresión pensada para niños",
        paragraphs: ["En el grupo Escuela el trabajo es gradual y con objetivos claros:"],
        bullets: [
          "2 horas semanales en horario de tarde, martes y jueves de 17:00 a 18:00.",
          "Progresión por niveles: cada alumno avanza a su ritmo, no se compara con otros.",
          "Exhibiciones de Navidad y fin de curso para vivir el escenario desde el principio.",
          "Ambiente cercano, con atención al proceso individual de cada niña y niño.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela", rows: SCHEDULE.escuela }]}
    faqKeys={[0, 1, 3]}
    ctaTitle="Ven a probar una clase de danza"
    ctaText="Cuéntanos la edad de tu hija o hijo y te proponemos un día para que venga a una sesión real del grupo Escuela. Gratis y sin compromiso."
  />
);

export default DanzaNinosMadrid;
