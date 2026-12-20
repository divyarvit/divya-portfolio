import { useEffect, useRef, useState } from "react";
import { certificates, projects, skillGroups } from "../data";
import { ArrowIcon } from "./ArrowIcon";
import { ProjectCard } from "./ProjectCard";

const linkedInUrl = "https://www.linkedin.com/in/divya-r-software-engineer/";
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
        <h2 data-reveal>Engineering with <span>curiosity.</span></h2>
        <div className="intro-copy" data-reveal>
          <p>
            I’m R. Divya, an Integrated M.Tech. Software Engineering graduate from VIT Vellore, with an interest in the space where software, data, and people meet.
          </p>
          <p>
            I enjoy learning by building, connecting the technical details to the bigger product or business need, and making complex ideas easier to use.
          </p>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noreferrer">More on LinkedIn <ArrowIcon diagonal /></a>
        </div>
      </div>
      <div className="about-card-grid" data-reveal>
        <article className="about-card about-card--education">
          <span className="about-card__index">01 / EDUCATION</span><span className="about-card__icon">VIT</span>
          <h3>Software engineering, end to end.</h3>
          <p>Integrated M.Tech. in Software Engineering · Vellore Institute of Technology · Class of ’26.</p>
        </article>
        <article className="about-card about-card--work">
          <span className="about-card__index">02 / INDUSTRY</span><span className="about-card__icon">↗</span>
          <h3>Reliability meets real-world systems.</h3>
          <p>Currently an SRE & DevOps Intern at CBRE, learning in a global business where technology supports real-estate operations.</p>
        </article>
        <article className="about-card about-card--curiosity">
          <span className="about-card__index">03 / WHAT’S NEXT</span><span className="about-card__icon">✳</span>
          <h3>Curious about what AI makes possible.</h3>
          <p>Exploring MLOps and AI engineering, while growing toward technology consulting, product thinking, and management.</p>
        </article>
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
  return (
    <section className="skills-section section-shell" id="skills">
      <div className="skills-signal" aria-hidden="true"><span>STACK</span><i /><i /><i /></div>
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>03</span><span>MY TOOLKIT</span></div>
          <h2>My skills, in<br /><span>their own orbit.</span></h2>
        </div>
        <p>Five connected areas, from shipping software to exploring where AI and business can meet.</p>
      </div>
      <div className="skill-orbit-grid" aria-label="Skills grouped by focus area">
        {skillGroups.map((group, index) => <article className={"skill-orbit-card skill-orbit-card--" + index} key={group.label} data-reveal>
          <div className="skill-orbit-card__top"><span>0{index + 1} / {group.label}</span><span className="skill-orbit-card__symbol" aria-hidden="true">{["⌘", "✳", "◉", "↗", "◎"][index]}</span></div>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
          <div className="skill-clusters">
            {group.clusters.map((cluster) => <div className="skill-cluster" key={cluster.label}>
              <span>{cluster.label}</span>
              <ul className="skill-list">{cluster.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </div>)}
          </div>
        </article>)}
      </div>
      <p className="skills-footnote">Tools reflect my projects and learning; consulting and management are areas I’m actively exploring.</p>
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
        <p>A current industry internship, applied analytics learning, and the engineering degree behind my work.</p>
      </div>
      <div className="experience-grid">
        <article className="timeline-card" data-reveal>
          <span className="micro-label">CURRENT · INDUSTRY EXPERIENCE</span>
          <div className="timeline-marker" aria-hidden="true"><i /></div>
          <div className="timeline-card__content">
            <span className="timeline-meta">SRE & DEVOPS INTERN / CBRE</span>
            <h3>Technology in the built world.</h3>
            <p>CBRE combines real-estate expertise with data and enterprise technology. Being part of that environment has deepened my interest in reliable platforms, automation, and how technology supports complex operations.</p>
            <a className="timeline-company-link" href="https://www.cbre.com/about-us/technology" target="_blank" rel="noreferrer">CBRE technology <ArrowIcon diagonal /></a>
          </div>
        </article>
        <article className="experience-side-stack">
          <div className="education-panel" data-reveal>
            <span className="micro-label">EDUCATION</span>
            <div className="education-orbit" aria-hidden="true">VIT</div>
            <h3>Integrated M.Tech.</h3>
            <p>Software Engineering · ’26</p>
            <span className="education-school">Vellore Institute of Technology · Vellore</span>
          </div>
          <div className="timeline-card timeline-card--compact" data-reveal>
            <span className="micro-label">APPLIED LEARNING · FORAGE</span>
            <div className="timeline-card__content">
              <span className="timeline-meta">DELOITTE / DATA ANALYTICS</span>
              <h3>Data Analytics Job Simulation</h3>
              <p>Created a Tableau dashboard and used Excel analysis to turn data into clear business conclusions.</p>
            </div>
          </div>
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
        <span className="contact-float contact-float--one">IDEA → BUILD</span>
        <span className="contact-float contact-float--two">AI · SYSTEMS · PEOPLE</span>
      </div>
      <div className="contact-copy" data-reveal>
        <div className="section-kicker"><span>05</span><span>OPEN CHANNEL</span></div>
        <h2>Let’s build<br />something <span>useful.</span></h2>
        <p>Open to software engineering, SRE & DevOps, AI/ML, and data opportunities. Have a thoughtful problem to solve? I’d love to hear about it.</p>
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

