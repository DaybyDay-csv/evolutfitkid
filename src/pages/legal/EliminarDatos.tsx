import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL, CONTACT } from "@/lib/siteConfig";

const EliminarDatos = () => (
  <LegalPage
    title="Eliminación de Datos"
    intro="Cómo solicitar la eliminación de tus datos personales de Evolut FitKid. Cualquier persona puede pedirnos, en cualquier momento y de forma gratuita, que suprimamos sus datos personales."
  >
    <LegalSection title="1. Canales para solicitar la eliminación">
      <p>Puedes solicitar la eliminación de tus datos por cualquiera de estos canales:</p>
      <ul>
        <li>
          <strong className="text-foreground">Correo electrónico:</strong>{" "}
          <a href={LEGAL.emailLink}>{LEGAL.email}</a> — asunto sugerido: «Eliminación de datos».
        </li>
        <li>
          <strong className="text-foreground">WhatsApp:</strong>{" "}
          <a href={CONTACT.phoneLink}>{LEGAL.telefono}</a> — indicando tu nombre y el motivo.
        </li>
        <li>
          <strong className="text-foreground">Presencialmente:</strong> durante las clases o
          reuniones en {LEGAL.domicilio}.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="2. Qué incluir en la solicitud">
      <ul>
        <li>Tu nombre y apellidos (y, si aplica, los del menor cuyos datos se solicitan eliminar).</li>
        <li>El teléfono o correo con el que contactaste con nosotros, para poder localizar tus datos.</li>
        <li>Opcionalmente, qué datos concretos deseas eliminar (p. ej. «solo las fotos», «todo»).</li>
      </ul>
    </LegalSection>

    <LegalSection title="3. Qué datos eliminamos y qué conservamos">
      <ul>
        <li>
          <strong className="text-foreground">Eliminamos:</strong> datos de contacto y de mensajes
          (WhatsApp, teléfono, correo), la información asociada a tu solicitud o inscripción y las
          fotografías o vídeos en los que aparezcas que hubieran sido publicados con tu
          autorización (incluidos Instagram y esta web).
        </li>
        <li>
          <strong className="text-foreground">Excepciones:</strong> los datos que exista obligación
          legal de conservar (por ejemplo, facturas o documentos contables, durante sus plazos
          legales) o que sean necesarios para reclamar o defender reclamaciones. Estos datos se
          bloquean y dejan de utilizarse para ningún fin.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="4. Plazo de respuesta">
      <p>
        Atenderemos tu solicitud y te confirmaremos la eliminación en un plazo máximo de{" "}
        <strong className="text-foreground">30 días</strong> desde su recepción, conforme al RGPD.
        Habitualmente la confirmación llega en pocos días laborables.
      </p>
    </LegalSection>

    <LegalSection title="5. Si contactaste a través de Meta (Facebook / Instagram)">
      <p>
        Si interactuaste con Evolut FitKid desde tu cuenta de Facebook o Instagram, también puedes
        gestionar o eliminar esa actividad desde tu propia cuenta: Configuración y privacidad →
        Actividad → Conexiones → «Apps y sitios web», donde puedes eliminar la actividad de una
        app concreta. Esa acción es independiente y complementaria a la solicitud que nos dirijas.
      </p>
    </LegalSection>

    <LegalSection title="6. Revocación de autorización de imagen">
      <p>
        Para retirar específicamente la autorización de uso de imagen (fotos y vídeos publicados),
        puedes usar el mismo correo indicado arriba indicando «Retirada de imagen». Las
        publicaciones afectadas se retirarán de la web y de las redes sociales del club.
      </p>
    </LegalSection>
  </LegalPage>
);

export default EliminarDatos;
