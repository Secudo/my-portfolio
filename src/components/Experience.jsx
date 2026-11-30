import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="section-heading">Work Experience</h2>
      <div style={{ display: "grid", gap: "1.15rem" }}>
        {experience.map((job) => (
          <article key={job.id} className="editorial-card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.15rem" }}>
                {job.role} <span style={{ color: "var(--gold-accent)", fontWeight: 500 }}>— {job.company}</span>
              </h3>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                {job.period}
              </span>
            </div>

            {(job.type || job.location) && (
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: "0.2rem 0 0.75rem" }}>
                {[job.type, job.location].filter(Boolean).join(" • ")}
              </p>
            )}

            <ul style={{ paddingLeft: "1.2rem", color: "var(--text-main)", fontSize: "0.93rem", marginBottom: "0.85rem" }}>
              {job.points.map((point, idx) => (
                <li key={idx} style={{ marginBottom: "0.3rem" }}>{point}</li>
              ))}
            </ul>

            {job.tech?.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {job.tech.map((t) => (
                  <span key={t} className="pill-tag">{t}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}