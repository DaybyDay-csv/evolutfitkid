import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const FitkidBoadilla = () => (
  <LandingPage
    h1="Escuela de FitKid cerca de Boadilla del Monte"
    seoTitle="FitKid en Boadilla del Monte | Escuela Evolut FitKid en Ventorro del Cano"
    seoDescription="Escuela de FitKid junto a Boadilla del Monte: Calle Batres 10B, Ventorro del Cano. Grupos de 4 a 12 años, competición, adultos y +30. Primera clase gratuita."
    eyebrow="Boadilla del Monte · Madrid"
    intro={[
      "Evolut FitKid es la escuela de FitKid de la zona: estamos en Calle Batres 10B, Ventorro del Cano, en el corredor entre Boadilla del Monte y Pozuelo de Alarcón. Muchas de nuestras familias vienen precisamente de Boadilla del Monte y de los municipios vecinos.",
      "El FitKid combina danza y acrobacia, y se oferta en cuatro grupos: Escuela (4 a 12 años), Competición, Adultos (+16) y Premium (+30). La primera clase es gratuita, así que lo más fácil es venir a probar antes de decidir.",
    ]}
    sections={[
      {
        heading: "Dónde estamos",
        paragraphs: [
          "Calle Batres 10B, Ventorro del Cano. Se llega en coche con facilidad y hay parking sencillo en la zona. Si queréis conocer las instalaciones antes de la primera clase, coordinad una visita con Belén por WhatsApp.",
          "Además de Boadilla del Monte, vienen familias de Pozuelo de Alarcón, Alcorcón, Majadahonda y Villaviciosa de Odón.",
        ],
      },
      {
        heading: "Qué encontrará tu hija o hijo",
        paragraphs: [
          "Una escuela de danza y acrobacia con camino competitivo oficial: quien quiera competir lo hace con licencia de la Organización de FitKid, y quien quiera bailar y hacer deporte sin competir también tiene su grupo.",
        ],
        bullets: [
          "Progresión por niveles, desde cero.",
          "Exhibiciones de Navidad y fin de curso.",
          "Ambiente cercano: cada evolución cuenta, no hay comparaciones.",
          "Posibilidad de pasar a competición cuando el alumno está preparado.",
        ],
      },
      {
        heading: "Horarios",
        paragraphs: [
          "Escuela entrena martes y jueves de 17:00 a 18:00. Competición reparte 4,5 a 5 horas semanales en cinco franjas (martes, jueves, lunes, miércoles y sábados). Adultos y Premium entrenan los viernes por la tarde.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela", rows: SCHEDULE.escuela }]}
    faqKeys={[5, 1, 3]}
    ctaTitle="Ven a probar desde Boadilla"
    ctaText="Dinos de qué grupo os interesa y la edad del alumno. Te proponemos día y hora para venir a una sesión real, gratis y sin compromiso."
  />
);

export default FitkidBoadilla;
