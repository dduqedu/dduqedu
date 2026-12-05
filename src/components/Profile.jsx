import { FaGithub, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

const ICONS = {
  github: FaGithub,
  twitter: FaTwitter,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
};

export default function Profile({ profile, facts }) {
  return (
    <>
      <header className="profile">
        <div className="avatar">
          <img src={profile.avatar} alt={profile.name} />
        </div>
        <div className="profile-info">
          <h1>{profile.name}</h1>
          <p className="title">{profile.title}</p>
          <ul className="socials">
            {profile.socials.map(({ id, label, href }) => {
              const Icon = ICONS[id];
              return (
                <li key={id}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    {Icon && <Icon />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </header>

      <ul className="facts">
        {facts.map((f) => (
          <li key={f.label}>
            <span className="fact-value">{f.value}</span>
            <span className="fact-label">{f.label}</span>
          </li>
        ))}
      </ul>

      <div className="cta">
        <a className="btn btn-primary" href={profile.cv} download>
          Download CV <FiDownload aria-hidden="true" />
        </a>
        <a className="btn btn-secondary" href={`mailto:${profile.email}`}>
          Contact me
        </a>
      </div>
    </>
  );
}
