"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";

const blenderProjects = [
  {
    id: "blender-3d-animation",
    tool: "Blender",
    tag: "3D Modelling & Animation",
    title: "3D Animation",
    desc: "Created using Blender showcasing modeling and animation skills.",
    video: "/tool-work/blender/blender-demo.mp4",
    route: "/tools/blender",
    tape: "sunshine",
    tone: "sunshine",
  },
];

const unityProjects = [
  {
    id: "unity-app-demo",
    tool: "Unity",
    tag: "Interactive Demo",
    title: "Unity Application Demo",
    desc: "Interactive application developed using Unity.",
    video: "/tool-work/unity/unity-demo.mp4",
    route: "/tools/unity",
    tape: "olive",
    tone: "olive",
  },
];

const all3DProjects = [...blenderProjects, ...unityProjects];

export default function Work3D() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const activeProject =
    selectedIndex !== null ? all3DProjects[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % all3DProjects.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + all3DProjects.length) % all3DProjects.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="dim3d-wrap">
      {/* Section Header */}
      <div className="dim3d-header-row">
        <div className="dim3d-header-left">
          <span className="dim3d-sticker-badge">
            <span aria-hidden="true">◈</span>
            <span>3D &amp; Interactive</span>
          </span>

          <h2 className="dim3d-main-heading">
            A Little Dimension —{" "}
            <span className="dim3d-heading-accent">
              3D Work
              <svg
                className="dim3d-underline-svg"
                viewBox="0 0 220 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C52 3 142 3 217 11"
                  stroke="#E4A2A4"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.88"
                />
              </svg>
            </span>
          </h2>

          <p className="dim3d-intro-copy">
            Exploring ideas beyond the canvas through 3D modelling, animation
            and interactive experiences.
          </p>
        </div>

        <div className="dim3d-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/marigold.png"
            alt=""
            width={58}
            height={78}
            className="dim3d-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star1.png"
            alt=""
            width={30}
            height={36}
            className="dim3d-doodle-star"
          />
        </div>
      </div>

      {/* Category 1: Blender – 3D Modelling & Animation */}
      <div className="dim3d-category-block">
        <div className="category-banner">
          <div className="category-banner-text">
            <span className="category-pill pill-terracotta">
              Category 01 • Blender
            </span>
            <h3 className="category-heading">
              Blender – 3D Modelling &amp; Animation
            </h3>
          </div>
          <p className="category-subnote">
            Spatial form studies, surface shading, and keyframe motion demos.
          </p>
        </div>

        <div className="dim3d-two-col-grid">
          {blenderProjects.map((project) => (
            <article key={project.id} className="dim3d-card">
              <span
                className={`dim3d-washi-tape tape-${project.tape}`}
                aria-hidden="true"
              />

              <div className="dim3d-media-mat">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="dim3d-video-preview"
                >
                  <source src={`${project.video}#t=0.5`} type="video/mp4" />
                </video>
              </div>

              <div className="dim3d-card-body">
                <div className="dim3d-card-meta">
                  <span className={`dim3d-tag tone-${project.tone}`}>
                    {project.tag}
                  </span>
                </div>

                <h4 className="dim3d-card-title">{project.title}</h4>
                <p className="dim3d-card-desc">{project.desc}</p>

                <div className="dim3d-card-action">
                  <button
                    type="button"
                    className="dim3d-view-btn"
                    onClick={() => setSelectedIndex(0)}
                  >
                    <span>View Project</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Balanced 2nd Column Studio Placeholder */}
          <div className="dim3d-coming-slot">
            <div className="dim3d-coming-mat">
              <Image
                src="/doodles/cutouts/flower2.png"
                alt=""
                width={52}
                height={54}
                aria-hidden="true"
                className="dim3d-coming-doodle"
              />
              <span className="dim3d-coming-badge">Preview coming soon</span>
              <p className="dim3d-coming-text">
                Additional Blender modelling &amp; animation studies in
                progress.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category 2: Unity – Interactive Experiences */}
      <div className="dim3d-category-block">
        <div className="category-banner">
          <div className="category-banner-text">
            <span className="category-pill pill-olive">
              Category 02 • Unity
            </span>
            <h3 className="category-heading">
              Unity – Interactive Experiences
            </h3>
          </div>
          <p className="category-subnote">
            Real-time interactive environments and prototype walkthroughs.
          </p>
        </div>

        <div className="dim3d-two-col-grid">
          {unityProjects.map((project) => (
            <article key={project.id} className="dim3d-card">
              <span
                className={`dim3d-washi-tape tape-${project.tape}`}
                aria-hidden="true"
              />

              <div className="dim3d-media-mat">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="dim3d-video-preview"
                >
                  <source src={`${project.video}#t=0.5`} type="video/mp4" />
                </video>
              </div>

              <div className="dim3d-card-body">
                <div className="dim3d-card-meta">
                  <span className={`dim3d-tag tone-${project.tone}`}>
                    {project.tag}
                  </span>
                </div>

                <h4 className="dim3d-card-title">{project.title}</h4>
                <p className="dim3d-card-desc">{project.desc}</p>

                <div className="dim3d-card-action">
                  <button
                    type="button"
                    className="dim3d-view-btn"
                    onClick={() => setSelectedIndex(1)}
                  >
                    <span>View Project</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Balanced 2nd Column Studio Placeholder */}
          <div className="dim3d-coming-slot">
            <div className="dim3d-coming-mat">
              <Image
                src="/doodles/cutouts/lily.png"
                alt=""
                width={56}
                height={76}
                aria-hidden="true"
                className="dim3d-coming-doodle"
              />
              <span className="dim3d-coming-badge">Preview coming soon</span>
              <p className="dim3d-coming-text">
                Upcoming Unity interactive scenes and prototypes in progress.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Video Modal */}
      {activeProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="uiux-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dim3d-modal-title"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="uiux-modal-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="uiux-modal-topbar">
                <div className="uiux-modal-meta">
                  <span className="uiux-index-num">{activeProject.tool}</span>
                  <span className={`dim3d-tag tone-${activeProject.tone}`}>
                    {activeProject.tag}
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
                  <video
                    key={activeProject.id}
                    controls
                    autoPlay
                    playsInline
                    className="dim3d-modal-video"
                  >
                    <source src={activeProject.video} type="video/mp4" />
                  </video>
                </div>

                <div className="uiux-modal-info">
                  <h3 id="dim3d-modal-title" className="uiux-modal-title">
                    {activeProject.title}
                  </h3>

                  <p className="uiux-modal-desc">{activeProject.desc}</p>

                  <div className="uiux-modal-notes-box">
                    <span className="notes-box-label">Tool Page</span>
                    <Link
                      href={activeProject.route}
                      className="dim3d-route-link"
                    >
                      Open {activeProject.tool} Project Page ↗
                    </Link>
                  </div>

                  <div className="uiux-modal-nav">
                    <button
                      type="button"
                      className="uiux-modal-step-btn"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + all3DProjects.length) %
                            all3DProjects.length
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
                          (selectedIndex + 1) % all3DProjects.length
                        )
                      }
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
