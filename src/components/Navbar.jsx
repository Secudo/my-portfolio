export default function Navbar() {
  const navItems = [
    { label: "ABOUT", href: "#about" },
    { label: "PROJECTS", href: "#projects" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "SKILLS", href: "#skills" },
    { label: "CERTIFICATES", href: "#certificates" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <div className="container" style={{ position: "sticky", top: "0.75rem", zIndex: 20 }}>
      <nav
        style={{
          background: "var(--slate-dark)",
          padding: "0.85rem 1.5rem",
          borderRadius: "3px",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1.75rem",
          boxShadow: "0 4px 14px rgba(31, 44, 51, 0.12)",
        }}
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            style={{
              color: "#e6c994",
              textDecoration: "none",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}