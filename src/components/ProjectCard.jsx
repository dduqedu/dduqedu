import { FiLink } from "react-icons/fi";

export default function ProjectCard({ project }) {
  const { title, description, href, image } = project;
  return (
    <a className="card" href={href} target="_blank" rel="noreferrer">
      <div
        className="card-img"
        style={image ? { backgroundImage: `url(${image})` } : undefined}
      />
      <div className="card-overlay">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="card-link" aria-hidden="true">
          <FiLink />
        </span>
      </div>
    </a>
  );
}
