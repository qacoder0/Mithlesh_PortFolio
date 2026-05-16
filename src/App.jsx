import { useEffect, useState } from "react";
import Navbar from "./sections/Navbar/Navbar.jsx";
import Home from "./sections/Home/Home.jsx";
import Featured from "./sections/Featured/Featured.jsx";
import SkillsAbout from "./sections/SkillsAbout/SkillsAbout.jsx";
import ProjectsExperience from "./sections/ProjectsExperience/ProjectsExperience.jsx";
import MetaSections from "./sections/MetaSections/MetaSections.jsx";
import Footer from "./sections/Footer/Footer.jsx";

function getActiveSection() {
  const ids = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "certifications",
    "resume",
    "contact",
  ];
  const scrollY = window.scrollY + 120;
  let current = "home";
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) current = id;
  }
  return current;
}

export default function App() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    if (window.location.hash.toLowerCase() === "#home") {
      const clean = `${window.location.pathname}${window.location.search}`;
      history.replaceState(null, "", clean || "/");
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = getActiveSection();
      setActiveId(next);
      if (next === "home" && window.location.hash.toLowerCase() === "#home") {
        const clean = `${window.location.pathname}${window.location.search}`;
        history.replaceState(null, "", clean || "/");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app_shell">
      <Navbar activeId={activeId} />
      <main>
        <Home />
        <Featured />
        <SkillsAbout />
        <ProjectsExperience />
        <MetaSections />
      </main>
      <Footer />
    </div>
  );
}
