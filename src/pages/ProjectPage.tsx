import { Link, useParams } from "react-router-dom";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <main>
      <div className="container py-5">
        <Link to="/" className="d-inline-flex align-items-center gap-2 mb-4">
          <i className="bi bi-arrow-left" aria-hidden="true" />
          Back to homepage
        </Link>

        <h1>Project details</h1>
        <p>Selected project: {slug}</p>
      </div>
    </main>
  );
}
