import AboutSection from "../components/home/AboutSection";
import ProjectGrid from "../components/projects/ProjectGrid";
import ContactSection from "../components/home/ContactSection";
import SkillsSection from "../components/home/SkillsSection";

export default function HomePage() {
  return (
    <main>
      <div className="container portfolio-container py-4 py-lg-5">
        <AboutSection />
        <SkillsSection />

        {/* Selected Projects */}
        <section
          id="projects"
          className="portfolio-section p-4 p-lg-5 mb-4"
          aria-labelledby="projects-title"
        >
          <ProjectGrid />
        </section>
        <ContactSection />
      </div>
    </main>
  );
}
