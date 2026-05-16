import Certifications from "../Certifications/Certifications.jsx";
import Resume from "../Resume/Resume.jsx";
import Contact from "../Contact/Contact.jsx";
import "./MetaSections.css";

/** Row for nav targets: Certifications, Resume, Contact */
export default function MetaSections() {
  return (
    <section className="metaSections" aria-label="Certifications, resume, and contact">
      <div className="metaSections_inner">
        <Certifications />
        <Resume />
        <Contact />
      </div>
    </section>
  );
}
