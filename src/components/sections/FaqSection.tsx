import { CONTACT } from "@/lib/siteConfig";
import { FAQ_ITEMS } from "@/lib/faq";

/**
 * Bloque visible de preguntas frecuentes (P1.5 de la auditoría SEO).
 * Las respuestas están duplicadas a propósito en el JSON-LD FAQPage de index.html:
 * Google exige que el contenido estructurado coincida con el visible.
 */
export const FaqSection = () => {
  return (
    <section id="faq" className="relative py-20 px-4 scroll-mt-28">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground uppercase tracking-wide">
          Preguntas Frecuentes
        </h2>
        <p className="mt-4 text-center text-muted-foreground">
          Lo que más nos preguntan las familias antes de la primera clase.
        </p>

        <div className="mt-10 space-y-6">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="rounded-xl border border-border/50 bg-secondary/20 p-5">
              <h3 className="text-base font-semibold text-foreground">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          ¿Te queda alguna duda?{" "}
          <a href={CONTACT.phoneLink} className="text-primary underline underline-offset-4">
            Escríbenos por WhatsApp
          </a>{" "}
          y te contestamos sin compromiso.
        </p>
      </div>
    </section>
  );
};
