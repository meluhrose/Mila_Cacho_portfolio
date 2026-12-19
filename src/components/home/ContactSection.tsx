import resume from '../../assets/Mila_Cacho_resume.pdf';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="portfolio-section contact-section p-4 p-lg-5"
      aria-labelledby="contact-title"
    >
      {/* Contact heading */}
      <div className="text-center mb-4 ">
        <h2 id="contact-title" className="mb-3 text-uppercase">
          Let's connect!
        </h2>

        <p className="mb-0">
          If you like what you see or have a project in mind, I'd love to hear
          from you!
        </p>
      </div>

      {/* Contact cards */}
      <div className="row row-cols-1 row-cols-md-3 g-3">
        {/* Email */}
        <div className="col">
          <a
            href="mailto:meluhrose@gmail.com"
            className="contact-card h-100 d-flex flex-column align-items-center gap-3 p-4 text-center text-decoration-none"
          >
            <i className="bi bi-envelope contact-icon" aria-hidden="true" />

            <span className="contact-card-title">Email me</span>

            <span className="contact-card-description">Get in touch</span>
          </a>
        </div>

        {/* GitHub */}
        <div className="col">
          <a
            href="https://github.com/meluhrose"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card h-100 d-flex flex-column align-items-center gap-3 p-4 text-center text-decoration-none"
          >
            <i className="bi bi-github contact-icon" aria-hidden="true" />

            <span className="contact-card-title">GitHub</span>

            <span className="contact-card-description">Explore my code</span>
          </a>
        </div>

        {/* Download CV */}
        <div className="col">
          <a
            href={resume}
            download="Mila_Cacho_resume.pdf"
            className="contact-card h-100 d-flex flex-column align-items-center gap-3 p-4 text-center text-decoration-none"
          >
            <i
              className="bi bi-file-earmark-arrow-down contact-icon"
              aria-hidden="true"
            />

            <span className="contact-card-title">Download CV</span>

            <span className="contact-card-description">View my experience</span>
          </a>
        </div>
      </div>
    </section>
  );
}
