import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL, CONTACT } from "@/lib/siteConfig";

const PoliticaPrivacidad = () => (
  <LegalPage
    title="Política de Privacidad"
    intro="Tu privacidad es importante para nosotros. Esta política explica qué datos personales tratamos en relación con este sitio web, con qué finalidad, sobre qué base legal y cómo puedes ejercer tus derechos, de conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD)."
  >
    <LegalSection title="1. Responsable del tratamiento">
      <ul>
        <li><strong className="text-foreground">Responsable:</strong> {LEGAL.titular} ({LEGAL.cif})</li>
        <li><strong className="text-foreground">Domicilio:</strong> {LEGAL.domicilio}</li>
        <li><strong className="text-foreground">Correo electrónico:</strong> <a href={LEGAL.emailLink}>{LEGAL.email}</a></li>
        <li><strong className="text-foreground">Teléfono / WhatsApp:</strong> <a href={CONTACT.phoneLink}>{LEGAL.telefono}</a></li>
      </ul>
    </LegalSection>

    <LegalSection title="2. Datos que tratamos y finalidades">
      <p>
        Este sitio web no incorpora formularios propios ni sistemas de registro. Los datos
        personales que tratamos proceden de los canales de contacto que el usuario utiliza
        voluntariamente:
      </p>
      <ul>
        <li>
          <strong className="text-foreground">Contacto por WhatsApp, teléfono o correo electrónico:</strong>
          {" "}nombre, número de teléfono o correo y el contenido de tu mensaje. Finalidad: atender tu
          consulta y gestionar la solicitud de clase de prueba o información sobre los grupos.
          Base jurídica: aplicación de medidas precontractuales solicitadas por el interesado (art. 6.1.b RGPD).
        </li>
        <li>
          <strong className="text-foreground">Alumnado y familias:</strong> los datos necesarios para la gestión
          de la actividad (identificación del alumno y del tutor, contacto, y en su caso autorizaciones)
          se tratan en el momento de la inscripción, no a través de esta web. Base jurídica: relación
          contractual y consentimiento del tutor legal para menores.
        </li>
        <li>
          <strong className="text-foreground">Imágenes y vídeos:</strong> fotografías o vídeos de actividades,
          exhibiciones y competiciones solo se publican en esta web o en redes sociales con autorización
          previa de la persona afectada o de su tutor legal. Puedes retirar esa autorización en cualquier
          momento escribiendo a <a href={LEGAL.emailLink}>{LEGAL.email}</a>.
        </li>
      </ul>
    </LegalSection>

    <LegalSection title="3. Protección de menores">
      <p>
        Los servicios de Evolut FitKid van dirigidos a menores de edad con autorización de sus
        padres, madres o tutores legales. Cualquier dato relativo a un menor solo se trata con el
        consentimiento del titular de la patria potestad. Los menores no deben facilitar datos
        personales a través de los canales de contacto sin autorización de su tutor.
      </p>
    </LegalSection>

    <LegalSection title="4. Plazo de conservación">
      <p>
        Los datos de contacto se conservan mientras sea necesario para atender tu consulta y,
        en caso de inscribirse en la actividad, durante la vigencia de la relación y los plazos
        legales aplicables (por ejemplo, facturación). Las autorizaciones de imagen se conservan
        mientras la imagen esté publicada o hasta que se retiren.
      </p>
    </LegalSection>

    <LegalSection title="5. Destinatarios y comunicaciones de datos">
      <p>No se ceden datos personales a terceros salvo en los siguientes supuestos:</p>
      <ul>
        <li><strong className="text-foreground">WhatsApp (Meta Platforms Ireland Ltd.)</strong> y
        <strong className="text-foreground"> Instagram</strong>: canales de contacto y publicación elegidos
        por ti o autorizados expresamente. Su tratamiento se rige por las políticas de dichas plataformas.</li>
        <li><strong className="text-foreground">Google Maps</strong>: el mapa incrustado en la sección de
        ubicación es un servicio de Google. Su uso implica la transferencia de datos técnicos a Google
        según su propia política de privacidad.</li>
        <li>Prestadores necesarios para la actividad (gestoría/asesoría, administración electrónica)
        en calidad de encargados del tratamiento.</li>
        <li>Autoridades públicas cuando lo exija la ley.</li>
      </ul>
    </LegalSection>

    <LegalSection title="6. Tus derechos">
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación
        del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento,
        escribiendo a <a href={LEGAL.emailLink}>{LEGAL.email}</a> identificándote suficientemente.
        También puedes presentar una reclamación ante la Agencia Española de Protección de Datos
        (www.aepd.es). Puedes consultar además nuestra página de{" "}
        <a href="/eliminar-datos">instrucciones para la eliminación de datos</a>.
      </p>
    </LegalSection>

    <LegalSection title="7. Seguridad">
      <p>
        El responsable aplica medidas técnicas y organizativas apropiadas para proteger los
        datos personales frente a pérdida, uso indebido o acceso no autorizado, acordes con el
        riesgo y los recursos disponibles.
      </p>
    </LegalSection>
  </LegalPage>
);

export default PoliticaPrivacidad;
