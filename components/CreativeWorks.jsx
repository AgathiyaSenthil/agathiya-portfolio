"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const illustratorWorks = [
  {
    id: "ill-floral-bursts",
    tool: "Adobe Illustrator",
    tag: "Abstract Artwork",
    title: "Abstract Floral Bursts",
    desc: "Vibrant layered radial petal bursts exploring colour gradients and organic textures.",
    image: "/tool-work/illustrator/Screenshot 2024-11-17 220254.png",
    width: 737,
    height: 385,
    tape: "blush",
    tone: "blush",
    mat: "light",
  },
  {
    id: "ill-kongu-seal",
    tool: "Adobe Illustrator",
    tag: "Brand Logo",
    title: "Kongu Engineering Seal",
    desc: "Circular institutional crest combining curved typography, star motifs, and a central emblem.",
    image: "/tool-work/illustrator/Screenshot 2024-11-17 213621.png",
    width: 404,
    height: 375,
    tape: "olive",
    tone: "olive",
    mat: "light",
  },
  {
    id: "ill-glow-script",
    tool: "Adobe Illustrator",
    tag: "Typography Design",
    title: "Agathiya Senthil Glow Script",
    desc: "Expressive handwritten-style lettering paired with soft glow highlights and a star accent.",
    image: "/tool-work/illustrator/Screenshot 2024-11-17 213827.png",
    width: 467,
    height: 413,
    tape: "sunshine",
    tone: "sunshine",
    mat: "dark",
  },
  {
    id: "ill-shield-monogram",
    tool: "Adobe Illustrator",
    tag: "Typography & Logo",
    title: "Shield Monogram Grid",
    desc: "Bold custom monogram constructed inside a structured shield envelope mesh.",
    image: "/tool-work/illustrator/Screenshot 2024-11-17 220416.png",
    width: 403,
    height: 405,
    tape: "blush",
    tone: "terracotta",
    mat: "light",
  },
  {
    id: "ill-vector-studies",
    tool: "Adobe Illustrator",
    tag: "Illustrations & Vector Designs",
    title: "Vector Emblem & Pattern Mug",
    desc: "Flat vector studies featuring a bold emblem, organic patterned mug wrap, and droplet shape.",
    image: "/tool-work/illustrator/Screenshot 2024-11-17 212700.png",
    width: 1069,
    height: 474,
    tape: "olive",
    tone: "olive",
    mat: "light",
  },
];

const framerWorks = [
  {
    id: "fr-blossom-time",
    tool: "Framer",
    tag: "Blossom Time",
    title: "Blossom Time — Floral Navigation",
    desc: "Playful botanical landing header with hanging potted plants and floral wreath navigation.",
    image: "/tool-work/framer/Screenshot 2024-11-17 215825.png",
    width: 976,
    height: 583,
    tape: "sunshine",
    tone: "sunshine",
    mat: "light",
  },
  {
    id: "fr-flower-company",
    tool: "Framer",
    tag: "Flower-Themed Design",
    title: "The Flower Company — Editorial Story",
    desc: "Soft pastel editorial layout celebrating floral arrangements with typography and illustration.",
    image: "/tool-work/framer/Screenshot 2024-11-17 215944.png",
    width: 974,
    height: 591,
    tape: "blush",
    tone: "blush",
    mat: "light",
  },
  {
    id: "fr-storefront",
    tool: "Framer",
    tag: "Website & Visual Experiment",
    title: "Floral Storefront Experience",
    desc: "Inviting flower shop showcase pairing botanical corner art with an interactive media preview.",
    image: "/tool-work/framer/Screenshot 2024-11-17 220105.png",
    width: 981,
    height: 592,
    tape: "olive",
    tone: "olive",
    mat: "light",
  },
];

const allCreativeWorks = [...illustratorWorks, ...framerWorks];

