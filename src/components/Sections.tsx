import { certificates, skillGroups, type Project, type ProjectCategory } from "../data";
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
            I’m R. Divya, an integrated Software Engineering student at VIT. I build across AI, machine learning, data products, and full-stack applications.
          </p>
          <p>
            My projects start with a practical question: how can a system make a complex task clearer, faster, or easier to trust? I enjoy taking that question from data and architecture through to a useful interface.
          </p>
          <a className="text-link" href={linkedInUrl} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowIcon diagonal /></a>
        </div>
      </div>
      <div className="principles" data-reveal>
        <span><b>01</b> Start with the user problem</span>
        <span><b>02</b> Make the system understandable</span>
        <span><b>03</b> Show the work in code</span>
      </div>
    </section>
  );
}

export function ProjectsSection({ activeFilter, filters, projects, totalProjectCount, onFilterChange }: ProjectsSectionProps) {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);
  return (
    <section className="projects-section section-shell" id="projects">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>02</span><span>THE GITHUB WORKSHOP</span></div>
          <h2>Ideas made <span>tangible.</span></h2>
        </div>
        <p>All {totalProjectCount} public builds, with the bigger case studies up front and every source repo one click away.</p>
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
      {featured.length > 0 && <>
        <div className="project-subheading"><span>FEATURED CASE STUDIES</span><span>01 — {featured.length.toString().padStart(2, "0")}</span></div>
        <div className="project-grid project-grid--featured" aria-live="polite">
          {featured.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </>}
      {more.length > 0 && <>
        <div className="project-subheading project-subheading--more"><span>MORE BUILDS</span><span>FROM THE REPOSITORY</span></div>
        <div className="project-grid project-grid--more" aria-live="polite">
          {more.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </>}
      {projects.length === 0 && <p className="empty-filter">No projects in this category yet.</p>}
      <div className="all-projects-note" data-reveal>
        <span>KEEP EXPLORING</span>
        <p>See the repositories, source code, and project history on GitHub.</p>
        <a className="text-link" href="https://github.com/divyarvit?tab=repositories" target="_blank" rel="noreferrer">
          View GitHub profile <ArrowIcon diagonal />
        </a>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="skills-section section-shell" id="skills">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>03</span><span>TOOLS I PUT TO WORK</span></div>
          <h2>Skills with <span>receipts.</span></h2>
        </div>
        <p>A practical toolkit across product engineering, AI, machine learning, analytics, and the systems that connect them.</p>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-panel" data-reveal key={group.label}>
            <div className="skill-panel__top"><span>{group.label}</span><span>0{index + 1}</span></div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul className="skill-list">
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <p className="skills-footnote" data-reveal>Grouped from the technologies visible in my projects, profile, and learning credentials.</p>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="experience-section section-shell" id="experience">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>04</span><span>EXPERIENCE & FOUNDATION</span></div>
          <h2>Learning by <span>doing.</span></h2>
        </div>
        <p>My current experience is grounded in a formal data-analytics simulation, engineering study, and hands-on builds.</p>
      </div>
      <div className="experience-grid">
        <article className="timeline-card" data-reveal>
          <span className="micro-label">JOB SIMULATION · FORAGE</span>
          <div className="timeline-marker" aria-hidden="true"><i /></div>
          <div className="timeline-card__content">
            <span className="timeline-meta">DELOITTE · DATA ANALYTICS</span>
            <h3>Data Analytics Job Simulation</h3>
            <p>Completed a Deloitte virtual job simulation focused on turning business data into clear analysis and recommendations.</p>
            <ul>
              <li>Built a Tableau dashboard to present findings.</li>
              <li>Used Excel to classify data and support business conclusions.</li>
            </ul>
            <span className="simulation-note">Virtual job simulation · Forage</span>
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
      <div className="cert-list cert-list--experience" data-reveal>
        <div className="cert-list__top"><span className="micro-label">LEARNING CREDENTIALS</span><span>{String(certificates.length).padStart(2, "0")} ITEMS</span></div>
        <div className="cert-list__rows">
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
