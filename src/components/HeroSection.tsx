import { ArrowIcon } from "./ArrowIcon";
import { SystemMap } from "./SystemMap";

const emailAddress = "rdivyavit2003@gmail.com";

export function HeroSection() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-light" /> SOFTWARE ENGINEERING · AI · DATA</p>
        <h1>I build software<br />that <span className="headline-accent">connects</span><br />the dots.</h1>
        <p className="hero-intro">
          I’m Divya Ammulu — working across AI, data, and thoughtful engineering to turn complex work into useful products.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">Explore selected work <ArrowIcon /></a>
          <a className="button button--quiet" href={"mailto:" + emailAddress}>Let’s connect <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-meta">
          <span><i className="meta-line" /> VIT · SOFTWARE ENGINEERING</span>
          <span>AVAILABLE FOR OPPORTUNITIES</span>
        </div>
      </div>
      <div className="hero-art" data-reveal><SystemMap /></div>
      <a className="scroll-cue" href="#about"><span className="scroll-cue__line" /> SCROLL TO EXPLORE</a>
      <span className="hero-index">PORTFOLIO / 2026—27</span>
    </section>
  );
}

