function ProjectCard({ title, role, stack, description, link }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      {role && <p className="project-role">{role}</p>}
      {description && <p className="project-description">{description}</p>}
      {stack && <p className="project-stack">{stack}</p>}
      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="project-link">
          Ver más
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
