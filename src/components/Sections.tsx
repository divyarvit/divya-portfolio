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
  const [activeSkillIndex, setActiveSkillIndex] = useState<number | null>(null);
  const activeSkill = activeSkillIndex === null ? null : skillGroups[activeSkillIndex];
  const skillDialogRef = useDialog(activeSkill !== null);

  return (
    <section className="skills-section section-shell" id="skills">
      <div className="skills-signal" aria-hidden="true"><span>SKILL CONSTELLATION</span><i /><i /><i /></div>
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>03</span><span>MY TOOLKIT</span></div>
          <h2>Engineering,<br /><span>data & reliable systems.</span></h2>
        </div>
        <p>Full-stack development, machine learning, AI workflows, and production reliability—grouped by how they fit together.</p>
      </div>
      <div className="skill-orbit-grid" aria-label="Skills grouped by focus area">
        {skillGroups.map((group, index) => <article className={"skill-orbit-card skill-orbit-card--" + index} key={group.label} data-reveal>
          <span className="skill-orbit-card__ghost" aria-hidden="true">0{index + 1}</span>
          <div className="skill-orbit-card__top"><span>0{index + 1} / {group.label}</span><span className="skill-orbit-card__symbol" aria-hidden="true">{["⌘", "✳", "◉", "↗", "◎"][index]}</span></div>
          <h3>{group.title}</h3>
          <span className="skill-orbit-card__signal"><i />{group.signal}</span>
          <p>{group.description}</p>
          <div className="skill-clusters">
            {group.clusters.map((cluster) => <div className="skill-cluster" key={cluster.label}>
              <span>{cluster.label}</span>
              <ul className="skill-list">{cluster.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </div>)}
          </div>
          <button className="skill-pop-trigger" type="button" onClick={() => setActiveSkillIndex(index)} aria-haspopup="dialog" aria-label={"Open the " + group.title + " field note"}>
            <span>Open field note</span><ArrowIcon diagonal />
          </button>
        </article>)}
      </div>
      <p className="skills-footnote"><span className="skills-footnote__pulse" />Production work at CBRE includes IFMHub reliability and Dataiku MLOps. Consulting and product management are growing focus areas.</p>
      <dialog
        className={"skill-pop-dialog skill-pop-dialog--" + (activeSkillIndex ?? 0)}
        ref={skillDialogRef}
        aria-labelledby="skill-pop-title"
        onClose={() => setActiveSkillIndex(null)}
        onClick={(event) => { if (event.target === skillDialogRef.current) setActiveSkillIndex(null); }}
      >
        {activeSkill && <div className="skill-pop-card">
          <div className="skill-pop-card__top"><span>{activeSkill.popupLabel}</span><button className="dialog-close" type="button" onClick={() => setActiveSkillIndex(null)} aria-label="Close skill field note">×</button></div>
          <span className="skill-pop-card__orbit" aria-hidden="true">✳</span>
          <span className="skill-pop-card__index">0{(activeSkillIndex ?? 0) + 1}</span>
          <span className="skill-pop-card__eyebrow">A CLOSER LOOK</span>
          <h2 id="skill-pop-title">{activeSkill.title}</h2>
          <p>{activeSkill.note}</p>
          <div className="skill-pop-card__footer"><i />{activeSkill.signal}<span>✦</span></div>
        </div>}
      </dialog>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="experience-section section-shell" id="experience">
      <div className="section-heading" data-reveal>
        <div>
          <div className="section-kicker"><span>04</span><span>EXPERIENCE / EDUCATION / LEARNING</span></div>
          <h2>Application delivery,<br /><span>infrastructure & AI.</span></h2>
        </div>
        <p>At CBRE, I work across application delivery and infrastructure reliability, from IFMHub production releases to automation, proofs of concept, and Dataiku MLOps.</p>
      </div>
      <div className="profile-details">
        <section className="profile-detail-block work-detail-block" aria-labelledby="work-experience-title">
          <div className="profile-detail-heading" data-reveal>
            <span className="profile-detail-heading__number">01</span>
            <div><span className="micro-label">PROFESSIONAL EXPERIENCE</span><h3 id="work-experience-title">Work experience</h3></div>
          </div>
          <article className="work-role-card" data-reveal>
            <div className="work-role-card__identity">
              <div className="company-emblem" aria-hidden="true">CBRE</div>
              <div className="work-role-card__title">
                <span className="work-role-card__eyebrow"><i /> CURRENT ROLE</span>
                <h4>SRE & DevOps Intern</h4>
                <p>CBRE · Production engineering</p>
              </div>
              <span className="work-role-card__status">APP DELIVERY + INFRA + MLOPS</span>
            </div>
            <div className="work-role-card__detail">
              <div className="work-company-context">
                <span className="micro-label">COMPANY CONTEXT</span>
                <p>CBRE is a commercial real-estate services and investment company. Within its enterprise technology environment, I work on production delivery and operational support across IFMHub and Dataiku MLOps.</p>
                <a className="timeline-company-link" href="https://www.cbre.com/about-us/technology" target="_blank" rel="noreferrer">CBRE technology overview <ArrowIcon diagonal /></a>
              </div>
              <div className="work-role-card__streams">
                <span className="micro-label">MY PRODUCTION WORK · HOW I OPERATE</span>
                <ol className="production-loop" aria-label="Production work loop: release, monitor, troubleshoot, improve">
                  <li className="production-loop__step production-loop__step--release"><span>01</span><strong>Release</strong><i aria-hidden="true">→</i></li>
                  <li className="production-loop__step production-loop__step--monitor"><span>02</span><strong>Monitor</strong><i aria-hidden="true">→</i></li>
                  <li className="production-loop__step production-loop__step--troubleshoot"><span>03</span><strong>Troubleshoot</strong><i aria-hidden="true">→</i></li>
                  <li className="production-loop__step production-loop__step--improve"><span>04</span><strong>Improve</strong></li>
                </ol>
                <div className="work-stream-grid">
                  <article className="work-stream-card">
                    <span className="work-stream-card__index">01 / IFMHUB · APPLICATION DELIVERY</span>
                    <h5>Application releases in production</h5>
                    <p>Take IFMHub changes into production, monitor service behaviour after release, and follow through on issues found during live operation.</p>
                  </article>
                  <article className="work-stream-card">
                    <span className="work-stream-card__index">02 / INFRASTRUCTURE · SRE</span>
                    <h5>Platform health & incident response</h5>
                    <p>Check platform and infrastructure health, investigate outages and service breakages, and troubleshoot issues through recovery.</p>
                  </article>
                  <article className="work-stream-card">
                    <span className="work-stream-card__index">03 / AUTOMATION · ENGINEERING</span>
                    <h5>Automation development & PoCs</h5>
                    <p>Work on operational automation and proof-of-concept initiatives to evaluate practical improvements to platform support and production workflows.</p>
                  </article>
                  <article className="work-stream-card work-stream-card--mlops">
                    <span className="work-stream-card__index">04 / DATAIKU · MLOPS + AI</span>
                    <h5>Production MLOps workflows</h5>
                    <p>Work with MLOps workflows running in Dataiku production and coordinate technical discussions, planning, and follow-up with the US team.</p>
                  </article>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="profile-detail-block applied-detail-block" aria-labelledby="applied-experience-title">
          <div className="profile-detail-heading" data-reveal>
            <span className="profile-detail-heading__number">02</span>
            <div><span className="micro-label">VIRTUAL JOB SIMULATION</span><h3 id="applied-experience-title">Applied experience</h3></div>
          </div>
          <article className="applied-role-card" data-reveal>
            <div className="applied-role-card__brand">D<span>.</span></div>
            <div className="applied-role-card__main">
              <span className="timeline-meta">DELOITTE × FORAGE · APRIL 2025</span>
              <h4>Data Analytics Job Simulation</h4>
              <p>Completed practical tasks in data analysis and forensic technology.</p>
              <ul>
                <li>Built a Tableau dashboard to present findings clearly.</li>
                <li>Used Excel to classify data and draw business conclusions.</li>
              </ul>
            </div>
            <a className="applied-role-card__link" href={basePath + "assets/certificates/deloitte-data-analytics.pdf"} target="_blank" rel="noreferrer" aria-label="Open Deloitte Forage certificate">Certificate <ArrowIcon diagonal /></a>
          </article>
        </section>

        <div className="profile-details__lower">
          <section className="profile-detail-block education-detail-block" aria-labelledby="education-title">
            <div className="profile-detail-heading" data-reveal>
              <span className="profile-detail-heading__number">03</span>
              <div><span className="micro-label">EDUCATION</span><h3 id="education-title">Academic path</h3></div>
            </div>
            <div className="education-records">
              <article className="education-record education-record--primary" data-reveal>
                <span className="education-record__mark">VIT</span>
                <div className="education-record__main">
                  <span className="micro-label">INTEGRATED DUAL DEGREE · 2021—2026</span>
                  <h4>B.Tech. + M.Tech. in Software Engineering</h4>
                  <p>Vellore Institute of Technology · Vellore</p>
                </div>
                <div className="education-record__score"><strong>8.31</strong><span>CGPA / 10</span></div>
              </article>
              <article className="education-record" data-reveal>
                <span className="education-record__mark education-record__mark--small">12</span>
                <div className="education-record__main"><span className="micro-label">HIGHER SECONDARY · 2019—2021</span><h4>Sri Vivekananda College</h4><p>Class 12 · Score 930 / 1000</p></div>
              </article>
              <article className="education-record" data-reveal>
                <span className="education-record__mark education-record__mark--small">10</span>
                <div className="education-record__main"><span className="micro-label">SECONDARY · 2018—2019</span><h4>Camford English High School</h4><p>Class 10 · Score 100</p></div>
              </article>
            </div>
          </section>

          <section className="profile-detail-block certification-detail-block" aria-labelledby="certifications-title">
            <div className="profile-detail-heading" data-reveal>
              <span className="profile-detail-heading__number">04</span>
              <div><span className="micro-label">CERTIFICATES & COURSES</span><h3 id="certifications-title">Learning record</h3></div>
            </div>
            <div className="certification-list">
              {certificates.map((certificate, index) => <a className="certification-row" href={basePath + "assets/" + certificate.file} key={certificate.file} target="_blank" rel="noreferrer" data-reveal>
                <span className="certification-row__number">0{index + 1}</span>
                <span className="certification-row__icon" aria-hidden="true">{certificate.mark}</span>
                <span className="certification-row__copy"><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span>
                <span className="certification-row__date">{certificate.date}</span>
                <ArrowIcon diagonal />
              </a>)}
            </div>
          </section>
        </div>
      </div>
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

