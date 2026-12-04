import "./globals.css";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import About from "../components/About";
import UiUxGallery from "../components/UiUxGallery";
import CreativeWorks from "../components/CreativeWorks";
import ProductCmf from "../components/ProductCmf";
import Work3D from "../components/Work3D";
import Projects from "../components/Projects";
import TechStack from "../components/TechStack";
import Contact from "../components/Contact";
import DoodleBackground from "../components/DoodleBackground";

export default function Home() {
  return (
    <div className="studio-shell">
      <Sidebar />

      <main className="studio-main">
        <div className="bg-layer">
          {/* Hand-drawn floral & doodle background */}
          <DoodleBackground />

          {/* Subtle warm organic ambient shapes */}
          <span className="blob blob-1" aria-hidden="true" />
          <span className="blob blob-2" aria-hidden="true" />
          <span className="blob blob-3" aria-hidden="true" />

          <section id="home" className="section hero-section">
            <Hero />
          </section>

          <section id="about" className="section about-section">
            <About />
          </section>

          <section id="ui-ux" className="section uiux-section">
            <UiUxGallery />
          </section>

          <section id="creative-works" className="section creative-section">
            <CreativeWorks />
          </section>

          <section id="product-cmf" className="section cmf-section">
            <ProductCmf />
          </section>

          <section id="3d-work" className="section dim3d-section">
            <Work3D />
          </section>

          <section id="projects" className="section">
            <Projects />
          </section>

          <section id="techstack" className="section">
            <TechStack />
          </section>

          <section id="contact" className="section">
            <Contact />
          </section>

          <footer className="footer">
            <div className="footer-inner">
              <p className="footer-text">
                Designed &amp; Created with{" "}
                <span className="footer-heart" aria-hidden="true">
                  ♡
                </span>{" "}
                by Agathiya Senthil &bull; {new Date().getFullYear()}
              </p>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="resume-btn"
              >
                Resume ↗
              </a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
