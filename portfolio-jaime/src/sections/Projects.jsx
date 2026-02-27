import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

function Projects() {
  const projects = [
    {
      title: "Protech – Ecommerce de tecnología",
      role: "Full‑Stack Developer (Backend Lead + APIs)",
      stack: "React, Flask, Python, MySQL, PayPal, Cloudinary, ChatGPT, Google Maps",
      description:
        "Plataforma de comercio electrónico con pagos seguros, gestión de imágenes, chatbot y tracking en tiempo real.",
      link: "https://github.com/4GeeksAcademy/lt34-protech",
    },
    {
      title: "Sistema de autenticación JWT con RBAC",
      role: "Full‑Stack Developer",
      stack: "Flask, SQLAlchemy, React, JWT, MySQL",
      description:
        "Sistema de login, roles y rutas protegidas con buenas prácticas de seguridad.",
      link: "https://github.com/jimmbo19/autenticacion3",
    },
  ];

  return (
    <section className="section" id="projects">
      <SectionTitle
        label="Proyectos de desarrollo"
        subtitle="Ejemplos de trabajo como desarrollador Full‑Stack."
      />
      <div className="projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
