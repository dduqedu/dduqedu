import { useEffect, useState } from "react";
import { profile, facts, projects, skills } from "./data.js";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Profile from "./components/Profile.jsx";
import Tabs from "./components/Tabs.jsx";
import ProjectCard from "./components/ProjectCard.jsx";

export default function App() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );
  const [tab, setTab] = useState("portfolio");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  return (
    <main className="page">
      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      />

      <Profile profile={profile} facts={facts} />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "portfolio", label: "Portfolio" },
          { id: "skills", label: "Skills" },
        ]}
      />

      <section
        id={`panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="panel"
      >
        {tab === "portfolio" ? (
          <div className="grid">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        ) : (
          <ul className="skills">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </section>

      <footer className="footer">{profile.footer}</footer>
    </main>
  );
}
