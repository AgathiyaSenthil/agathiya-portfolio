"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const uiuxProjects = [
  {
    id: "fashion-app",
    number: "01",
    title: "Fashion Shopping App UI",
    category: "Mobile App UI • Figma",
    shortDesc:
      "A multi-screen fashion shopping experience featuring onboarding, curated daily deals, product detail views, size selection, and account screens.",
    detailNotes:
      "Designed across 15 iPhone screens including Sign In / Sign Up, category filters (Women, Men, Kids), Daily Deals, detailed garment galleries with add-to-cart actions, and Account & Help Centre screens.",
    image: "/tool-work/figma/image.png",
    imageWidth: 642,
    imageHeight: 774,
    tapeColor: "blush",
    accentTone: "terracotta",
    featured: true,
  },
  {
    id: "brand-logos",
    number: "02",
    title: "Brand Logo Collection",
    category: "Vector & Identity • Figma",
    shortDesc:
      "A focused study of iconic brand marks, vector curves, colour gradients, and structured identity card layouts recreated in Figma.",
    detailNotes:
      "Explores geometric vector precision, clean proportions, and gradient craft across Apple, HP, BMW, Adidas, Pepsi, Google, and Instagram marks alongside a structured ID card layout.",
    image: "/tool-work/figma/Screenshot 2026-07-17 091640.png",
    imageWidth: 1091,
    imageHeight: 747,
    tapeColor: "olive",
    accentTone: "olive",
    featured: false,
  },
  {
    id: "appointment-wireframes",
    number: "03",
    title: "Appointment Scheduling System Wireframes",
    category: "Low-Fidelity Wireframes • Figma",
    shortDesc:
      "Structured low-fidelity mobile wireframes mapping out intuitive user flows for booking, confirming, and managing appointments.",
    detailNotes:
      "Covers 15 end-to-end wireframe screens including appointment booking, confirmation dialogs, notifications, tabular overview, help & support, and settings navigation.",
    image: "/tool-work/figma/Screenshot 2026-07-17 091826.png",
    imageWidth: 626,
    imageHeight: 653,
    tapeColor: "sunshine",
    accentTone: "sunshine",
    featured: false,
  },
];

