import profilePicture from "../../assets/mila-portfolio.jpg";

export default function AboutSection() {
  function scrollToProjects() {
    document.getElementById("projects")?.scrollIntoView({
      block: "start",
    });
  }

  return (
    <section
      id="about"
      className="portfolio-section about-me p-4 p-lg-5 mb-4"
      aria-labelledby="about-title"
    >
      <div className="row align-items-center g-4 g-lg-5">
        {/* Profile picture */}
        <div className="col-12 col-md-4 text-center">
          <img
            src={profilePicture}
            alt="Portrait of Mila Cacho"
            className="profile-picture img-fluid rounded-circle"
          />
        </div>

        {/* About me content */}
        <div className="col-12 col-md-8">
          <p className="about-label text-uppercase fw-semibold mb-3">
            Howdy! 👋
          </p>

          <h1 id="about-title" className="my-name mb-3">
            Mila Cacho
          </h1>

          <h2 className="about-subtitle mb-4">
            Frontend Developer
          </h2>

          <p>
            Hi there! I'm currently studying Frontend Development
            at Noroff. I enjoy turning ideas into digital experiences
            with thoughtful design and a focus on usability and
            simplicity.
          </p>

          <p>
            When I'm not coding or designing, you'll find me
            experimenting with fashion, spinning vinyl records
            or spending quality time with my dog.
          </p>

          <p>
            Feel free to explore my portfolio and reach out
            if you'd like to connect!
          </p>

          <div className="d-flex flex-wrap gap-3 mt-4">
            <button
              type="button"
              className="btn primary-btn"
              onClick={scrollToProjects}
            >
              Check out my projects
              <i
                className="bi bi-arrow-down ms-2"
                aria-hidden="true"
              />
            </button>

            <a
              href="mailto:meluhrose@gmail.com"
              className="btn secondary-btn"
            >
              Reach out
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}