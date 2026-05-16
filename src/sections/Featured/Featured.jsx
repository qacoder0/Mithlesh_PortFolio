import { FaBook, FaYoutube } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { featuredCards } from "../../data/portfolioData";
import "./Featured.css";

const thumb =
  "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=400&q=80";

export default function Featured() {
  return (
    <section className="featured" aria-label="Featured links">
      <div className="featured_inner">
        {featuredCards.map((card) => (
          <article
            key={card.id}
            id={card.id === "study" ? "study" : undefined}
            className="featured_card"
          >
            <div className="featured_body">
              <div className="featured_iconWrap">
                {card.icon === "book" ? (
                  <FaBook className="featured_iconBook" />
                ) : (
                  <FaYoutube className="featured_iconYoutube" />
                )}
              </div>
              <h2 className="featured_title">{card.title}</h2>
              <p className="featured_desc">{card.description}</p>
              <a
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                className="featured_cta"
              >
                {card.cta}
                <HiArrowRight className="featured_ctaIcon" aria-hidden />
              </a>
            </div>
            {card.thumbnail && (
              <div className="featured_thumb">
                <img src={thumb} alt="" className="featured_thumbImg" />
                <div className="featured_thumbOverlay" />
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
