import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Section } from "./Section";
import { journey, iconMap, type TimelineTag } from "@/lib/portfolio-data";

const tagColor: Record<TimelineTag, string> = {
  Education: "bg-primary/10 text-primary",
  Internship: "bg-accent text-accent-foreground",
  Startup: "bg-gradient-primary text-primary-foreground",
};

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experience" eyebrow={journey.eyebrow} title={journey.title}>
      <div ref={ref} className="relative mx-auto max-w-3xl">
        <div className="pointer-events-none absolute left-8 top-3 bottom-3 w-px bg-border md:left-10" />
        <motion.div
          style={{ height: lineHeight }}
          className="pointer-events-none absolute left-8 top-3 w-px bg-gradient-to-b from-primary via-primary-glow to-primary/30 md:left-10"
        />

        <ul className="space-y-12">
          {journey.items.map((it) => {
            const Icon = iconMap[it.icon];
            return (
              <motion.li
                key={it.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-20 md:pl-24"
              >
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45, delay: 0.1, type: "spring", stiffness: 220 }}
                  className="absolute left-8 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-border bg-surface-elevated shadow-soft md:left-10 md:h-10 md:w-10"
                >
                  <span className="absolute inset-0 rounded-full bg-primary/15 blur-md" aria-hidden />
                  <Icon className="relative h-4 w-4 text-primary md:h-[18px] md:w-[18px]" />
                </motion.span>

                <span className="absolute left-8 top-[2.6rem] hidden h-px w-10 bg-gradient-to-r from-border to-transparent md:left-10 md:block md:w-12" />

                <motion.div
                  whileHover={{ y: -4, boxShadow: "var(--shadow-glow)" }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="glass-strong group relative overflow-hidden rounded-2xl p-6 shadow-card"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/30 via-primary-glow/40 to-transparent" />

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${tagColor[it.tag]}`}
                    >
                      {it.tag}
                    </span>
                    {it.period && (
                      <span className="text-xs font-medium text-muted-foreground">{it.period}</span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight md:text-xl">{it.title}</h3>

                  {it.subtitle && <p className="mt-0.5 text-sm font-medium text-primary">{it.subtitle}</p>}
                  {it.org && <p className="mt-0.5 text-sm text-muted-foreground">{it.org}</p>}
                  {it.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.description}</p>
                  )}
                  {it.points && it.points.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {it.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
