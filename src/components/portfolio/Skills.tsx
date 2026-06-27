import { motion } from "motion/react";
import { Section } from "./Section";
import { skills } from "@/lib/portfolio-data";

export function Skills() {
  const groups = Object.entries(skills);
  return (
    <Section id="skills" eyebrow="Skills" title="A modern, full-stack toolbelt." description="Tools and technologies I use to design, build and ship products.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(([group, items], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface-elevated/60 p-6 shadow-soft transition-all hover:shadow-glow"
          >
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-transform group-hover:scale-150" />
            <div className="relative">
              <div className="text-xs font-medium uppercase tracking-[0.16em] text-primary">{group}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-foreground/85 transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
