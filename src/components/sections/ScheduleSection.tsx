import { motion } from "framer-motion";
import { Clock, Users, Award, Crown } from "lucide-react";
import { SCHEDULE } from "@/lib/siteConfig";

type TabKey = "escuela" | "competicion" | "adultos" | "premium";

const groups: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "escuela", label: "ESCUELA", icon: <Users className="w-4 h-4" /> },
  { key: "competicion", label: "COMPETICIÓN", icon: <Award className="w-4 h-4" /> },
  { key: "adultos", label: "ADULTOS", icon: <Clock className="w-4 h-4" /> },
  { key: "premium", label: "PREMIUM", icon: <Crown className="w-4 h-4" /> },
];

// Los 4 grupos se renderizan siempre: los crawlers y los lectores sin JS
// tienen que ver todos los horarios, no solo el del tab activo.
export const ScheduleSection = () => {
  return (
    <section id="horarios" className="relative section-padding bg-card/30 scroll-mt-28">
      <div className="container max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="heading-lg text-foreground mb-4 uppercase">HORARIOS</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
            Elige el programa que mejor se adapte a ti o a tu hija/o.
          </p>
        </motion.div>

        <div className="space-y-8">
          {groups.map((group) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="card-magic"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-foreground mb-4">
                {group.icon}
                {group.label}
              </h3>

              {/* Mobile: Cards layout */}
              <div className="block sm:hidden space-y-3">
                {SCHEDULE[group.key].map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-secondary/30 border border-border/30"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-foreground font-medium uppercase">{item.day}</span>
                      <span className="text-primary font-semibold">{item.time}</span>
                    </div>
                    <span className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
                      {item.level}
                    </span>
                  </div>
                ))}
              </div>

              {/* Desktop: Table layout */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm uppercase tracking-wide">DÍA</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm uppercase tracking-wide">HORARIO</th>
                      <th className="text-left py-4 px-4 text-muted-foreground font-medium text-sm uppercase tracking-wide">NIVEL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCHEDULE[group.key].map((item, index) => (
                      <tr key={index} className="border-b border-border/30 last:border-0">
                        <td className="py-4 px-4 text-foreground font-medium uppercase">{item.day}</td>
                        <td className="py-4 px-4 text-primary font-semibold">{item.time}</td>
                        <td className="py-4 px-4">
                          <span className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                            {item.level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 pt-4 border-t border-border/30 text-xs sm:text-sm text-muted-foreground text-center">
          Los horarios pueden ajustarse por nivel y cupos. Confirma por WhatsApp.
        </p>
      </div>
    </section>
  );
};
