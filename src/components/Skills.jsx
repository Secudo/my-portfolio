import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="section-heading">Technical Skills</h2>
      <div
        style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        {skills.map((group) => (
          <div key={group.category} className="editorial-card" style={{ padding: "1.4rem" }}>
            <h3 style={{ fontSize: "1.12rem", marginBottom: "0.85rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--border-subtle)" }}>
              {group.category}
            </h3>
            <ul style={{ listStyle: "none", display: "grid", gap: "0.65rem" }}>
              {group.items.map((skill) => (
                <li key={skill.name}>
                  <div style={{ fontWeight: 600, fontSize: "0.93rem", color: "var(--slate-dark)" }}>
                    {skill.name}
                  </div>
                  {skill.context && (
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{skill.context}</div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}