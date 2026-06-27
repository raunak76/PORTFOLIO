import { motion } from "motion/react";
import { Section } from "./Section";
import { about, iconMap } from "@/lib/portfolio-data";

export function About() {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-lg leading-relaxed text-muted-foreground"
        >
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          {about.cards.map((c, i) => {
            const Icon = iconMap[c.icon];
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-surface-elevated/60 p-4 shadow-soft"
              >
                <Icon className="h-5 w-5 text-primary" />
                <div className="mt-3 text-sm font-medium">{c.title}</div>
                <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.body}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
