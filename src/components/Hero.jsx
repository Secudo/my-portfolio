import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <header id="hero" style={{ padding: "3.5rem 1.5rem 2rem", textAlign: "center" }}>
      <div className="container">
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.25rem)", fontWeight: 600, letterSpacing: "-0.01em" }}>
          {profile.name}
        </h1>
        <p style={{ color: "var(--gold-accent)", fontSize: "1.1rem", fontStyle: "italic", marginTop: "0.35rem" }} className="font-serif">
          {profile.title}
        </p>

        {/* Decorative gold divider matching your Blogspot masthead */}
        <div
          style={{
            width: "260px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--gold-accent), transparent)",
            margin: "1.25rem auto",
          }}
        />

        <p style={{ maxWidth: "620px", margin: "0 auto", color: "var(--text-muted)", fontSize: "0.98rem" }}>
          {profile.summary}
        </p>
      </div>
    </header>
  );
}