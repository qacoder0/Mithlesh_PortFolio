import { FaLinkedin, FaPaperPlane, FaYoutube, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { hero, stats } from "../../data/portfolioData";
import StatCard from "./StatCard.jsx";
import "./Home.css";

const fallbackWorkspaceBg =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80";

/** Home — section id `home` for scroll spy; URL stays clean (no `#home`). */
export default function Home() {
  const bgUrl = hero.photo || fallbackWorkspaceBg;

  return (
    <section id="home" className="home">
      <div
        className={`home_bg ${hero.photo ? "home_bg_blurred" : ""}`}
        style={{ backgroundImage: `url('${bgUrl}')` }}
        aria-hidden
      />
      <div className="home_overlay" />

      <div className="home_inner">
        <div className="home_content">
          <div className="home_intro" aria-label="Introduction">
            <p className="home_badge">{hero.badge}</p>
            <h1 className="home_title">
              <span className="home_titleGreet">{hero.greeting}</span>{" "}
              <span className="home_name">{hero.name}</span>
            </h1>
            <p className="home_subtitle">{hero.title}</p>
            <p className="home_summary">{hero.summary}</p>
          </div>

          <div className="home_ctas home_introReveal">
            <a href={hero.resumeUrl} className="home_btnPrimary">
              Download Resume
            </a>
            <a href="https://t.me/MithleshChaudhary1234" className="home_btnSecondary">
              <FaPaperPlane className="home_btnSecondaryIcon" aria-hidden />
              Contact Me
            </a>
            <a
              href={hero.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="home_btnLinkedin"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="home_iconSm" aria-hidden />
            </a>
          </div>

          <div className="home_stats home_introReveal home_introReveal_stats">
            {stats.map((s) => (
              <StatCard key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>

        <div className="home_visual">
          <div className="home_photoFrame">
            <div className="home_photoShade" />
            <div
              className="home_photoShell"
              role="img"
              aria-label={hero.photo ? "Professional headshot" : "Professional headshot placeholder"}
            >
              {hero.photo ? (
                <img src={hero.photo} alt={hero.name} className="home_photoImg" />
              ) : (
                <div className="home_photoFallback">MK</div>
              )}
            </div>
          </div>

          <div className="home_contactCard">
            <ul className="home_contactList">
              <li className="home_contactRow">
                <FaMapMarkerAlt className="home_contactIcon home_contactIcon_loc" aria-hidden />
                <span>{hero.location}</span>
              </li>
              <li className="home_contactRow">
                <FaEnvelope className="home_contactIcon home_contactIcon_mail" aria-hidden />
                <a href={`mailto:${hero.email}`}>{hero.email}</a>
              </li>
              <li className="home_contactRow">
                <FaPhoneAlt className="home_contactIcon home_contactIcon_phone" aria-hidden />
                <a href={`tel:${hero.phone.replace(/\s/g, "")}`}>{hero.phone}</a>
              </li>
              <li>
                <a href={hero.youtubeUrl} target="_blank" rel="noreferrer" className="home_youtube">
                  <FaYoutube className="home_iconSm" aria-hidden />
                  YouTube channel
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
