import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL, CONTACT } from "@/lib/siteConfig";

const PoliticaCookies = () => (
  <LegalPage
    title="Política de Cookies"
    intro="Esta web es una landing informativa y, en la medida de lo posible, no utiliza cookies de seguimiento. Esta política explica qué cookies y tecnologías similares pueden utilizarse al visitar www.evolutfitkid.com."
  >
    <LegalSection title="1. ¿Qué son las cookies?">
      <p>
        Las cookies son pequeños archivos que se almacenan en tu dispositivo al visitar una web.
        Permiten, entre otras cosas, recordar tus preferencias, mantener la sesión o recoger
        información sobre la navegación. También pueden emplearse tecnologías similares como
        el almacenamiento local del navegador.
      </p>
    </LegalSection>

    <LegalSection title="2. Cookies utilizadas en esta web">
      <ul>
        <li>
          <strong className="text-foreground">Técnicas / imprescindibles:</strong> necesarias para
          el funcionamiento básico del sitio (por ejemplo, almacenamiento técnico del navegador).
          No recogen información con fines de marketing y no requieren consentimiento.
        </li>
        <li>
          <strong className="text-foreground">Cookies de terceros (contenidos incrustados):</strong>{" "}
          esta web incrusta contenidos de terceros, principalmente el mapa de Google Maps en la
          sección de ubicación. Cuando estos contenidos cargan, el proveedor puede instalar sus
          propias cookies o almacenamiento técnico en tu dispositivo. Ello se rige por la política
          de cookies y privacidad de cada proveedor (Google: policies.google.com).
        </li>
      </ul>
      <p>
        Esta web <strong className="text-foreground">no</strong> utiliza cookies analíticas,
        publicitarias ni de seguimiento propias, y no instala herramientas de terceros como
        Google Analytics en este momento. Si en el futuro se incorporasen, se actualizaría esta
        política y se solicitaría el consentimiento previo mediante el correspondiente banner.
      </p>
    </LegalSection>

    <LegalSection title="3. Cómo gestionar o eliminar las cookies">
      <p>Puedes permitir, bloquear o eliminar las cookies desde la configuración de tu navegador:</p>
      <ul>
        <li><strong className="text-foreground">Google Chrome:</strong> Configuración → Privacidad y seguridad → Cookies.</li>
        <li><strong className="text-foreground">Safari:</strong> Preferencias → Privacidad → Cookies.</li>
        <li><strong className="text-foreground">Firefox:</strong> Preferencias → Privacidad y seguridad → Cookies.</li>
        <li><strong className="text-foreground">Microsoft Edge:</strong> Configuración → Cookies y permisos del sitio.</li>
      </ul>
      <p>
        Ten en cuenta que bloquear todas las cookies puede afectar al funcionamiento de algunos
        contenidos incrustados (por ejemplo, el mapa de Google).
      </p>
    </LegalSection>

    <LegalSection title="4. Actualizaciones de esta política">
      <p>
        Esta política puede actualizarse. La versión vigente es la publicada en esta página,
        con la fecha de última actualización indicada al inicio. Dudas o ejercicios de derechos:{" "}
        <a href={LEGAL.emailLink}>{LEGAL.email}</a> · <a href={CONTACT.phoneLink}>{LEGAL.telefono}</a>.
      </p>
    </LegalSection>
  </LegalPage>
);

export default PoliticaCookies;
