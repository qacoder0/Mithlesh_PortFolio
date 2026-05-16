import { FaFileAlt } from "react-icons/fa";
import "./Resume.css";

/** Resume — navbar anchor `#resume` */
export default function Resume() {
  return (
    <article id="resume" className="resume_card">
      <FaFileAlt className="resume_icon" aria-hidden />
      <h2 className="resume_title">Resume</h2>
      <p className="resume_text">
        Place your PDF in <code className="resume_code">public/</code> and link it from the hero button.
      </p>
    </article>
  );
}
