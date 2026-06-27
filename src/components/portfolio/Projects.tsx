import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { projects } from "@/lib/portfolio-data";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work." description="A mix of client work, freelance projects and my own startup.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.a
            key={p.id}
            href={p.link}
            target={p.link?.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface-elevated/60 p-6 shadow-soft transition-all hover:shadow-glow ${
              p.featured ? "md:col-span-2" : ""
            }`}
          >
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{p.name}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      p.status === "Live"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </div>

            {p.features && (
              <div className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3">
                {p.features.slice(0, 9).map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-1 w-1 rounded-full bg-primary" /> {f}
                  </div>
                ))}
              </div>
            )}

            <div className="relative mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
