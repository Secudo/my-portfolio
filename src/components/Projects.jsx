import { useState } from "react";
import { projects } from "../data/portfolioData";

function getProjectItems(project) {
  if (Array.isArray(project.media) && project.media.length > 0) {
    return project.media;
  }

  const items = [];
  if (Array.isArray(project.slides) && project.slides.length > 0) {
    project.slides.forEach((s) => {
      items.push({
        type: "image",
        src: typeof s === "string" ? s : s.src,
        caption: typeof s === "string" ? "" : s.caption || "",
      });
    });
  } else if (project.imageUrl) {
    items.push({
      type: "image",
      src: project.imageUrl,
      caption: "",
    });
  }

  if (project.videoUrl) {
    items.push({
      type: "video",
      src: project.videoUrl,
      caption: "Project Video",
    });
  }

  return items;
}

function ProjectMedia({ project, isFeatured }) {
  const [index, setIndex] = useState(0);
  const items = getProjectItems(project);
  if (items.length === 0) return null;

  const safeIndex = index < items.length ? index : 0;
  const current = items[safeIndex];
  const mediaHeight = isFeatured ? "320px" : "215px";

  const prevItem = () => {
    setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const nextItem = () => {
    setIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const isYouTube =
    current.type === "video" &&
    current.src &&
    (current.src.includes("youtube.com/watch") || current.src.includes("youtu.be/"));

  const youtubeId = isYouTube
    ? current.src.includes("youtu.be/")
      ? current.src.split("youtu.be/")[1]?.split("?")[0]
      : new URLSearchParams(current.src.split("?")[1]).get("v")
    : null;

  return (
    <div
      style={{
        position: "relative",
        borderBottom: "1px solid var(--border-subtle)",
        background: "#1f2c33",
      }}
    >
      {current.type === "video" ? (
        isYouTube ? (
          <iframe
            key={current.src}
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={current.caption || project.title}
            style={{ width: "100%", height: mediaHeight, border: 0, display: "block" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            key={current.src}
            src={current.src}
            controls
            preload="metadata"
            style={{ width: "100%", height: mediaHeight, objectFit: "cover", display: "block" }}
          />
        )
      ) : current.src ? (
        <img
          key={current.src}
          src={current.src}
          alt={current.caption || `${project.title} preview`}
          style={{
            width: "100%",
            height: mediaHeight,
            objectFit: "cover",
            display: "block",
            background: "var(--bg-cream)",
          }}
        />
      ) : (
        <div
          style={{
            height: mediaHeight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            color: "#e6c994",
            fontSize: "0.85rem",
            textAlign: "center",
          }}
        >
          Image not found in projectImages — check file name & extension in src/assets/projects/
        </div>
      )}

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevItem}
            aria-label="Previous item"
            style={{
              position: "absolute",
              top: "50%",
              left: "0.65rem",
              transform: "translateY(-50%)",
              background: "rgba(31, 44, 51, 0.88)",
              color: "#e6c994",
              border: "1px solid rgba(230, 201, 148, 0.35)",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontWeight: 700,
              zIndex: 2,
            }}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={nextItem}
            aria-label="Next item"
            style={{
              position: "absolute",
              top: "50%",
              right: "0.65rem",
              transform: "translateY(-50%)",
              background: "rgba(31, 44, 51, 0.88)",
              color: "#e6c994",
              border: "1px solid rgba(230, 201, 148, 0.35)",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontWeight: 700,
              zIndex: 2,
            }}
          >
            ›
          </button>

          <div
            style={{
              position: "absolute",
              top: "0.65rem",
              right: "0.65rem",
              background: "rgba(31, 44, 51, 0.88)",
              color: "#f6f1e9",
              fontSize: "0.74rem",
              padding: "0.2rem 0.55rem",
              borderRadius: "999px",
              zIndex: 2,
            }}
          >
            {current.type === "video" ? "Video • " : "Photo • "}
            {safeIndex + 1} / {items.length}
          </div>
        </>
      )}

      {(current.caption || items.length > 1) && (
        <div
          style={{
            padding: "0.55rem 0.9rem",
            background: "#fbf8f3",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
          }}
        >
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {current.caption}
          </span>
          {items.length > 1 && (
            <div style={{ display: "flex", gap: "0.35rem", flexShrink: 0 }}>
              {items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to item ${idx + 1}`}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    background: idx === safeIndex ? "var(--gold-accent)" : "#cfc4b2",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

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
            <ProjectMedia project={project} isFeatured={index === 0} />

            <div style={{ padding: "1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                  marginBottom: "0.3rem",
                }}
              >
                <h3 style={{ fontSize: index === 0 ? "1.4rem" : "1.18rem" }}>
                  {project.title}
                </h3>
                {project.status && (
                  <span style={{ fontSize: "0.8rem", color: "var(--gold-accent)", fontWeight: 600 }}>
                    {project.status}
                  </span>
                )}
              </div>

              {project.category && (
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.65rem" }}>
                  {project.category}
                </p>
              )}

              <p style={{ color: "var(--text-main)", fontSize: "0.93rem", marginBottom: "1rem", flex: 1 }}>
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

              {(project.repoUrl || project.liveUrl) && (
                <div
                  style={{
                    display: "flex",
                    gap: "1.25rem",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid var(--border-subtle)",
                  }}
                >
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
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}