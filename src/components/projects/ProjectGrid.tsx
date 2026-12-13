import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section id="projects" className="py-5" aria-labelledby="projects-title">
      <div className="container">
        <div className="mb-4">
          <h2 id="projects-title">Selected projects</h2>

          <p>Check out the latest projects I've worked on.</p>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {projects.map((project) => (
            <div className="col" key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
