import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle } from "lucide-react";
import logoEvolut from "@/assets/logo-evolut-white.png";
import { getWhatsAppLink } from "@/lib/siteConfig";

const NAV_ITEMS = [
  { label: "Horarios", href: "/#horarios" },
  { label: "Paquetes", href: "/#paquetes" },
  { label: "Galería", href: "/#galeria" },
  { label: "FAQ", href: "/#faq" },
  { label: "Ubicación", href: "/#ubicacion" },
];

export const Header = () => {
  const { scrollY } = useScroll();

  // Transform logo size based on scroll
  const logoHeight = useTransform(scrollY, [0, 100], [80, 40]);
  const headerPadding = useTransform(scrollY, [0, 100], [16, 8]);
  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ["hsla(237, 71%, 11%, 0)", "hsla(237, 71%, 11%, 0.95)"]
  );

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ backgroundColor: headerBg, paddingTop: headerPadding, paddingBottom: headerPadding }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 backdrop-blur-sm"
    >
      <div className="container max-w-6xl mx-auto flex items-center justify-between gap-4">
        <a href="/" className="flex items-center shrink-0">
          <motion.img
            src={logoEvolut}
            alt="Evolut FitKid"
            style={{ height: logoHeight }}
            className="w-auto"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={getWhatsAppLink("general")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </motion.header>
  );
};