export default function CreativeWorks() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const activeWork =
    selectedIndex !== null ? allCreativeWorks[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % allCreativeWorks.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + allCreativeWorks.length) % allCreativeWorks.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="creative-playground-wrap">
      {/* Main Section Header */}
      <div className="creative-header-row">
        <div className="creative-header-left">
          <span className="creative-sticker-badge">
            <span aria-hidden="true">✿</span>
            <span>Creative Works</span>
          </span>

          <h2 className="creative-main-heading">
            My Creative{" "}
            <span className="creative-heading-accent">
              Playground
              <svg
                className="creative-underline-svg"
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C58 4 152 4 237 11"
                  stroke="#D26944"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  strokeOpacity="0.65"
                />
              </svg>
            </span>
          </h2>

          <p className="creative-intro-copy">
            A collection of visual experiments, illustrations, branding
            explorations and creative digital experiences.
          </p>
        </div>

        <div className="creative-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/marigold.png"
            alt=""
            width={62}
            height={84}
            className="creative-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star2.png"
            alt=""
            width={28}
            height={34}
            className="creative-doodle-star"
          />
        </div>
      </div>

      {/* CATEGORY 1 — Adobe Illustrator */}
      <div className="creative-category-block">
        <div className="category-banner">
          <div className="category-banner-text">
            <span className="category-pill pill-terracotta">
              Category 01 • Adobe Illustrator
            </span>
            <h3 className="category-heading">
              Illustrations, Brand Logos &amp; Vector Craft
            </h3>
          </div>
          <p className="category-subnote">
            Logo studies, expressive lettering, abstract floral bursts, and
            vector explorations.
          </p>
        </div>

        <div className="creative-two-col-grid">
          {illustratorWorks.map((item, idx) => (
            <article key={item.id} className="creative-card">
              <span
                className={`creative-tape tape-${item.tape}`}
                aria-hidden="true"
              />

              <div
                className="creative-media-wrap"
                onClick={() => setSelectedIndex(idx)}
              >
                <div className={`creative-mat mat-${item.mat}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="creative-art-img"
                  />
                </div>
              </div>

              <div className="creative-card-body">
                <div className="creative-card-meta">
                  <span className={`creative-tag tone-${item.tone}`}>
                    {item.tag}
                  </span>
                </div>

                <h4 className="creative-card-title">{item.title}</h4>
                <p className="creative-card-desc">{item.desc}</p>

                <div className="creative-card-action">
                  <button
                    type="button"
                    className="creative-view-btn"
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <span>View Project</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Balanced floral doodle companion in the 6th grid slot */}
          <div className="creative-grid-companion" aria-hidden="true">
            <Image
              src="/doodles/cutouts/lily.png"
              alt=""
              width={74}
              height={100}
              className="companion-doodle-img"
            />
            <span className="companion-note-label">Hand-crafted vector play</span>
            <svg
              className="companion-squiggle"
              viewBox="0 0 100 20"
              fill="none"
            >
              <path
                d="M4 10C18 3 32 17 48 10C64 3 78 17 96 10"
                stroke="#657653"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* CATEGORY 2 — Framer */}
      <div className="creative-category-block">
        <div className="category-banner">
          <div className="category-banner-text">
            <span className="category-pill pill-olive">
              Category 02 • Framer
            </span>
            <h3 className="category-heading">
              Blossom Time &amp; Floral Web Experiments
            </h3>
          </div>
          <p className="category-subnote">
            Botanical layouts, interactive storytelling, and flower-themed web
            concepts.
          </p>
        </div>

        <div className="creative-two-col-grid">
          {framerWorks.map((item, idx) => {
            const globalIndex = illustratorWorks.length + idx;
            return (
              <article key={item.id} className="creative-card">
                <span
                  className={`creative-tape tape-${item.tape}`}
                  aria-hidden="true"
                />

                <div
                  className="creative-media-wrap"
                  onClick={() => setSelectedIndex(globalIndex)}
                >
                  <div className={`creative-mat mat-${item.mat}`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      className="creative-art-img"
                    />
                  </div>
                </div>

                <div className="creative-card-body">
                  <div className="creative-card-meta">
                    <span className={`creative-tag tone-${item.tone}`}>
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="creative-card-title">{item.title}</h4>
                  <p className="creative-card-desc">{item.desc}</p>

                  <div className="creative-card-action">
                    <button
                      type="button"
                      className="creative-view-btn"
                      onClick={() => setSelectedIndex(globalIndex)}
                    >
                      <span>View Project</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Balanced floral doodle companion in the 4th grid slot */}
          <div className="creative-grid-companion" aria-hidden="true">
            <Image
              src="/doodles/cutouts/flower2.png"
              alt=""
              width={62}
              height={64}
              className="companion-doodle-img"
            />
            <span className="companion-note-label">Botanical web play</span>
            <svg
              className="companion-squiggle"
              viewBox="0 0 100 20"
              fill="none"
            >
              <path
                d="M4 10C18 3 32 17 48 10C64 3 78 17 96 10"
                stroke="#B96849"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeWork && (
        <div
          className="uiux-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="creative-modal-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="uiux-modal-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="uiux-modal-topbar">
              <div className="uiux-modal-meta">
                <span className="uiux-index-num">{activeWork.tool}</span>
                <span className={`creative-tag tone-${activeWork.tone}`}>
                  {activeWork.tag}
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
              <div
                className={`uiux-modal-image-wrap ${
                  activeWork.mat === "light" ? "light-modal-mat" : ""
                }`}
              >
                <Image
                  src={activeWork.image}
                  alt={activeWork.title}
                  width={activeWork.width}
                  height={activeWork.height}
                  className="uiux-modal-img"
                />
              </div>

              <div className="uiux-modal-info">
                <h3 id="creative-modal-title" className="uiux-modal-title">
                  {activeWork.title}
                </h3>

                <p className="uiux-modal-desc">{activeWork.desc}</p>

                <div className="uiux-modal-notes-box">
                  <span className="notes-box-label">Medium</span>
                  <p className="notes-box-text">{activeWork.tool}</p>
                </div>

                <div className="uiux-modal-nav">
                  <button
                    type="button"
                    className="uiux-modal-step-btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + allCreativeWorks.length) %
                          allCreativeWorks.length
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
                        (selectedIndex + 1) % allCreativeWorks.length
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
