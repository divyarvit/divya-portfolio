import { useEffect, useRef, useState } from "react";
import { certificates, projects, skillGroups } from "../data";
import { ArrowIcon } from "./ArrowIcon";
import { ProjectCard } from "./ProjectCard";

const linkedInUrl = "https://www.linkedin.com/in/r-divya-8a9a03357/";
const emailAddress = "rdivyavit2003@gmail.com";
const basePath = import.meta.env.BASE_URL;

function useDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}

export function AboutSection() {
  return (
    <section className="intro-strip section-shell" id="about">
      <div className="about-stamp" data-reveal>
        <div className="section-kicker"><span>01</span><span>A LITTLE ABOUT ME</span></div>
        <span className="about-stamp__text">CURIOUS<br />BY DESIGN<span>✳</span></span>
      </div>
      <div className="intro-grid">
        <h2 data-reveal>I turn big ideas into <span>useful things.</span></h2>
        <div className="intro-copy" data-reveal>
          <p>
            I’m R. Divya, an integrated Software Engineering student at VIT. I like building across AI, data, and full-stack product work.
          </p>
          <p>
            I bring the model, backend, and interface together so the result feels clear and practical to use.
          </p>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noreferrer">More on LinkedIn <ArrowIcon diagonal /></a>
        </div>
      </div>
      <div className="about-signal-row" data-reveal>
        <span><b>11</b> public GitHub builds</span>
        <span><b>05</b> health-screening flows</span>
        <span><b>03</b> connected disciplines</span>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const archiveRef = useDialog(archiveOpen);
  const featured = projects.filter((project) => project.featured);
  const archive = projects.filter((project) => !project.featured);

  return (
    <section className="projects-section section-shell" id="projects">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>02</span><span>SELECTED PROJECTS</span></div>
          <h2>Three builds.<br /><span>Three different worlds.</span></h2>
        </div>
        <p>AI healthcare, conversational analytics, and a collaborative product. Open any card for the full story.</p>
      </div>
      <div className="project-grid project-grid--featured" aria-label="Featured projects">
        {featured.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
      <div className="project-archive-cta" data-reveal>
        <div className="archive-orb" aria-hidden="true">+8</div>
        <div className="project-archive-cta__copy">
          <span className="micro-label">THE REST OF THE PORTFOLIO</span>
          <h3>Eight more builds to explore.</h3>
          <p>ML experiments, fintech, NLP, task systems, and more.</p>
        </div>
        <button className="button button--primary" type="button" onClick={() => setArchiveOpen(true)} aria-haspopup="dialog">
          Browse project archive <ArrowIcon />
        </button>
      </div>
      <dialog
        className="archive-dialog"
        ref={archiveRef}
        aria-labelledby="archive-dialog-title"
        onClose={() => setArchiveOpen(false)}
        onClick={(event) => { if (event.target === archiveRef.current) setArchiveOpen(false); }}
      >
        <div className="archive-dialog__panel">
          <div className="archive-dialog__top">
            <div><span className="micro-label">PROJECT ARCHIVE / 08 ENTRIES</span><h2 id="archive-dialog-title">More projects,<br /><span>more angles.</span></h2></div>
            <button className="dialog-close" type="button" onClick={() => setArchiveOpen(false)} aria-label="Close project archive">×</button>
          </div>
          <p className="archive-dialog__intro">Smaller experiments and deeper builds, each with its own project card.</p>
          <div className="project-grid project-grid--archive">
            {archive.map((project) => <ProjectCard key={project.number} project={project} reveal={false} />)}
          </div>
          <a className="archive-github-link" href="https://github.com/divyarvit?tab=repositories" target="_blank" rel="noreferrer">
            Browse the repositories on GitHub <ArrowIcon diagonal />
          </a>
        </div>
      </dialog>
    </section>
  );
}

export function SkillsSection() {
  const [open, setOpen] = useState(false);
  const dialogRef = useDialog(open);
  const highlights = ["Python", "React", "TypeScript", "Node.js", "SQL", "scikit-learn", "XGBoost", "PostgreSQL", "Streamlit", "Power BI"];
  return (
    <section className="skills-section section-shell" id="skills">
      <div className="skills-signal" aria-hidden="true"><span>STACK</span><i /><i /><i /></div>
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>03</span><span>MY TOOLKIT</span></div>
          <h2>Enough range<br />to <span>connect the dots.</span></h2>
        </div>
        <p>Product engineering meets AI, machine learning, and analytics.</p>
      </div>
      <div className="skills-quick-list" data-reveal aria-label="Selected skills">
        {highlights.map((skill, index) => <span className={"quick-skill quick-skill--" + (index % 3)} key={skill}>{skill}</span>)}
        <button className="quick-skill quick-skill--more" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">+ full toolkit <ArrowIcon /></button>
      </div>
      <dialog
        className="skills-dialog"
        ref={dialogRef}
        aria-labelledby="skills-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === dialogRef.current) setOpen(false); }}
      >
        <div className="skills-dialog__panel">
          <div className="project-dialog__top"><span className="micro-label">TOOLKIT / USED ACROSS PROJECTS</span><button className="dialog-close" type="button" onClick={() => setOpen(false)} aria-label="Close toolkit">×</button></div>
          <h2 id="skills-dialog-title">Skills I put<br /><span>to work.</span></h2>
          <div className="toolkit-groups">
            {skillGroups.map((group, index) => <section className={"toolkit-group toolkit-group--" + index} key={group.label}>
              <span className="toolkit-group__label">0{index + 1} / {group.label}</span>
              <h3>{group.title}</h3>
              <ul className="skill-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>)}
          </div>
          <p className="skills-footnote">Grouped from the technologies visible in my projects, profile, and learning credentials.</p>
        </div>
      </dialog>
    </section>
  );
}

export function ExperienceSection() {
  const [open, setOpen] = useState(false);
  const dialogRef = useDialog(open);
  return (
    <section className="experience-section section-shell" id="experience">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>04</span><span>EXPERIENCE & FOUNDATION</span></div>
          <h2>Learning by<br /><span>shipping.</span></h2>
        </div>
        <p>Professional simulation, engineering study, and hands-on builds.</p>
      </div>
      <div className="experience-grid">
        <article className="timeline-card" data-reveal>
          <span className="micro-label">JOB SIMULATION · FORAGE</span>
          <div className="timeline-marker" aria-hidden="true"><i /></div>
          <div className="timeline-card__content">
            <span className="timeline-meta">DELOITTE / DATA ANALYTICS</span>
            <h3>Data Analytics Job Simulation</h3>
            <p>Created a Tableau dashboard and used Excel analysis to turn data into clear business conclusions.</p>
            <span className="simulation-note">Virtual experience · Forage</span>
          </div>
        </article>
        <article className="education-panel" data-reveal>
          <span className="micro-label">EDUCATION</span>
          <div className="education-orbit" aria-hidden="true">VIT</div>
          <h3>Integrated B.Tech + M.Tech</h3>
          <p>Software Engineering</p>
          <span className="education-school">Vellore Institute of Technology · Vellore</span>
        </article>
      </div>
      <div className="credential-peek" data-reveal>
        <span className="credential-peek__label">ALSO LEARNING</span>
        <span>Azure AI</span><span>Data Analytics</span><span>Java</span>
        <button className="text-link" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">View credentials <ArrowIcon /></button>
      </div>
      <dialog
        className="credentials-dialog"
        ref={dialogRef}
        aria-labelledby="credentials-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === dialogRef.current) setOpen(false); }}
      >
        <div className="credentials-dialog__panel">
          <div className="project-dialog__top"><span className="micro-label">CREDENTIALS / LEARNING LOG</span><button className="dialog-close" type="button" onClick={() => setOpen(false)} aria-label="Close credentials">×</button></div>
          <h2 id="credentials-dialog-title">Learning in<br /><span>public.</span></h2>
          <div className="credential-list">
            {certificates.map((certificate, index) => <a className="credential-item" href={basePath + "assets/" + certificate.file} key={certificate.file} target="_blank" rel="noreferrer">
              <span className="credential-item__number">0{index + 1}</span><span><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span><ArrowIcon diagonal />
            </a>)}
          </div>
        </div>
      </dialog>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section section-shell" id="contact">
      <div className="contact-art" aria-hidden="true">
        <span className="contact-orbit contact-orbit--one" /><span className="contact-orbit contact-orbit--two" />
        <span className="contact-spark contact-spark--one">✳</span><span className="contact-spark contact-spark--two">✦</span>
        <span className="contact-core">LET’S<br />MAKE</span>
      </div>
      <div className="contact-copy" data-reveal>
        <div className="section-kicker"><span>05</span><span>OPEN CHANNEL</span></div>
        <h2>Let’s build<br />something <span>useful.</span></h2>
        <p>Open to software engineering, AI/ML, and data opportunities.</p>
        <a className="button button--primary" href={"mailto:" + emailAddress}>Say hello <ArrowIcon diagonal /></a>
        <div className="contact-links">
          <a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a href="https://github.com/divyarvit" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a href={"mailto:" + emailAddress}>Email <ArrowIcon diagonal /></a>
        </div>
      </div>
    </section>
  );
}
