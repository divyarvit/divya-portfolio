import { useEffect, useMemo, useState } from "react";
import { projects } from "./data";
import { HeroSection } from "./components/HeroSection";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  type ProjectFilter,
} from "./components/Sections";

const filters: ProjectFilter[] = ["All", "AI", "ML", "Full-stack", "Backend"];
type Theme = "dark" | "light";

function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("rdivya-portfolio-theme") === "light" ? "light" : "dark";
  });

  const visibleProjects = useMemo(
    () => activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("rdivya-portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    revealItems.forEach((item) => observer.observe(item));

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", String(value) + "%");
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeFilter]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection
          activeFilter={activeFilter}
          filters={filters}
          totalProjectCount={projects.length}
          projects={visibleProjects}
          onFilterChange={setActiveFilter}
        />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;

