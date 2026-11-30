import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Hero />
      <Navbar />
      <main className="container">
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Certificates />
      </main>
      <Contact />
      <footer
        style={{
          background: "var(--slate-dark)",
          color: "#cbd5e1",
          textAlign: "center",
          padding: "1.25rem",
          fontSize: "0.82rem",
        }}
      >
        © {new Date().getFullYear()} All Rights Reserved.
      </footer>
    </>
  );
}