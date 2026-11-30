import { certificates } from "../data/portfolioData";

export default function Certificates() {
  return (
    <section id="certificates">
      <h2 className="section-heading">Certificates</h2>
      <div
        style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        }}
      >
        {certificates.map((cert) => (
          <article key={cert.id} className="editorial-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {cert.imageUrl && (
              <img
                src={cert.imageUrl}
                alt={`${cert.title} certificate`}
                style={{
                  width: "100%",
                  height: "155px",
                  objectFit: "cover",
                  borderBottom: "1px solid var(--border-subtle)",
                }}
              />
            )}
            <div style={{ padding: "1.1rem", flex: 1, display: "flex", flexDirection: "column" }}>
              <h3 style={{ fontSize: "1.02rem", marginBottom: "0.25rem" }}>{cert.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.84rem", marginBottom: "0.75rem", flex: 1 }}>
                {cert.issuer} • {cert.date}
              </p>
              {cert.pdfUrl && (
                <a href={cert.pdfUrl} target="_blank" rel="noreferrer" className="gold-link">
                  View Certificate PDF →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}