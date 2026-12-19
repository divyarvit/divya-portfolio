import type { Project } from "../data";
import { ArrowIcon } from "./ArrowIcon";
import { VisualSketch } from "./VisualSketch";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={"project-card project-card--" + project.visual} data-reveal>
      <div className="project-card__visual">
        <VisualSketch kind={project.visual} />
        <span className="visual-caption">CONCEPT UI · SAMPLE VISUAL</span>
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__eyebrow"><span className="category-pin" />{project.eyebrow}</div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-detail">{project.detail}</p>
        <ul className="tag-list" aria-label="Technology used">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
          Explore source <ArrowIcon diagonal />
        </a>
      </div>
    </article>
  );
}

