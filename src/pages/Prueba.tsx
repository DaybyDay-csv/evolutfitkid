import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const Prueba = () => (
  <LandingPage
    h1="Reserva tu clase de prueba gratuita"
    seoTitle="Clase de prueba gratuita de FitKid en Madrid | Evolut FitKid"
    seoDescription="Primera clase de FitKid gratis y sin compromiso en Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón. Grupos de 4 a 12 años, competición, adultos y +30. Reserva por WhatsApp."
    eyebrow="Primera clase gratis"
    intro={[
      "Ven a probar una sesión real con el grupo que te interese, en su horario habitual, y conoce el método y al equipo sin compromiso. Es la mejor forma de decidir si el FitKid es lo que buscas.",
      "Para reservar solo necesitas decirnos por WhatsApp el nombre y la edad del alumno y el grupo que os interesa. Te confirmamos día y hora por ese mismo canal.",
    ]}
    sections={[
      {
        heading: "Así funciona la prueba",
        paragraphs: ["Tres pasos, sin formularios largos:"],
        bullets: [
          "1. Escríbenos por WhatsApp al +34 644 39 26 28 con el nombre, la edad y el grupo que os interesa.",
          "2. Te proponemos el día y la hora del grupo real, y te decimos qué ropa traer (deportiva cómoda y calcetín o zapatilla).",
          "3. Venís a Calle Batres 10B, Ventorro del Cano, y hacéis la sesión completa con el grupo. Sin compromiso después.",
        ],
      },
      {
        heading: "Elige tu grupo",
        paragraphs: ["Hay cuatro opciones, todas con clase de prueba gratuita:"],
        bullets: [
          "Escuela (4 a 12 años): 2 horas semanales, progresión por niveles y exhibiciones de Navidad y fin de curso.",
          "Competición: para alumnas con experiencia, 4,5 a 5 horas semanales y licencia oficial de FitKid.",
          "Adultos (+16): grupo reducido, técnica y acondicionamiento, sin experiencia previa.",
          "Premium (+30): técnica, acondicionamiento y danza, con posibilidad de equipo de competición.",
        ],
      },
      {
        heading: "Dónde estamos y cómo llegar",
        paragraphs: [
          "La escuela está en Calle Batres 10B, Ventorro del Cano, entre Boadilla del Monte y Pozuelo de Alarcón. Es accesible en coche y hay parking sencillo en la zona. Si queréis ver las instalaciones antes, coordinad una visita con Belén por WhatsApp.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Escuela (4-12 años)", rows: SCHEDULE.escuela }]}
    faqKeys={[3, 2, 5]}
    ctaTitle="Reserva tu clase de prueba ahora"
    ctaText="Dinos nombre, edad y grupo que os interesa por WhatsApp y te confirmamos el día. También por email si lo prefieres."
  />
);

export default Prueba;
