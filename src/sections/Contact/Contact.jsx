import { FaEnvelope } from "react-icons/fa";
import "./Contact.css";

/** Contact — navbar anchor `#contact` */
export default function Contact() {
  return (
    <article id="contact" className="contact_card">
      <FaEnvelope className="contact_icon" aria-hidden />
      <h2 className="contact_title">Contact</h2>
      <p className="contact_text">
        Wire a form service (Formspree, etc.) or list your preferred channels.
      </p>
    </article>
  );
}
