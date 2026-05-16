import { sectionTeasers } from "../../data/portfolioData";
import "./Experience.css";

/** Experience — navbar anchor `#experience` */
export default function Experience() {
  return (
    <div id="experience" className="experience_panel">
      <div className="experience_header">
        <h2 className="experience_title">{sectionTeasers.experience.title}</h2>
        <a href={sectionTeasers.experience.href} className="experience_link">
          {sectionTeasers.experience.linkLabel}
        </a>
      </div>
      <p className="experience_text">
        A concise timeline of roles, impact, and tech stacks. Hook this section to your résumé data when you are
        ready.
      </p>
    </div>
  );
}
