import { FaServer, FaCode, FaToolbox, FaFlask } from "react-icons/fa";
import { skillCategories } from "../../data/portfolioData";
import "./Skills.css";

const barClass = {
  green: "skills_bar_green",
  blue: "skills_bar_blue",
  purple: "skills_bar_purple",
  orange: "skills_bar_orange",
};

const icons = {
  test: FaFlask,
  server: FaServer,
  layout: FaCode,
  tool: FaToolbox,
};

/** Skills column content (used inside `SkillsAbout` layout). */
export default function SkillsPanel() {
  return (
    <>
      <h2 className="skills_heading">TECHNICAL SKILLS</h2>
      <div className="skills_grid">
        {skillCategories.map((cat) => {
          const Icon = icons[cat.icon] || FaToolbox;
          const bar = barClass[cat.accent] || barClass.blue;
          return (
            <article key={cat.id} className="skills_card">
              <div className="skills_cardBody">
                <div className="skills_cardIcon">
                  <Icon className="skills_cardIconSvg" aria-hidden />
                </div>
                <h3 className="skills_cardTitle">{cat.title}</h3>
                <ul className="skills_tagList">
                  {cat.items.map((item) => (
                    <li key={item} className="skills_tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`skills_bar ${bar}`} />
            </article>
          );
        })}
      </div>
    </>
  );
}
