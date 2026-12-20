import { ArrowIcon } from "./ArrowIcon";

const resumeUrl = import.meta.env.BASE_URL + "assets/resume.pdf";

export function HeroSection() {
  return (
    <section className="hero section-shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-light" /> AVAILABLE FOR SOFTWARE & AI OPPORTUNITIES</p>
        <h1>R. Divya<span className="headline-accent">.</span></h1>
        <p className="hero-role">Software Engineering Graduate ’26 <span>·</span> SRE & DevOps Intern at CBRE</p>
        <p className="hero-intro">
          Building a strong engineering foundation today, while exploring MLOps, AI engineering, and how technology can solve real business problems.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">View projects <ArrowIcon /></a>
          <a className="button button--quiet" href={resumeUrl} target="_blank" rel="noreferrer">Resume PDF <ArrowIcon diagonal /></a>
          <a className="button button--quiet" href="https://github.com/divyarvit" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-meta">
          <span><i className="meta-line" /> VIT VELLORE · SOFTWARE ENGINEERING</span>
          <span>AI / ML · RELIABLE SYSTEMS · PRODUCT THINKING</span>
        </div>
      </div>
      <div className="hero-art hero-art--profile" aria-label="Decorative profile illustration with floating technology cards">
        <span className="profile-glow" />
        <span className="profile-orbit profile-orbit--one" />
        <span className="profile-orbit profile-orbit--two" />
        <div className="profile-disc">
          <span className="profile-disc__spark">✳</span>
          <span className="profile-disc__initial">R</span>
          <span className="profile-disc__name">DIVYA.R</span>
        </div>
        <div className="hero-window hero-window--code" data-reveal>
          <div className="hero-window__chrome"><i /><i /><i /><span>divya.dev / now</span></div>
          <pre><span>const</span> focus = [<b>"AI"</b>,<br />  <b>"systems"</b>, <b>"people"</b>];<br /><br /><em>buildWithIntent</em>(focus);</pre>
        </div>
        <a className="hero-bubble hero-bubble--builds" href="#projects"><strong>11</strong><span>GitHub<br />projects</span></a>
        <a className="hero-bubble hero-bubble--role" href="#experience"><span className="hero-bubble__live" /> SRE + DevOps <small>CBRE</small></a>
        <a className="hero-bubble hero-bubble--ai" href="#skills">AI <span>↗</span></a>
        <div className="hero-stack-card"><span>TOOLS IN MY BUILDS</span><div><b>PYTHON</b><b>REACT</b><b>ML</b></div></div>
        <span className="hero-art__star hero-art__star--one">✦</span>
        <span className="hero-art__star hero-art__star--two">✳</span>
      </div>
      <a className="scroll-cue" href="#about"><span className="scroll-cue__line" /> SCROLL TO EXPLORE</a>
      <span className="hero-index">PORTFOLIO / 2026—27</span>
    </section>
  );
}

