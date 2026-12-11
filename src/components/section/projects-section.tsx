import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <section id="projects">
      <h2 className="section-title">Selected projects</h2>
      <div className="project-grid">
        {DATA.projects.map((project, index) => <ProjectCard key={project.title} project={project} featured={index === 0} />)}
      </div>
    </section>
  );
}