export default function UiUxGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const activeProject =
    selectedIndex !== null ? uiuxProjects[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % uiuxProjects.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + uiuxProjects.length) % uiuxProjects.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const featuredProject = uiuxProjects[0];
  const secondaryProjects = uiuxProjects.slice(1);

  return (
    <div className="uiux-gallery-wrap">
      {/* Section Heading */}
      <div className="uiux-header-row">
        <div className="uiux-header-left">
          <span className="uiux-sticker-badge">
            <span aria-hidden="true">✎</span>
            <span>UI/UX Design</span>
          </span>

          <h2 className="uiux-main-heading">
            Visual Systems &amp;{" "}
            <span className="uiux-heading-accent">
              Interface Craft
              <svg
                className="uiux-underline-svg"
                viewBox="0 0 260 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C62 3 158 3 257 11"
                  stroke="#F4C44E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <p className="uiux-intro-copy">
            A curated look into my Figma explorations—from multi-screen mobile
            shopping experiences and vector brand marks to early-stage wireframe
            flows.
          </p>
        </div>

        {/* Subtle hand-drawn floral & star sketch accent in header whitespace */}
        <div className="uiux-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower2.png"
            alt=""
            width={58}
            height={60}
            className="uiux-doodle-img"
          />
          <svg
            className="uiux-header-squiggle"
            viewBox="0 0 90 28"
            fill="none"
          >
            <path
              d="M4 18C18 4 36 24 50 10C64 -2 78 18 86 10"
              stroke="#B96849"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />
          </svg>
        </div>
      </div>

      {/* Featured Asymmetrical Wide Showcase (01) */}
      <article className="uiux-featured-spread">
        <span
          className={`uiux-washi-tape tape-${featuredProject.tapeColor}`}
          aria-hidden="true"
        />

        <div className="uiux-featured-media">
          <div
            className="uiux-image-trigger"
            onClick={() => setSelectedIndex(0)}
          >
            <div className="uiux-frame-mat dark-mat">
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                width={featuredProject.imageWidth}
                height={featuredProject.imageHeight}
                className="uiux-preview-img"
              />
            </div>
          </div>
        </div>

        <div className="uiux-featured-body">
          <div className="uiux-meta-line">
            <span className="uiux-index-num">{featuredProject.number}</span>
            <span className={`uiux-cat-pill tone-${featuredProject.accentTone}`}>
              {featuredProject.category}
            </span>
          </div>

          <h3 className="uiux-card-title">{featuredProject.title}</h3>

          <p className="uiux-card-desc">{featuredProject.shortDesc}</p>

          <p className="uiux-card-notes">{featuredProject.detailNotes}</p>

          <div className="uiux-card-actions">
            <button
              type="button"
              className="uiux-detail-btn"
              onClick={() => setSelectedIndex(0)}
            >
              <span>View Project</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="uiux-featured-flower" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower1.png"
            alt=""
            width={44}
            height={44}
            className="uiux-doodle-img"
          />
        </div>
      </article>

      {/* Staggered Asymmetrical Pair (02 & 03) */}
      <div className="uiux-staggered-grid">
        {secondaryProjects.map((project, idx) => {
          const projectIndex = idx + 1;
          return (
            <article
              key={project.id}
              className={`uiux-scrap-card ${idx === 1 ? "is-offset" : ""}`}
            >
              <span
                className={`uiux-washi-tape tape-${project.tapeColor}`}
                aria-hidden="true"
              />

              <div
                className="uiux-image-trigger"
                onClick={() => setSelectedIndex(projectIndex)}
              >
                <div
                  className={`uiux-frame-mat ${
                    project.id === "brand-logos" ? "dark-mat" : "light-mat"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="uiux-preview-img"
                  />
                </div>
              </div>

              <div className="uiux-scrap-content">
                <div className="uiux-meta-line">
                  <span className="uiux-index-num">{project.number}</span>
                  <span className={`uiux-cat-pill tone-${project.accentTone}`}>
                    {project.category}
                  </span>
                </div>

                <h3 className="uiux-card-title">{project.title}</h3>
                <p className="uiux-card-desc">{project.shortDesc}</p>

                <div className="uiux-card-actions">
                  <button
                    type="button"
                    className="uiux-detail-btn"
                    onClick={() => setSelectedIndex(projectIndex)}
                  >
                    <span>View Project</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              {idx === 1 && (
                <div className="uiux-corner-star" aria-hidden="true">
                  <Image
                    src="/doodles/cutouts/star1.png"
                    alt=""
                    width={30}
                    height={36}
                    className="uiux-doodle-img"
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Interactive Lightbox / Project Details Modal */}
      {activeProject && (
        <div
          className="uiux-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="uiux-modal-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="uiux-modal-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="uiux-modal-topbar">
              <div className="uiux-modal-meta">
                <span className="uiux-index-num">{activeProject.number}</span>
                <span
                  className={`uiux-cat-pill tone-${activeProject.accentTone}`}
                >
                  {activeProject.category}
                </span>
              </div>

              <button
                type="button"
                className="uiux-modal-close"
                aria-label="Close project preview"
                onClick={() => setSelectedIndex(null)}
              >
                ✕
              </button>
            </div>

            <div className="uiux-modal-grid">
              <div className="uiux-modal-image-wrap">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  width={activeProject.imageWidth}
                  height={activeProject.imageHeight}
                  className="uiux-modal-img"
                />
              </div>

              <div className="uiux-modal-info">
                <h3 id="uiux-modal-title" className="uiux-modal-title">
                  {activeProject.title}
                </h3>

                <p className="uiux-modal-desc">{activeProject.shortDesc}</p>

                <div className="uiux-modal-notes-box">
                  <span className="notes-box-label">Design Breakdown</span>
                  <p className="notes-box-text">{activeProject.detailNotes}</p>
                </div>

                <div className="uiux-modal-nav">
                  <button
                    type="button"
                    className="uiux-modal-step-btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + uiuxProjects.length) %
                          uiuxProjects.length
                      )
                    }
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className="uiux-modal-step-btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % uiuxProjects.length
                      )
                    }
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
