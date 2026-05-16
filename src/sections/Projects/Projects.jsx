import { sectionTeasers } from "../../data/portfolioData";
import "./Projects.css";

/** Projects — navbar anchor `#projects` */
export default function Projects() {
  return (
    <div id="projects" className="projects_panel">
      <div className="projects_header">
        <h2 className="projects_title">{sectionTeasers.projects.title}</h2>
        <a href={sectionTeasers.projects.href} className="projects_link">
          {sectionTeasers.projects.linkLabel}
        </a>
      </div>
      <p className="projects_text">
        Selected builds spanning automation frameworks, APIs, and internal tools. Replace this copy with your
        project highlights.
      </p>
    </div>
  );
}
