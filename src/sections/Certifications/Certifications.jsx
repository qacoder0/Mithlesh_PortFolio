import { FaCertificate } from "react-icons/fa";
import "./Certifications.css";

/** Certifications — navbar anchor `#certifications` */
export default function Certifications() {
  return (
    <article id="certifications" className="certifications_card">
      <FaCertificate className="certifications_icon" aria-hidden />
      <h2 className="certifications_title">Certifications</h2>
      <p className="certifications_text">
        Add ISTQB, cloud, or tool-specific certs here. This block keeps your navbar anchor working.
      </p>
    </article>
  );
}
