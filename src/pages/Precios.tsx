import { LandingPage } from "@/components/landing/LandingPage";

const Precios = () => (
  <LandingPage
    h1="Precios y cuotas de Evolut FitKid"
    seoTitle="Precios y cuotas de la escuela de FitKid | Evolut FitKid"
    seoDescription="Primera clase gratuita. Cuota mensual según grupo y horas semanales: 2 h en Escuela, 4,5-5 h en Competición. Pide la tarifa exacta de tu grupo por WhatsApp, sin compromiso."
    eyebrow="Tarifas"
    intro={[
      "La primera clase es gratuita y sin compromiso, para que probéis antes de decidir. Después, la cuota mensual depende del grupo y de las horas semanales que entrena cada uno.",
      "No publicamos cifras porque cada grupo tiene una dedicación distinta y la tarifa exacta se confirma al inscribirse. Si quieres el número concreto para tu grupo, te lo damos por WhatsApp en la primera respuesta, sin compromiso.",
    ]}
    sections={[
      {
        heading: "Qué determina la cuota",
        paragraphs: [
          "La referencia es la dedicación semanal: Escuela entrena 2 horas semanales y Competición entre 4,5 y 5 horas repartidas en cinco franjas. Adultos y Premium entrenan en una franja semanal los viernes. La clase de prueba no tiene coste en ningún grupo.",
        ],
        bullets: [
          "Escuela (4-12 años): 2 horas semanales (martes y jueves, 17:00-18:00).",
          "Competición: 4,5 a 5 horas semanales en 5 franjas, más preparación de coreografías y licencia oficial.",
          "Adultos (+16): viernes de 17:30 a 19:00, grupo reducido.",
          "Premium (+30): viernes de 19:00 a 21:00.",
        ],
      },
      {
        heading: "Cómo pedir la tarifa exacta",
        paragraphs: [
          "Escríbenos por WhatsApp al +34 644 39 26 28 indicando el grupo que os interesa (y la edad, si es para Escuela o Competición). Te contestamos con la cuota mensual de ese grupo y la disponibilidad de la clase de prueba gratuita.",
          "También puedes escribirnos a Info@evolutfitkid.com con la misma información.",
        ],
      },
      {
        heading: "Qué incluye la experiencia",
        paragraphs: ["Más allá de las horas de clase, el club ofrece:"],
        bullets: [
          "Progresión por niveles, no grupos fijos de por vida.",
          "Exhibiciones de Navidad y fin de curso para el grupo Escuela.",
          "Camino competitivo oficial con licencia de la Organización de FitKid para quien lo quiera.",
          "Grupos reducidos y trato cercano en Adultos y Premium.",
        ],
      },
    ]}
    faqKeys={[2, 3]}
    ctaTitle="Pide la tarifa de tu grupo"
    ctaText="Dinos qué grupo os interesa y te pasamos la cuota exacta por WhatsApp, además de la primera clase gratuita."
  />
);

export default Precios;
