import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL, CONTACT } from "@/lib/siteConfig";

const CondicionesServicio = () => (
  <LegalPage
    title="Condiciones de Servicio"
    intro="Estas condiciones regulan la relación entre Evolut FitKid y las personas que solicitan información o participan en sus actividades a través de los canales indicados en este sitio web."
  >
    <LegalSection title="1. Datos del prestador">
      <ul>
        <li><strong className="text-foreground">Titular de la actividad:</strong> {LEGAL.titular} ({LEGAL.cif})</li>
        <li><strong className="text-foreground">Domicilio de la actividad:</strong> {LEGAL.domicilio}</li>
        <li><strong className="text-foreground">Contacto:</strong> <a href={LEGAL.emailLink}>{LEGAL.email}</a> · <a href={CONTACT.phoneLink}>{LEGAL.telefono}</a></li>
      </ul>
    </LegalSection>

    <LegalSection title="2. Objeto del servicio">
      <p>
        Evolut FitKid presta servicios de enseñanza y entrenamiento de FitKid y disciplinas
        asociadas (danza, acrobacia, expresión corporal) en distintos grupos: Escuela (4-12 años),
        Competición, Adultos (+16) y Premium (+30). Este sitio web tiene carácter exclusivamente
        informativo y de contacto; la contratación formal de la actividad se completa de forma
        presencial o por los canales acordados con la escuela.
      </p>
    </LegalSection>

    <LegalSection title="3. Clase de prueba">
      <p>
        La clase de prueba es gratuita y sin compromiso. Su reserva se realiza por WhatsApp o
        los canales de contacto y está sujeta a disponibilidad de plazas en el grupo elegido.
        El responsable confirmará el día, la hora y cualquier indicación práctica (vestimenta,
        puntualidad, acompañamiento del menor).
      </p>
    </LegalSection>

    <LegalSection title="4. Inscripción, horarios y precios">
      <p>
        Los horarios publicados en esta web son orientativos y pueden modificarse durante la
        temporada (calendario de competiciones, festivos o disponibilidad de la instalación).
        Las cuotas, condiciones de inscripción y formas de pago se informan en el momento de
        la inscripción y quedan reflejadas en el documento de alta que se firma con la escuela.
      </p>
    </LegalSection>

    <LegalSection title="5. Menores de edad">
      <ul>
        <li>La inscripción de menores exige la autorización y los datos de contacto de su padre, madre o tutor legal.</li>
        <li>El tutor es responsable de la puntualidad, la recogida al término de la sesión y de comunicar cualquier incidencia médica relevante (lesiones, alergias, tratamientos).</li>
        <li>Las imágenes de menores solo se utilizan con autorización expresa del tutor, revocable en cualquier momento.</li>
      </ul>
    </LegalSection>

    <LegalSection title="6. Salud y actividad física">
      <p>
        La práctica de FitKid implica actividad física y acrobática. Es responsabilidad del
        alumno o de su tutor comunicar cualquier condición de salud relevante antes de iniciar
        la actividad y seguir las indicaciones de los entrenadores. Evolut FitKid adopta las
        medidas de prevención y seguridad razonables, pero la participación en la actividad
        supone la aceptación de sus riesgos inherentes, asumidos de forma voluntaria e informada.
      </p>
    </LegalSection>

    <LegalSection title="7. Derechos de imagen">
      <p>
        La participación en exhibiciones, rodajes de contenido para redes sociales y
        competiciones puede implicar la grabación de imágenes. La autorización para el uso de
        imagen se recoge de forma específica en el alta y puede retirarse escribiendo a{" "}
        <a href={LEGAL.emailLink}>{LEGAL.email}</a>.
      </p>
    </LegalSection>

    <LegalSection title="8. Cancelaciones y suspensión">
      <p>
        Evolut FitKid podrá reprogramar o suspender sesiones por causas ajenas a su control
        (disponibilidad de la instalación, incidencias, situaciones de fuerza mayor), buscando
        siempre la recuperación de la sesión o una alternativa equivalente.
      </p>
    </LegalSection>

    <LegalSection title="9. Modificación de las condiciones">
      <p>
        Estas condiciones pueden actualizarse para reflejar cambios en la actividad. La versión
        publicada en esta página es la vigente, con la fecha de última actualización indicada al
        inicio. Para cualquier duda: <a href={LEGAL.emailLink}>{LEGAL.email}</a>.
      </p>
    </LegalSection>
  </LegalPage>
);

export default CondicionesServicio;
