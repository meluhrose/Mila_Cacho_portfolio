import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ShareButton from "../components/projects/ShareButton";
import "../styles/pages/project-page.css";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find((project) => project.id === slug);

  // Project not found
  if (!project) {
    return (
      <main className="container py-5 text-center">
        <h1>Project not found</h1>
        <p>The project you are looking for could not be found.</p>

        <Link to="/" className="btn primary-btn">
          Back to homepage
        </Link>
      </main>
    );
  }

  return (
    <main>
      <div className="container py-5">
        <article className="project-article mx-auto">
          {/* Back navigation */}
          <Link to="/" className="d-inline-flex align-items-center gap-2 mb-4">
            <i className="bi bi-arrow-left" aria-hidden="true" />
            Back to homepage
          </Link>

          {/* Project header */}
          <header className="mb-4">
            <p className="project-category mb-3">{project.category}</p>

            <h1 className="mb-3">{project.title}</h1>

            <p className="project-article-intro mb-0">
              {project.shortDescription}
            </p>
          </header>

          {/* Project image */}
          <figure className="mb-4">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="img-fluid project-article-image"
            />

            <figcaption className="project-image-caption mt-2">
              {project.imageCaption}
            </figcaption>
          </figure>

          {/* Project links */}
          <div className="d-flex flex-wrap gap-3 mb-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary-btn"
            >
              Live website
              <i className="bi bi-box-arrow-up-right ms-2" aria-hidden="true" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary-btn"
            >
              <i className="bi bi-github me-2" aria-hidden="true" />
              GitHub README
            </a>
          </div>

          {/* Project overview */}
          <section className="mb-5">
            <h2 className="mb-3">Project overview</h2>
            <p>{project.description}</p>
          </section>

          {/* Technologies */}
          <section className="mb-5">
            <h2 className="mb-3">Technologies used</h2>

            <ul className="list-unstyled d-flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="technology-tag">
                  {technology}
                </li>
              ))}
            </ul>
          </section>

          {/* Features */}
          <section className="mb-5">
            <h2 className="mb-3">Key features</h2>

            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          {/* Portfolio 2 improvements */}
          <section className="project-improvements p-4 mb-4">
            <h2 className="mb-3">Portfolio 2 improvements</h2>

            <p>
              As part of Portfolio 2, I reviewed and improved this project with
              a focus on usability and maintainability.
            </p>

            <ul className="project-feature-list mb-0">
              {project.improvements.map((improvement) => (
                <li key={improvement}>{improvement}</li>
              ))}
            </ul>
          </section>
          <ShareButton />
        </article>
      </div>
    </main>
  );
}
