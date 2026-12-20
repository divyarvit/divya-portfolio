import { ArrowIcon } from "./ArrowIcon";
import { SystemMap } from "./SystemMap";

const resumeUrl = import.meta.env.BASE_URL + "assets/resume.pdf";

export function HeroSection() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-light" /> SOFTWARE ENGINEERING STUDENT · AI/ML · FULL STACK</p>
        <h1>Build with<br />a <span className="headline-accent">signal.</span></h1>
        <p className="hero-intro">
          I’m R. Divya — building AI-enabled data products and full-stack systems that turn complex workflows into clear action.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">View projects <ArrowIcon /></a>
          <a className="button button--quiet" href={resumeUrl} target="_blank" rel="noreferrer">Resume PDF <ArrowIcon diagonal /></a>
          <a className="button button--quiet" href="https://github.com/divyarvit" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-meta">
          <span><i className="meta-line" /> VIT · SOFTWARE ENGINEERING</span>
          <span>11 PUBLIC BUILDS · OPEN TO OPPORTUNITIES</span>
        </div>
      </div>
      <div className="hero-art" data-reveal><SystemMap /></div>
      <a className="scroll-cue" href="#about"><span className="scroll-cue__line" /> SCROLL TO EXPLORE</a>
      <span className="hero-index">PORTFOLIO / 2026—27</span>
    </section>
  );
}

