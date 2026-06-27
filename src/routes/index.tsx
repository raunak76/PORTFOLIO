import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raunak Kumar — Full Stack Developer & AI/ML Student" },
      {
        name: "description",
        content:
          "Portfolio of Raunak Kumar — Full Stack Developer, AI/ML student and SaaS builder based in Surat, India. Building modern web experiences and AI-powered solutions.",
      },
      { property: "og:title", content: "Raunak Kumar — Full Stack Developer & AI/ML Student" },
      {
        property: "og:description",
        content: "Building modern web experiences & AI-powered solutions. Featured project: PGable.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    try {
      window.localStorage.removeItem("theme");
    } catch {}
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Toaster position="bottom-center" />
    </div>
  );
}
