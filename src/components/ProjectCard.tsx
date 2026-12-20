import { useEffect, useRef, useState } from "react";
import type { Project } from "../data";
import { ArrowIcon } from "./ArrowIcon";
import { VisualSketch } from "./VisualSketch";

interface ProjectCardProps {
  project: Project;
  reveal?: boolean;
}

export function ProjectCard({ project, reveal = true }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = "project-dialog-title-" + project.number;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <article className={"project-card project-card--" + project.visual + (project.featured ? " project-card--featured" : " project-card--compact")} data-reveal={reveal ? "" : undefined}>
      {project.featured && <div className="project-card__visual">
        <VisualSketch kind={project.visual} />
        <span className="visual-caption">INTERFACE STUDY · PROJECT CONCEPT</span>
        <span className="project-number">{project.number}</span>
      </div>}
      <div className="project-card__body">
        <div className="project-card__eyebrow"><span className="category-pin" />{project.eyebrow}<span className="project-card__number">/{project.number}</span></div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        {project.featured && <ul className="tag-list" aria-label="Technology used">
          {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
        </ul>}
        <div className="project-card__actions">
          <button className="text-link project-open" type="button" onClick={() => setIsOpen(true)} aria-haspopup="dialog">
            Open project card <ArrowIcon />
          </button>
          {!project.featured && <a className="text-link project-source" href={project.repository} target="_blank" rel="noreferrer" aria-label={"Open " + project.name + " repository on GitHub"}>
            Source <ArrowIcon diagonal />
          </a>}
        </div>
      </div>
      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIsOpen(false);
        }}
      >
        <div className="project-dialog__panel">
          <div className={"project-dialog__hero project-dialog__hero--" + project.visual}>
            <div className="project-dialog__top">
              <span className="micro-label">PROJECT CARD / {project.number}</span>
              <button className="dialog-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close project details">×</button>
            </div>
            <div className="project-dialog__hero-copy">
              <span className="dialog-eyebrow">{project.eyebrow}</span>
              <h2 id={titleId}>{project.name}</h2>
            </div>
            <div className="project-dialog__hero-orb" aria-hidden="true"><span>{project.category}</span><strong>{project.number}</strong><i>✳</i></div>
          </div>
          <p className="dialog-summary">{project.summary}</p>
          <div className="dialog-detail">
            <span>WHAT I BUILT</span>
            <p>{project.detail}</p>
          </div>
          <ul className="dialog-highlights">
            {project.highlights.map((highlight) => <li key={highlight}><i aria-hidden="true">↗</i>{highlight}</li>)}
          </ul>
          <div className="dialog-stack">
            <span>TOOLS & TECHNOLOGIES</span>
            <ul className="tag-list" aria-label="Project tools">
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <a className="button button--primary dialog-repository" href={project.repository} target="_blank" rel="noreferrer">
            Open source on GitHub <ArrowIcon diagonal />
          </a>
        </div>
      </dialog>
    </article>
  );
}
