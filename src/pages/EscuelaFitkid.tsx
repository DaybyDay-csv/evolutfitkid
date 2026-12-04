import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const EscuelaFitkid = () => (
  <LandingPage
    h1="Grupo Escuela de FitKid (4 a 12 años)"
    seoTitle="Grupo Escuela FitKid 4-12 años | Danza y acrobacia en Ventorro del Cano"
    seoDescription="Grupo Escuela de Evolut FitKid para niñas y niños de 4 a 12 años: 2 horas semanales, progresión por niveles y exhibiciones. En Ventorro del Cano (Boadilla/Pozuelo). Clase de prueba gratis."
    eyebrow="Grupo Escuela · 4-12 años"
    intro={[
      "El grupo Escuela es la puerta de entrada al FitKid para niñas y niños de 4 a 12 años. No hace falta experiencia: se empieza desde cero y se progresa por niveles, con dos horas semanales y un ambiente donde cada evolución cuenta.",
      "La formación es física y artística a la vez: danza, flexibilidad, fuerza, elementos acrobáticos y trabajo en equipo, con exhibiciones de Navidad y fin de curso para vivir el escenario desde el principio.",
    ]}
    sections={[
      {
        heading: "Qué aprenden en Escuela",
        paragraphs: ["El objetivo es formar bailarines completos y versátiles:"],
        bullets: [
          "Técnica de danza y musicalidad.",
          "Fuerza y flexibilidad para una base física sólida.",
          "Elementos acrobáticos progresivos, siempre con supervisión técnica.",
          "Compañerismo, esfuerzo y trabajo en equipo.",
        ],
      },
      {
        heading: "Cómo es el día a día",
        paragraphs: [
          "Dos sesiones semanales, martes y jueves de 17:00 a 18:00. Cada alumno avanza a su ritmo: no se comparan niveles ni se presiona, pero se exige compromiso y constancia, que es lo que hace progresar.",
          "Las exhibiciones de Navidad y fin de curso son una parte importante del año: el niño vive el escenario en un entorno seguro, con su grupo y su entrenadora.",
        ],
      },
      {
        heading: "Si después quiere competir",
        paragraphs: [
          "Existe un camino competitivo oficial con la Organización de FitKid: cuando el alumno está preparado, puede pasar al grupo de Competición y preparar coreografías para campeonatos autonómicos, nacionales e internacionales. Sin prisas y sin que sea obligatorio.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela", rows: SCHEDULE.escuela }]}
    faqKeys={[1, 0, 3]}
    ctaTitle="Trae a tu hija o hijo a probar"
    ctaText="Dinos la edad y te proponemos un martes o un jueves para que venga a una sesión real del grupo Escuela. Gratis y sin compromiso."
  />
);

export default EscuelaFitkid;
