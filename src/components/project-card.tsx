import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type Project = (typeof DATA.projects)[number];

export function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article className={featured ? "project-card featured" : "project-card"} data-reveal>
      <a className="project-preview" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
        <Image src={project.image} width={1200} height={750} alt={project.alt}
          sizes={featured ? "(max-width: 700px) 90vw, 580px" : "(max-width: 700px) 90vw, 470px"} />
      </a>
      <div className="project-copy">
        <p className="eyebrow">{project.category} <span aria-hidden> / </span> {project.dates}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tech-list" aria-label="Technologies">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="project-links">
          {project.links.map(link => <a className="text-link" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.type}<ArrowUpRight size={15} aria-hidden /></a>)}
        </div>
      </div>
    </article>
  );
}
