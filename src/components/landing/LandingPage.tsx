import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { BackgroundElements } from "@/components/BackgroundElements";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { CONTACT } from "@/lib/siteConfig";
import { FAQ_ITEMS } from "@/lib/faq";

export interface LandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LandingSchedule {
  label: string;
  rows: { day: string; time: string; level: string }[];
}

interface LandingPageProps {
  h1: string;
  /** Título de pestaña y <title> del HTML prerenderizado. */
  seoTitle: string;
  seoDescription: string;
  eyebrow?: string;
  intro: string[];
  sections: LandingSection[];
  schedule?: LandingSchedule[];
  /** Índices de FAQ_ITEMS que se muestran en esta página. */
  faqKeys?: number[];
  ctaTitle?: string;
  ctaText?: string;
}

/**
 * Layout común de las landings de servicio y locales.
 * El contenido vive aquí (React) y el prerender de build lo serializa a HTML real,
 * así que no hay que duplicar textos en scripts/postbuild-routes.mjs.
 */
export const LandingPage = ({
  h1,
  seoTitle,
  seoDescription,
  eyebrow,
  intro,
  sections,
  schedule,
  faqKeys,
  ctaTitle = "Clase de prueba gratuita",
  ctaText = "Escríbenos por WhatsApp y te decimos el grupo y el horario que mejor os encajan. Sin compromiso.",
}: LandingPageProps) => {
  useEffect(() => {
    document.title = seoTitle;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", seoDescription);
  }, [seoTitle, seoDescription]);

  const faq = faqKeys?.map((i) => FAQ_ITEMS[i]).filter(Boolean) ?? [];

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <BackgroundElements />
      <Header />

      <main className="relative z-10 px-4 pt-36 pb-20">
        <div className="container max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>

          {eyebrow && (
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {h1}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/90">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-foreground">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          {schedule && schedule.length > 0 && (
            <div className="mt-10 space-y-8">
              {schedule.map((group) => (
                <div key={group.label}>
                  <h2 className="text-lg font-bold text-foreground">{group.label}</h2>
                  <div className="mt-3 overflow-hidden rounded-xl border border-border/50">
                    <table className="w-full text-sm">
                      <thead className="bg-secondary/40 text-muted-foreground">
                        <tr>
                          <th className="px-4 py-2 text-left font-medium">Día</th>
                          <th className="px-4 py-2 text-left font-medium">Horario</th>
                          <th className="px-4 py-2 text-left font-medium">Nivel</th>
                        </tr>
                      </thead>
                      <tbody className="text-foreground/90">
                        {group.rows.map((row) => (
                          <tr key={`${group.label}-${row.level}-${row.day}`} className="border-t border-border/40">
                            <td className="px-4 py-2">{row.day}</td>
                            <td className="px-4 py-2">{row.time}</td>
                            <td className="px-4 py-2">{row.level}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {faq.length > 0 && (
            <section id="faq" className="mt-12 scroll-mt-28">
              <h2 className="text-xl font-bold text-foreground">Preguntas frecuentes</h2>
              <div className="mt-4 space-y-5">
                {faq.map((item) => (
                  <div key={item.q}>
                    <h3 className="text-base font-semibold text-foreground">{item.q}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mt-14 rounded-2xl border border-border/50 bg-secondary/20 p-6 text-center">
            <h2 className="text-xl font-bold text-foreground">{ctaTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ctaText}</p>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={CONTACT.phoneLink}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                WhatsApp {CONTACT.whatsappNumber}
              </a>
              <a
                href={CONTACT.emailLink}
                className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
              >
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Calle Batres 10B, Ventorro del Cano · Boadilla del Monte / Pozuelo de Alarcón (Madrid)
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
