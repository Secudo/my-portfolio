import { useState } from "react";
import { profile } from "../data/portfolioData";

// Optional: Paste a free Formspree (https://formspree.io) or Web3Forms (https://web3forms.com)
// endpoint URL here to send messages directly to your Gmail without leaving the page.
// Leave as "" to open a pre-filled Gmail compose window automatically.
const FORM_ENDPOINT = "";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Option A: Direct delivery to your Gmail via Formspree / Web3Forms
    if (FORM_ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (res.ok) {
          setStatus("sent");
          setFormData({ name: "", email: "", subject: "", message: "" });
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
      return;
    }

    // Option B (Fallback): Open Gmail compose pre-filled with the visitor's message
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  const handleWhatsAppSend = () => {
    if (!profile.whatsapp) return;
    const text = encodeURIComponent(
      `Hi! I'm ${formData.name || "a visitor"} (${formData.email || "no email"}).\n\n${formData.message}`
    );
    const separator = profile.whatsapp.includes("?") ? "&" : "?";
    window.open(`${profile.whatsapp}${separator}text=${text}`, "_blank", "noopener,noreferrer");
  };

  const inputStyle = {
    width: "100%",
    padding: "0.7rem 0.9rem",
    borderRadius: "5px",
    border: "1px solid var(--border-subtle)",
    background: "var(--bg-cream)",
    color: "var(--text-main)",
    fontFamily: "inherit",
    fontSize: "0.93rem",
  };

  return (
    <section id="contact" className="container" style={{ paddingBottom: "4rem" }}>
      <h2 className="section-heading">Get In Touch</h2>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          alignItems: "start",
        }}
      >
        {/* Message Compose Card */}
        <form
          onSubmit={handleSubmit}
          className="editorial-card"
          style={{ padding: "1.75rem", gridColumn: "span 2", display: "grid", gap: "1rem" }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
            Have a project, role, or question in mind? Send a message directly to my inbox.
          </p>

          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Jane Doe"
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                Your Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="jane@example.com"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
              Subject
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Software Engineering Opportunity"
              value={formData.subject}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
              Message
            </label>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                background: "var(--slate-dark)",
                color: "#e6c994",
                border: "none",
                padding: "0.75rem 1.5rem",
                borderRadius: "5px",
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {status === "sending" ? "Sending..." : "Send Message →"}
            </button>

   

            {status === "sent" && (
              <span style={{ color: "#15803d", fontSize: "0.88rem", fontWeight: 500 }}>
                {FORM_ENDPOINT
                  ? "Message sent to my Gmail!"
                  : "Gmail compose opened with your message."}
              </span>
            )}
            {status === "error" && (
              <span style={{ color: "#b91c1c", fontSize: "0.88rem" }}>
                Something went wrong. You can also email me directly at {profile.email}.
              </span>
            )}
          </div>
        </form>

        {/* Direct Links Sidebar */}
        <aside style={{ display: "grid", gap: "0.65rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Direct Contact</h3>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="connect-btn">
              <span>{profile.email}</span>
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
        </aside>
      </div>
    </section>
  );
}