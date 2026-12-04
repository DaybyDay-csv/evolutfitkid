import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const GimnasiaArtisticaBoadilla = () => (
  <LandingPage
    h1="Gimnasia y acrobacia para niños en Boadilla del Monte"
    seoTitle="Gimnasia y acrobacia para niños en Boadilla del Monte | Evolut FitKid"
    seoDescription="Base gimnástica y acrobacia dentro del FitKid en Ventorro del Cano (Boadilla/Pozuelo). Entrenadora con maestría en gimnasia artística. Grupos de 4 a 12 años y competición."
    eyebrow="Base gimnástica · Ventorro del Cano"
    intro={[
      "Si buscas una actividad de gimnasia para tu hija o hijo cerca de Boadilla del Monte, en Evolut FitKid trabajamos esa misma base —fuerza, flexibilidad, equilibrios y acrobacia— dentro del FitKid, la disciplina que la combina con la danza.",
      "La entrenadora, Belén, tiene maestría en gimnasia artística y 8 años en un equipo de alto rendimiento, así que la parte gimnástica se enseña con criterio técnico, no como un extra.",
    ]}
    sections={[
      {
        heading: "Qué se parece a la gimnasia y qué añade",
        paragraphs: [
          "En clase se trabajan elementos acrobáticos y control corporal propios de la gimnasia: flexibilidad, fuerza, equilibrios y progresiones de acrobacia. La diferencia es que esos elementos se integran en coreografías de danza, de modo que el niño aprende a usarlos con musicalidad y en equipo.",
          "Es una buena opción si tu hija disfruta con la parte física de la gimnasia pero también le gusta bailar, o si viene de danza y quiere ganar la base atlética que le falta.",
        ],
      },
      {
        heading: "Por qué la base de la entrenadora importa",
        paragraphs: [
          "Belén es doble grado en Fisioterapia y Ciencias de la Actividad Física y del Deporte, con maestría en gimnasia artística y Máster en formación del profesorado de Educación Física. Su trayectoria deportiva incluye 8 años en un equipo de alto rendimiento de gimnasia artística y 5 años como entrenadora y co-coordinadora en un club de FitKid en Madrid.",
          "Esa formación se traduce en progresiones seguras: primero la técnica básica y el control corporal, después la complejidad acrobática, siempre con acompañamiento cercano.",
        ],
      },
      {
        heading: "Grupos y horarios",
        paragraphs: [
          "El grupo Escuela (4 a 12 años) entrena 2 horas semanales, y el grupo de Competición (alumnas con experiencia) entre 4,5 y 5 horas semanales en cinco franjas. La clase de prueba es gratuita en cualquiera de los grupos.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela", rows: SCHEDULE.escuela }]}
    faqKeys={[0, 1, 6]}
    ctaTitle="Ven a probar la base gimnástica del FitKid"
    ctaText="Dinos la edad y si ha hecho gimnasia o danza antes. Te proponemos el grupo y el día para que pruebe una sesión real, gratis y sin compromiso."
  />
);

export default GimnasiaArtisticaBoadilla;
