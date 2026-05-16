import SkillsPanel from "../Skills/SkillsPanel.jsx";
import About from "../About/About.jsx";
import "./SkillsAbout.css";

/**
 * Combined layout for nav targets `#skills` and `#about` (two columns on large screens).
 */
export default function SkillsAbout() {
  return (
    <section className="skillsAbout" aria-label="Skills and about">
      <div className="skillsAbout_inner">
        <div className="skillsAbout_grid">
          <div id="skills" className="skillsAbout_skillsCol">
            <SkillsPanel />
          </div>
          <About />
        </div>
      </div>
    </section>
  );
}
