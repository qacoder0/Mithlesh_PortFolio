import Projects from "../Projects/Projects.jsx";
import Experience from "../Experience/Experience.jsx";
import "./ProjectsExperience.css";

/** Two-column row: Projects | Experience */
export default function ProjectsExperience() {
  return (
    <section className="projectsExperience" aria-label="Projects and experience">
      <div className="projectsExperience_inner">
        <Projects />
        <Experience />
      </div>
    </section>
  );
}
