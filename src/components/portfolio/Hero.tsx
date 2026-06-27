import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import { owner, hero } from "@/lib/portfolio-data";
import { FloatingShapes } from "./FloatingShapes";
import { Typing } from "./Typing";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const { primary, secondary, tertiary } = hero.ctas;
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 -z-10 bg-hero-glow" />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-60" />
      <FloatingShapes />

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {owner.availability}
          </span>

          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Hi, I'm <span className="text-gradient">{owner.name}</span>
            <br />
            <span className="text-foreground">I build </span>
            <Typing className="text-gradient" words={hero.typingWords} />
          </h1>

          <p className="mt-6 max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
            {owner.tagline} {hero.description}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {owner.location}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href={primary.href}>
              {primary.label} <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={owner.resume} variant="ghost" download>
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> {secondary.label}
            </MagneticButton>
            <MagneticButton href={tertiary.href} variant="ghost">
              {tertiary.label} <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={owner.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface-elevated/60 transition-all hover:scale-110 hover:bg-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={owner.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface-elevated/60 transition-all hover:scale-110 hover:bg-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Featured project card */}
        <motion.a
          id={hero.featured.id}
          href={hero.featured.href}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group mt-20 block rounded-3xl glass-strong p-2 shadow-card transition-all hover:shadow-glow"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface to-surface-elevated p-8 md:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <Sparkles className="h-3 w-3" /> {hero.featured.badge}
                </div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                  {hero.featured.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm text-muted-foreground md:text-base">
                  {hero.featured.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {hero.featured.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-surface-elevated/70 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="rounded-2xl border border-border bg-surface-elevated/80 p-5 shadow-soft">
                  <div className="mb-3 flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-3 text-[10px] text-muted-foreground">{hero.featured.domain}</span>
                  </div>
                  <div className="space-y-2">
                    {hero.featured.metrics.map(([k, v], idx) => (
                      <motion.div
                        key={k}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.08 }}
                        className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs"
                      >
                        <span className="text-muted-foreground">{k}</span>
                        <span className="font-medium">{v}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
