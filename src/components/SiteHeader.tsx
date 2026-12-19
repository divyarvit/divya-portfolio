import { ArrowIcon } from "./ArrowIcon";

interface SiteHeaderProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const resumeUrl = import.meta.env.BASE_URL + "assets/resume.pdf";
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Divya Ammulu, home">
        <span className="brand-mark">D<span>.</span></span>
        <span className="brand-name">DIVYA AMMULU</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#approach">Approach</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <a className="resume-link" href={resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowIcon diagonal /></a>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " theme"}
          title={"Switch to " + (theme === "dark" ? "light" : "dark") + " theme"}
        >
          <span className="theme-toggle__icon">{theme === "dark" ? "☼" : "◐"}</span>
        </button>
      </div>
    </header>
  );
}

