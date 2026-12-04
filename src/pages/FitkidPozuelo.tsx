import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const FitkidPozuelo = () => (
  <LandingPage
    h1="Escuela de FitKid cerca de Pozuelo de Alarcón"
    seoTitle="FitKid en Pozuelo de Alarcón | Escuela Evolut FitKid en Ventorro del Cano"
    seoDescription="Escuela de FitKid junto a Pozuelo de Alarcón: Calle Batres 10B, Ventorro del Cano. Danza y acrobacia para niños de 4 a 12 años, competición y adultos. Primera clase gratuita."
    eyebrow="Pozuelo de Alarcón · Madrid"
    intro={[
      "Evolut FitKid está en Calle Batres 10B, Ventorro del Cano, en el corredor entre Boadilla del Monte y Pozuelo de Alarcón. Es la escuela de FitKid de referencia para las familias de Pozuelo de Alarcón y de los municipios del noroeste de Madrid.",
      "El FitKid mezcla danza y acrobacia en una sola disciplina, y se oferta en cuatro grupos: Escuela (4 a 12 años), Competición, Adultos (+16) y Premium (+30). La primera clase es gratuita y sin compromiso.",
    ]}
    sections={[
      {
        heading: "Dónde estamos",
        paragraphs: [
          "Calle Batres 10B, Ventorro del Cano. El acceso en coche es sencillo y hay parking fácil en la zona. Podéis coordinar una visita a las instalaciones con Belén antes de la primera clase, por WhatsApp.",
          "Vienen familias de Pozuelo de Alarcón, Boadilla del Monte, Alcorcón, Majadahonda y Villaviciosa de Odón.",
        ],
      },
      {
        heading: "Una actividad que combina dos mundos",
        paragraphs: [
          "Si tu hija o hijo duda entre danza y gimnasia, el FitKid le da las dos cosas: técnica de baile, flexibilidad, fuerza y elementos acrobáticos en una misma coreografía. Y si le interesa competir, hay un camino oficial con licencia y campeonatos autonómicos, nacionales e internacionales.",
        ],
        bullets: [
          "Escuela desde los 4 años, sin experiencia previa.",
          "Competición para alumnas con experiencia y compromiso semanal.",
          "Adultos y Premium para empezar de cero a cualquier edad.",
        ],
      },
      {
        heading: "Horarios",
        paragraphs: [
          "Escuela entrena martes y jueves de 17:00 a 18:00. Competición entrena entre 4,5 y 5 horas semanales en cinco franjas. Adultos entrena los viernes de 17:30 a 19:00 y Premium de 19:00 a 21:00.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela", rows: SCHEDULE.escuela }]}
    faqKeys={[5, 0, 3]}
    ctaTitle="Ven a probar desde Pozuelo"
    ctaText="Cuéntanos la edad y el grupo que os interesa. Te proponemos día y hora para venir a una sesión real, gratis y sin compromiso."
  />
);

export default FitkidPozuelo;
