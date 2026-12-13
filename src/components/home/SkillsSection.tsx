import { skills } from "../../data/skills";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="portfolio-section p-4 p-lg-5 mb-4"
      aria-labelledby="skills-title"
    >
      {/* Section heading */}
      <div className="text-center mb-4">
        <h2 id="skills-title" className="mb-3">
          My Skills
        </h2>

        <p className="mb-0">
          Technologies and tools I use to bring my ideas to life.
        </p>
      </div>

      {/* Skills grid */}
      <ul className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 list-unstyled mb-0">
        {skills.map((skill) => (
          <li className="col" key={skill.name}>
            <div className="skill-card h-100 d-flex flex-column align-items-center justify-content-center gap-3 p-3">
              <img
                src={skill.icon}
                alt=""
                className="skill-icon"
                loading="lazy"
              />

              <span className="skill-name text-center">
                {skill.name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}