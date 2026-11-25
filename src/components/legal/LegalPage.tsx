import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BackgroundElements } from "@/components/BackgroundElements";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

interface LegalPageProps {
  title: string;
  seoTitle?: string;
  updated: string;
  intro?: string;
  children: ReactNode;
}

// Layout compartido para las páginas legales (aviso legal, privacidad, etc.)
export const LegalPage = ({ title, seoTitle, updated, intro, children }: LegalPageProps) => {
  useEffect(() => {
    document.title = seoTitle ?? `${title} | Evolut FitKid`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", `${title} de Evolut FitKid (${seoTitle ? "" : "www.evolutfitkid.com"}).`);
    }
  }, [title, seoTitle]);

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

          <h1 className="mt-6 text-3xl md:text-4xl font-bold tracking-tight text-foreground uppercase">
            {title}
          </h1>
          <p className="mt-3 text-xs text-muted-foreground">Última actualización: {updated}</p>

          {intro && (
            <p className="mt-6 text-base leading-relaxed text-foreground/90">{intro}</p>
          )}

          <div className="mt-10 space-y-8 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

export const LegalSection = ({ title, children }: LegalSectionProps) => (
  <section>
    <h2 className="text-lg font-bold text-foreground mb-3">{title}</h2>
    <div className="space-y-3 text-sm leading-relaxed text-muted-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_li]:pl-1">
      {children}
    </div>
  </section>
);
