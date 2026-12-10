import { Instagram, Mail } from "lucide-react";
import { CONTACT } from "@/lib/siteConfig";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 border-t border-border/30">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo / Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground mb-1">Evolut FitKid</h3>
            <p className="text-sm text-muted-foreground">Escuela de Fantasía y FitKid</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {CONTACT.address}
              <br />
              Teléfono y WhatsApp:{" "}
              <a href={CONTACT.phoneLink} className="hover:text-primary transition-colors">
                {CONTACT.whatsappNumber}
              </a>
            </p>
          </div>

          {/* Social / Contact links */}
          <div className="flex items-center gap-4">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={CONTACT.emailLink}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Explorar: enlazado interno a las landings (SEO) */}
        <div className="mt-10 pt-6 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground leading-7">
            <a href="/que-es-el-fitkid" className="hover:text-primary transition-colors">Qué es el FitKid</a>
            {" · "}
            <a href="/prueba" className="hover:text-primary transition-colors">Clase de prueba gratuita</a>
            {" · "}
            <a href="/precios" className="hover:text-primary transition-colors">Precios</a>
            {" · "}
            <a href="/escuela-fitkid-4-12" className="hover:text-primary transition-colors">Escuela 4-12</a>
            {" · "}
            <a href="/competicion-fitkid" className="hover:text-primary transition-colors">Competición</a>
            {" · "}
            <a href="/premium-30" className="hover:text-primary transition-colors">Premium +30</a>
            {" · "}
            <a href="/fitkid-adultos-madrid" className="hover:text-primary transition-colors">Adultos</a>
            {" · "}
            <a href="/clases-de-danza-para-ninos-madrid" className="hover:text-primary transition-colors">Danza niños Madrid</a>
            {" · "}
            <a href="/gimnasia-artistica-ninos-boadilla" className="hover:text-primary transition-colors">Gimnasia Boadilla</a>
            {" · "}
            <a href="/fitkid-boadilla-del-monte" className="hover:text-primary transition-colors">Boadilla del Monte</a>
            {" · "}
            <a href="/fitkid-pozuelo-de-alarcon" className="hover:text-primary transition-colors">Pozuelo de Alarcón</a>
          </p>
        </div>

        {/* Legal */}
        <div className="mt-10 pt-6 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Evolut FitKid. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground mt-2 leading-6">
            <a href="/aviso-legal" className="hover:text-primary transition-colors">Aviso Legal</a>
            {" · "}
            <a href="/politica-de-privacidad" className="hover:text-primary transition-colors">Política de Privacidad</a>
            {" · "}
            <a href="/condiciones-de-servicio" className="hover:text-primary transition-colors">Condiciones de Servicio</a>
            {" · "}
            <a href="/politica-de-cookies" className="hover:text-primary transition-colors">Cookies</a>
            {" · "}
            <a href="/eliminar-datos" className="hover:text-primary transition-colors">Eliminar datos</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
