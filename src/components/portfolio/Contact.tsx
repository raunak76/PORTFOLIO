import { motion } from "motion/react";
import { Download } from "lucide-react";
import { Section } from "./Section";
import { contact, owner, iconMap } from "@/lib/portfolio-data";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow={contact.eyebrow}
      title={contact.title}
      description={contact.description}
    >
      <div className="mx-auto grid max-w-2xl gap-6">
        {contact.links.map((l, i) => {
          const Icon = iconMap[l.icon];
          return (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ x: 4 }}
              className="group flex items-center justify-between rounded-2xl border border-border bg-surface-elevated/60 p-5 shadow-soft transition-all hover:shadow-glow"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{l.label}</div>
                  <div className="text-sm font-medium">{l.value}</div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground transition-colors group-hover:text-foreground">→</span>
            </motion.a>
          );
        })}

        <a
          href={owner.resume}
          download
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-5 py-4 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
        >
          <Download className="h-4 w-4" /> Download Résumé
        </a>
      </div>
    </Section>
  );
}
