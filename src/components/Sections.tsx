import { certificates, type Project, type ProjectCategory } from "../data";
import { ArrowIcon } from "./ArrowIcon";
import { ProjectCard } from "./ProjectCard";

export type ProjectFilter = "All" | ProjectCategory;

interface ProjectsSectionProps {
  activeFilter: ProjectFilter;
  filters: ProjectFilter[];
  projects: Project[];
  totalProjectCount: number;
  onFilterChange: (filter: ProjectFilter) => void;
}

const linkedInUrl = "https://www.linkedin.com/in/r-divya-8a9a03357/";
const emailAddress = "rdivyavit2003@gmail.com";
const basePath = import.meta.env.BASE_URL;

export function AboutSection() {
  return (
    <section className="intro-strip section-shell" id="about">
      <div className="section-kicker" data-reveal><span>01</span><span>THE PERSON BEHIND THE SYSTEMS</span></div>
      <div className="intro-grid">
        <h2 data-reveal>Curiosity, shaped<br />into <span>working software.</span></h2>
        <div className="intro-copy" data-reveal>
          <p>
            My software engineering background at VIT informs my work across machine learning, data products, and full-stack applications.
          </p>
          <p>
            I care about the whole path: understanding the problem, shaping the system, and making the interface feel considered.
          </p>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noreferrer">A little more about me <ArrowIcon diagonal /></a>
        </div>
      </div>
      <div className="principles" data-reveal>
        <span><b>01</b> Start with the user problem</span>
        <span><b>02</b> Make the system understandable</span>
        <span><b>03</b> Measure what the product improves</span>
      </div>
    </section>
  );
}

export function ProjectsSection({ activeFilter, filters, projects, totalProjectCount, onFilterChange }: ProjectsSectionProps) {
  return (
    <section className="projects-section section-shell" id="projects">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>02</span><span>SELECTED WORK</span></div>
          <h2>Ideas made <span>tangible.</span></h2>
        </div>
        <p>Projects across intelligent products, machine learning, and collaborative systems.</p>
      </div>
      <div className="project-toolbar" data-reveal>
        <div className="filter-group" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              className={activeFilter === filter ? "filter-chip is-active" : "filter-chip"}
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
              {filter === "All" && <span>{totalProjectCount.toString().padStart(2, "0")}</span>}
            </button>
          ))}
        </div>
        <span className="project-count">SHOWING {projects.length.toString().padStart(2, "0")} PROJECTS</span>
      </div>
      <div className="project-grid" aria-live="polite">
        {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
      <div className="all-projects-note" data-reveal>
        <span>MORE IN THE WORKSHOP</span>
        <p>Browse the source repos for implementation details and project history.</p>
        <a className="text-link" href="https://github.com/divyarvit?tab=repositories" target="_blank" rel="noreferrer">
          View all GitHub projects <ArrowIcon diagonal />
        </a>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="approach-section section-shell" id="approach">
      <div className="section-kicker" data-reveal><span>03</span><span>HOW I APPROACH A BUILD</span></div>
      <div className="approach-heading" data-reveal>
        <h2>From a messy problem<br />to a <span>clear signal.</span></h2>
        <p>A simple process keeps the work grounded, explainable, and useful.</p>
      </div>
      <div className="process-track" data-reveal>
        <article className="process-step">
          <span className="process-step__number">01 / DISCOVER</span>
          <div className="process-icon process-icon--discover"><i /><i /><i /></div>
          <h3>Find the real question</h3>
          <p>Understand who needs help, what they do today, and where the friction lives.</p>
        </article>
        <span className="process-connector" aria-hidden="true">⟶</span>
        <article className="process-step">
          <span className="process-step__number">02 / SHAPE</span>
          <div className="process-icon process-icon--shape"><i /><i /><i /><i /></div>
          <h3>Make the system legible</h3>
          <p>Choose the right data, model, and product flow, then make their roles clear.</p>
        </article>
        <span className="process-connector" aria-hidden="true">⟶</span>
        <article className="process-step">
          <span className="process-step__number">03 / SHIP</span>
          <div className="process-icon process-icon--ship"><i /><i /><i /></div>
          <h3>Show what changed</h3>
          <p>Build a working experience and explain its limits, results, and next steps.</p>
        </article>
      </div>
    </section>
  );
}

export function CredentialsSection() {
  return (
    <section className="credentials-section section-shell">
      <div className="credentials-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>04</span><span>FOUNDATION & CREDENTIALS</span></div>
          <h2>Built on a curious<br /><span>engineering mindset.</span></h2>
        </div>
        <div className="credential-stamp"><span>CGPA</span><strong>8.31</strong><small>OUT OF 10</small></div>
      </div>
      <div className="credentials-grid">
        <article className="education-card" data-reveal>
          <span className="micro-label">EDUCATION / 2021—2026</span>
          <h3>Integrated B.Tech + M.Tech</h3>
          <p>Software Engineering · Vellore Institute of Technology</p>
          <div className="education-card__foot"><span>VIT · VELLORE</span><span>SOFTWARE ENGINEERING</span></div>
        </article>
        <div className="cert-list" data-reveal>
          <div className="cert-list__top"><span className="micro-label">CERTIFICATIONS</span><span>04 CREDENTIALS</span></div>
          {certificates.map((certificate, index) => (
            <a className="cert-row" href={basePath + "assets/" + certificate.file} key={certificate.file} target="_blank" rel="noreferrer">
              <span className="cert-row__number">{String(index + 1).padStart(2, "0")}</span>
              <span className="cert-row__title"><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span>
              <ArrowIcon diagonal />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section section-shell" id="contact">
      <div className="contact-art" aria-hidden="true">
        <span className="contact-orbit contact-orbit--one" />
        <span className="contact-orbit contact-orbit--two" />
        <span className="contact-spark contact-spark--one">✳</span>
        <span className="contact-spark contact-spark--two">✦</span>
        <span className="contact-core">LET’S<br />MAKE</span>
      </div>
      <div className="contact-copy" data-reveal>
        <div className="section-kicker"><span>05</span><span>OPEN CHANNEL</span></div>
        <h2>Have a good<br />problem to <span>solve?</span></h2>
        <p>I’m open to software engineering, AI/ML, and data opportunities, along with thoughtful collaborations.</p>
        <a className="button button--primary" href={"mailto:" + emailAddress}>Start a conversation <ArrowIcon diagonal /></a>
        <div className="contact-links">
          <a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a href="https://github.com/divyarvit" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a href={"mailto:" + emailAddress}>Email <ArrowIcon diagonal /></a>
        </div>
      </div>
    </section>
  );
}

