import { Heart } from "lucide-react";
import { owner, footer, iconMap } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-elevated/30 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-sm font-bold text-primary-foreground shadow-glow">
              {owner.firstName.charAt(0)}
            </span>
            <div>
              <div className="text-sm font-semibold">{owner.name}</div>
              <div className="text-xs text-muted-foreground">{footer.brandRole}</div>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{owner.tagline}</p>
        </div>

        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Quick Links
          </div>
          <ul className="space-y-2 text-sm">
            {footer.quickLinks.map((l) => {
              const Icon = iconMap[l.icon];
              return (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Get in touch
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${owner.email}`} className="text-muted-foreground hover:text-foreground">
                {owner.email}
              </a>
            </li>
            <li>
              <a href={`tel:${owner.phone.replace(/\s/g, "")}`} className="text-muted-foreground hover:text-foreground">
                {owner.phone}
              </a>
            </li>
            <li className="text-muted-foreground">{owner.location}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border px-6 pt-6 text-xs text-muted-foreground md:flex-row">
        <span>© {owner.copyrightYear} {owner.name}. All Rights Reserved.</span>
        <span className="inline-flex items-center gap-1.5">
          Made with <Heart className="h-3.5 w-3.5 fill-primary text-primary" /> by {owner.name}
        </span>
      </div>
    </footer>
  );
}
