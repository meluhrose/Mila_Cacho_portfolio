import { Link } from "react-router-dom";
import type { Project } from "../../types/project";
import "../../styles/components/project-card.css";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card project-card h-100">
      {/* Project thumbnail */}
      <img
        src={project.image}
        alt={project.imageAlt}
        className="card-img-top project-card-image"
        loading="lazy"
      />

      {/* Project information */}
      <div className="card-body d-flex flex-column p-4">
        <p className="project-category mb-2">{project.category}</p>

        <h3 className="project-title mb-3">{project.title}</h3>

        <p className="project-description mb-4">{project.shortDescription}</p>

        {/* Project article link */}
        <Link
          to={`/projects/${project.id}`}
          className="btn primary-btn mt-auto w-100"
          aria-label={`Read more about ${project.title}`}
        >
          Read more
          <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
