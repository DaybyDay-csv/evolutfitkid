import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL, CONTACT } from "@/lib/siteConfig";

const AvisoLegal = () => (
  <LegalPage
    title="Aviso Legal"
    intro="En cumplimiento del deber de información establecido en la Ley 34/2002, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web."
  >
    <LegalSection title="1. Identificación del titular">
      <ul>
        <li><strong className="text-foreground">Titular:</strong> {LEGAL.titular} ({LEGAL.cif})</li>
        <li><strong className="text-foreground">Domicilio:</strong> {LEGAL.domicilio}</li>
        <li><strong className="text-foreground">Correo electrónico:</strong> {LEGAL.email}</li>
        <li><strong className="text-foreground">Teléfono:</strong> {LEGAL.telefono}</li>
        <li><strong className="text-foreground">Sitio web:</strong> {LEGAL.web}</li>
      </ul>
    </LegalSection>

    <LegalSection title="2. Objeto">
      <p>
        Este sitio web tiene carácter informativo: presenta la actividad de Evolut FitKid
        (escuela y club de FitKid), sus grupos, horarios y condiciones de contacto, y permite
        al usuario solicitar información o reservar una clase de prueba a través de los
        canales indicados (WhatsApp, correo electrónico y redes sociales).
      </p>
    </LegalSection>

    <LegalSection title="3. Condiciones de uso">
      <p>
        El acceso y uso de este sitio web atribuye la condición de usuario e implica la
        aceptación de estas condiciones. El usuario se compromete a hacer un uso adecuado
        de los contenidos y servicios ofrecidos, absteniéndose de emplearlos para actividades
        ilícitas o que puedan dañar los derechos de terceros.
      </p>
    </LegalSection>

    <LegalSection title="4. Responsabilidad">
      <p>
        El titular no se responsabiliza de los daños que pudieran derivarse de interferencias,
        omisiones, interrupciones o desconexiones ajenas a su control, ni del uso que los
        usuarios hagan de la información publicada. La información sobre horarios, grupos y
        precios es orientativa y puede actualizarse; en caso de duda se recomienda confirmar
        por los canales de contacto.
      </p>
    </LegalSection>

    <LegalSection title="5. Propiedad intelectual e industrial">
      <p>
        Todos los contenidos de este sitio web (textos, fotografías, vídeos, logotipos, marcas
        y diseño gráfico) son titularidad del titular del sitio o de terceros que han autorizado
        su uso, y están protegidos por la normativa de propiedad intelectual e industrial.
        Queda prohibida su reproducción, distribución o transformación sin autorización expresa.
      </p>
    </LegalSection>

    <LegalSection title="6. Enlaces a sitios de terceros">
      <p>
        Este sitio puede contener enlaces o contenidos incrustados de terceros (por ejemplo,
        Instagram, WhatsApp o Google Maps). El titular no controla ni asume responsabilidad
        por los contenidos, políticas de privacidad o prácticas de dichos sitios. El acceso a
        ellos está sujeto a las condiciones propias de cada plataforma.
      </p>
    </LegalSection>

    <LegalSection title="7. Legislación aplicable">
      <p>
        Estas condiciones se rigen por la legislación española. Para cualquier controversia,
        las partes se someten a los juzgados y tribunales que resulten competentes conforme
        a derecho. Para cualquier comunicación puede escribirse a <a href={LEGAL.emailLink}>{LEGAL.email}</a>
        {" "}o por WhatsApp al <a href={CONTACT.phoneLink}>{LEGAL.telefono}</a>.
      </p>
    </LegalSection>
  </LegalPage>
);

export default AvisoLegal;
