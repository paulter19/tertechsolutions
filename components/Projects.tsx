import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="tt-section">
      <div className="tt-wrap">
        <div className="tt-section-head">
          <div>
            <p className="tt-kicker">Recent work</p>
            <h2 className="tt-h2">Shipped, and in use.</h2>
          </div>
          <p className="tt-lead">
            A selection of websites, apps, and platforms designed for real businesses and the people using them.
          </p>
        </div>

        <div className="tt-work-grid">
          {projects.map((project, index) => (
            <article key={project.title} className="tt-work">
              <div className={`tt-shot${project.frame === "full" ? " tt-shot-full" : ""}`}>
                <div className="tt-browser" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <img src={project.image} alt={`${project.title} preview`} />
              </div>
              <div className="tt-work-body">
                <p className="tt-kicker">0{index + 1}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tt-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a
                  className="tt-visit"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
