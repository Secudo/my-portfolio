import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-heading">Featured Projects</h2>
      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        }}
      >
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="editorial-card"
            style={{
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              gridColumn: index === 0 ? "1 / -1" : "auto",
            }}
          >
            {project.imageUrl && (
              <img
                src={project.imageUrl}
                alt={`${project.title} preview`}
                style={{
                  width: "100%",
                  height: index === 0 ? "300px" : "195px",
                  objectFit: "cover",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              />
            )}

            <div style={{ padding: "1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
              <h3 style={{ fontSize: index === 0 ? "1.4rem" : "1.18rem", marginBottom: "0.45rem" }}>
                {project.title}
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.93rem", marginBottom: "1rem", flex: 1 }}>
                {project.description}
              </p>

              {project.tech?.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
                  {project.tech.map((item) => (
                    <span key={item} className="pill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ display: "flex", gap: "1.25rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="gold-link">
                    GitHub Repository →
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="gold-link">
                    Live Preview →
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}