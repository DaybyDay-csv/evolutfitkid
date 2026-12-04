import { LandingPage } from "@/components/landing/LandingPage";
import { SCHEDULE } from "@/lib/siteConfig";

const CompeticionFitkid = () => (
  <LandingPage
    h1="Grupo de Competición de FitKid"
    seoTitle="Grupo de Competición FitKid | Camino oficial en Madrid | Evolut FitKid"
    seoDescription="Grupo de Competición de Evolut FitKid: 4,5 a 5 horas semanales, licencia oficial de FitKid y campeonatos autonómicos, nacionales e internacionales. En Ventorro del Cano (Madrid)."
    eyebrow="Competición · Camino oficial"
    intro={[
      "El grupo de Competición es para alumnas con experiencia que quieren ir un paso más allá: 4,5 a 5 horas semanales de entrenamiento, preparación de coreografías y licencia oficial con la Organización de FitKid.",
      "No es solo entrenar más horas: es comprometerse con un camino de competición a medio-largo plazo, con objetivos claros y el acompañamiento de una entrenadora con trayectoria en alto rendimiento.",
    ]}
    sections={[
      {
        heading: "Qué implica el camino competitivo",
        paragraphs: [
          "La licencia oficial de la Organización de FitKid abre la puerta a competiciones autonómicas, nacionales e internacionales. Además de FitKid, se puede competir en especialidades como Dance Show, Danza Urbana y Fantasía.",
          "El grupo prepara coreografías con criterio técnico y artístico, y aprende a trabajar bajo la presión real de un campeonato: ensayos, ajustes y trabajo en equipo.",
        ],
      },
      {
        heading: "A quién va dirigido",
        paragraphs: [
          "A alumnas con experiencia previa en FitKid, danza o acrobacia, que asumen un compromiso semanal real de entrenamiento y asistencia. Si vienes de la Escuela de Evolut, el paso se hace cuando estás preparada, no por edad.",
        ],
        bullets: [
          "5 franjas semanales entre semana y sábados.",
          "Preparación de coreografías de competición.",
          "Licencia oficial de FitKid.",
          "Seguimiento individual de objetivos a medio-largo plazo.",
        ],
      },
      {
        heading: "Horarios del grupo",
        paragraphs: [
          "El grupo entrena martes y jueves (Equipo Baby), lunes y miércoles (Equipos Kid y Junior-Adulto) y sábados por la mañana. La dedicación total es de 4,5 a 5 horas semanales.",
        ],
      },
    ]}
    schedule={[{ label: "Horario del grupo Competición", rows: SCHEDULE.competicion }]}
    faqKeys={[8, 0, 3]}
    ctaTitle="Hablemos de tu nivel y de tus objetivos"
    ctaText="Cuéntanos la experiencia de la alumna y qué busca. Te decimos si el grupo de Competición encaja y cómo probar una sesión."
  />
);

export default CompeticionFitkid;
