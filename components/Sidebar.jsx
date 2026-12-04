"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const NAV_ITEMS = [
  { id: "home", label: "Home", targetId: "home" },
  { id: "about", label: "About", targetId: "about" },
  { id: "ui-ux", label: "UI/UX", targetId: "ui-ux" },
  { id: "creative-works", label: "Creative Works", targetId: "creative-works" },
  { id: "product-cmf", label: "Product & CMF", targetId: "product-cmf" },
  { id: "3d-work", label: "3D Work", targetId: "3d-work" },
  { id: "projects", label: "Selected Projects", targetId: "projects" },
  { id: "skills", label: "Skills & Tools", targetId: "techstack" },
  { id: "contact", label: "Contact", targetId: "contact" },
];

const SECTION_TO_NAV = {
  home: "home",
  about: "about",
  "ui-ux": "ui-ux",
  "creative-works": "creative-works",
  "product-cmf": "product-cmf",
  "3d-work": "3d-work",
  projects: "projects",
  techstack: "skills",
  contact: "contact",
};

export default function Sidebar() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observedIds = [
      "home",
      "about",
      "ui-ux",
      "creative-works",
      "product-cmf",
      "3d-work",
      "projects",
      "techstack",
      "contact",
    ];
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const sectionId = visible[0].target.id;
          const mappedNav = SECTION_TO_NAV[sectionId];
          if (mappedNav) {
            setActiveId(mappedNav);
          }
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.1, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveId(item.id);
    setMobileOpen(false);

    const target = document.getElementById(item.targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="mobile-topbar">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="mobile-brand"
        >
          <span className="mobile-floral-badge" aria-hidden="true">
            <Image
              src="/doodles/cutouts/marigold.png"
              alt=""
              width={26}
              height={34}
              className="sidebar-floral-icon"
            />
          </span>
          <span className="mobile-brand-name">AGATHIYA SENTHIL</span>
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="studio-mobile-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className={`hamburger-line ${mobileOpen ? "open-top" : ""}`} />
          <span className={`hamburger-line ${mobileOpen ? "open-mid" : ""}`} />
          <span className={`hamburger-line ${mobileOpen ? "open-bot" : ""}`} />
        </button>
      </header>

      {/* Mobile Collapsible Drawer */}
      <div
        id="studio-mobile-menu"
        className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation" className="mobile-nav-list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.targetId}`}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActive ? "location" : undefined}
                className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                tabIndex={mobileOpen ? 0 : -1}
              >
                <span className="nav-dot" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-resume-link"
            tabIndex={mobileOpen ? 0 : -1}
          >
            View Resume ↗
          </a>
        </div>
      </div>

      {/* Playful & Elegant Desktop Vertical Sidebar */}
      <aside className="studio-sidebar" aria-label="Primary portfolio navigation">
        <div className="sidebar-top">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="sidebar-brand"
          >
            <div className="sidebar-sticker-head" aria-hidden="true">
              <span className="sidebar-tape" />
              <div className="sidebar-floral-wrap">
                <Image
                  src="/illustrations/botanical-bouquet.png"
                  alt=""
                  width={68}
                  height={62}
                  className="sidebar-floral-img"
                />
              </div>
              <svg
                className="sidebar-mini-star"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z"
                  fill="#F4C44E"
                  stroke="#493329"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="sidebar-identity">
              <span className="sidebar-name">AGATHIYA SENTHIL</span>
              <span className="sidebar-role">Visual Storyteller &amp; Designer</span>
            </div>
          </a>

          {/* Hand-drawn squiggle divider */}
          <svg
            className="sidebar-squiggle"
            viewBox="0 0 180 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 6C14 1 24 11 36 6C48 1 58 11 70 6C82 1 92 11 104 6C116 1 126 11 138 6C150 1 160 11 178 6"
              stroke="#B96849"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeOpacity="0.45"
            />
          </svg>
        </div>

        <nav className="sidebar-nav" aria-label="Section navigation">
          <ul className="sidebar-nav-list">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={isActive ? "location" : undefined}
                    className={`sidebar-nav-link ${isActive ? "is-active" : ""}`}
                  >
                    <span className="sidebar-nav-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="sidebar-nav-label">{item.label}</span>
                    <span className="sidebar-active-star" aria-hidden="true">
                      ✦
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note-card">
            <span className="sidebar-status">
              <span className="sidebar-status-dot" aria-hidden="true" />
              <span>Open to Creative Roles</span>
            </span>
          </div>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-resume-link"
          >
            <span>Resume</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </aside>
    </>
  );
}
