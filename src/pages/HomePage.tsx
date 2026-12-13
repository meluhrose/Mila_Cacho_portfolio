export default function HomePage() {
  return (
    <main>
      <div className="container portfolio-container py-4 py-lg-5">
        <section className="portfolio-section p-4 p-lg-5 mb-4">
          <p className="text-uppercase fw-semibold">
            Howdy!
          </p>

          <h1>Hi, I'm Mila.</h1>

          <h2>Frontend Developer</h2>

          <div className="d-flex flex-wrap gap-3">
            <a href="#projects" className="btn primary-btn">
              Explore my work
            </a>

            <a href="#about" className="btn secondary-btn">
              About me
            </a>
          </div>
        </section>

        <section
          id="projects"
          className="portfolio-section p-4 p-lg-5 mb-4"
        >
          <h2 className="mb-4 fs-h2">Selected projects</h2>

          <p>Bubbles, Online Shop and Holidaze.</p>
        </section>

        <section
          id="about"
          className="portfolio-section p-4 p-lg-5"
        >
          <h2 className="mb-4 fs-h2">About me</h2>

          <p className="mb-4">
              Hi there!👋 I'm currently studying Frontend Development at Noroff. I enjoy turning ideas into digital experiences with
              thoughtful design and a focus on usability and simplicity.
            </p>
            <p>
              When I'm not coding or designing, you'll find me experimenting
              with fashion, spinning vinyl records or spending quality time with my dog.
            </p>
            <p>
              Feel free to explore my portfolio and reach out if you'd like to
              connect!
            </p>
        </section>
      </div>
    </main>
  );
}