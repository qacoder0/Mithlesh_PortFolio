import { FaUser, FaArrowRight } from "react-icons/fa";
import { about } from "../../data/portfolioData";
import "./About.css";

/** About — navbar anchor `#about` */
export default function About() {
  return (
    <div id="about" className="about">
      <div className="about_card">
        <div className="about_header">
          <span className="about_iconWrap">
            <FaUser className="about_icon" aria-hidden />
          </span>
          <h2 className="about_title">ABOUT ME</h2>
        </div>
        <div className="about_body">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <a href="#contact" className="about_more">
          More About Me
          <FaArrowRight aria-hidden />
        </a>
      </div>
    </div>
  );
}
