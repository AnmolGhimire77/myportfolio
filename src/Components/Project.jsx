
import "./Project.css";

const projects = [
  {
    title: "Bakery Billing & Accounting App",
    category: "Business Management System",
    description:
      "A React-based bakery billing application designed to manage product sales, generate invoices, calculate VAT, and maintain billing history.",
    technologies: ["React", "JavaScript", "CSS", "Vite", "LocalStorage"],
    github:
      "https://github.com/AnmolGhimire77/bakery-billing-app",
    demo: "https://bakery-billing-app.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <h2>My Projects</h2>
        <p className="projects-subtitle">
          Some of the projects I have worked on.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <div className="project-image-content">
                  <span>BAKERY</span>
                  <h3>Billing System</h3>
                  <p>Sales & Invoice Management</p>
                </div>
              </div>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
