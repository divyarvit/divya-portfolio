import { ArrowIcon } from "./ArrowIcon";
import { SystemMap } from "./SystemMap";

const resumeUrl = import.meta.env.BASE_URL + "assets/resume.pdf";

export function HeroSection() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-light" /> HEY, I’M R. DIVYA</p>
        <h1>R. Divya<span className="headline-accent">.</span></h1>
        <p className="hero-role">Software Engineering Student <span>·</span> AI & Full-stack Developer</p>
        <p className="hero-intro">
          I build AI-enabled products, data tools, and full-stack systems that make complex work easier to understand and use.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">View projects <ArrowIcon /></a>
          <a className="button button--quiet" href={resumeUrl} target="_blank" rel="noreferrer">Resume PDF <ArrowIcon diagonal /></a>
          <a className="button button--quiet" href="https://github.com/divyarvit" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-meta">
          <span><i className="meta-line" /> VIT · SOFTWARE ENGINEERING</span>
          <span>AI / ML · FULL STACK · DATA</span>
        </div>
      </div>
      <div className="hero-art" data-reveal>
        <SystemMap />
        <div className="hero-float hero-float--builds">
          <span className="hero-float__label">OPEN SOURCE</span>
          <strong>11</strong>
          <small>GitHub projects</small>
        </div>
        <div className="hero-float hero-float--health">
          <span className="hero-float__pulse" />
          <div><strong>5</strong><small>health screening flows</small></div>
          <span className="hero-float__spark">✳</span>
        </div>
        <div className="hero-float hero-float--stack">
          <span>PYTHON</span><span>AI / ML</span><span>REACT</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span className="scroll-cue__line" /> SCROLL TO EXPLORE</a>
      <span className="hero-index">PORTFOLIO / 2026—27</span>
    </section>
  );
}

