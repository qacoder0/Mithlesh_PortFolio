import { useState, useEffect } from "react";
import { FaBook } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks, HOME_PATH } from "../../data/portfolioData";
import "./Navbar.css";

function isModifiedClick(e) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

/** SPA-style home: scroll to top and drop `#home` from the URL. */
function goToHome(e) {
  if (isModifiedClick(e)) return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  const clean = `${window.location.pathname}${window.location.search}`;
  history.replaceState(null, "", clean || "/");
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={() => setDark((d) => !d)}
      className="navbar_theme"
    >
      <span
        className={`navbar_themeKnob ${dark ? "navbar_themeKnob_on" : "navbar_themeKnob_off"}`}
      />
      <span className="sr-only">Toggle dark mode</span>
    </button>
  );
}

export default function Navbar({ activeId = "home" }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar_inner">
        <a href={HOME_PATH} className="navbar_logo" onClick={goToHome}>
          <span className="navbar_logoMark">MK</span>
        </a>

        <nav className="navbar_nav" aria-label="Primary">
          <ul className="navbar_navList">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={link.id === "home" ? goToHome : undefined}
                  className={`navbar_navLink ${activeId === link.id ? "navbar_navLink_active" : ""}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar_actions">
          <a href="#study" className="navbar_studyCta">
            <FaBook className="navbar_studyCtaIcon" aria-hidden />
            Study Materials
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="navbar_menuBtn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <HiX className="navbar_menuIcon" /> : <HiMenuAlt3 className="navbar_menuIcon" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="navbar_drawer">
          <ul className="navbar_drawerList">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="navbar_drawerLink"
                  onClick={(e) => {
                    if (link.id === "home") goToHome(e);
                    setOpen(false);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#study" className="navbar_drawerStudy" onClick={() => setOpen(false)}>
                <FaBook />
                Study Materials
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
