import { profile } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about">
      <h2 className="section-heading">About Me</h2>
      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          alignItems: "start",
        }}
      >
        {/* Main Bio Card */}
        <div className="editorial-card" style={{ padding: "1.75rem", gridColumn: "span 2" }}>
          <div style={{ display: "grid", gap: "1rem" }}>
            {profile.about?.map((paragraph, idx) => (
              <p key={idx} style={{ color: "var(--text-main)", fontSize: "0.96rem" }}>
                {paragraph}
              </p>
            ))}
          </div>
          <div
            style={{
              marginTop: "1.25rem",
              paddingTop: "1rem",
              borderTop: "1px solid var(--border-subtle)",
              fontSize: "0.88rem",
              color: "var(--text-muted)",
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            {profile.education && (
              <span>
                <strong style={{ color: "var(--slate-dark)" }}>Education:</strong>{" "}
                {profile.education.degree}, {profile.education.school}
              </span>
            )}
            {profile.location && (
              <span>
                <strong style={{ color: "var(--slate-dark)" }}>Location:</strong> {profile.location}
              </span>
            )}
          </div>
        </div>

        {/* Sidebar Links Card matching "Connect With Us" */}
        <aside style={{ display: "grid", gap: "0.65rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Connect With Me</h3>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="connect-btn">
              <span>GitHub</span>
              <span style={{ color: "var(--gold-accent)" }}>→</span>
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="connect-btn">
              <span>LinkedIn</span>
              <span style={{ color: "var(--gold-accent)" }}>→</span>
            </a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="connect-btn">
              <span>Email Me</span>
              <span style={{ color: "var(--gold-accent)" }}>→</span>
            </a>
          )}
          {profile.telegram && (
  <a href={profile.telegram} target="_blank" rel="noreferrer" className="connect-btn">
    <span>Telegram</span>
    <span style={{ color: "var(--gold-accent)" }}>→</span>
  </a>
)}
{profile.viber && (
  <a href={profile.viber} className="connect-btn">
    <span>Viber</span>
    <span style={{ color: "var(--gold-accent)" }}>→</span>
  </a>
)}
{profile.whatsapp && (
  <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="connect-btn">
    <span>WhatsApp</span>
    <span style={{ color: "var(--gold-accent)" }}>→</span>
  </a>
)}
        </aside>
      </div>
    </section>
  );
}