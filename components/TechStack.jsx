import Image from "next/image";
import Link from "next/link";

const designCreativeSkills = [
  "UI/UX Design",
  "Wireframing",
  "Prototyping",
  "Visual Design",
  "Illustration",
  "Product Design Exploration",
  "CMF Exploration",
];

const designTools = [
  {
    name: "Figma",
    logo: "/design-tools/figma-icon.svg",
    link: "/tools/figma",
  },
  {
    name: "Adobe Illustrator",
    logo: "/design-tools/adobe_illustrator-icon.svg",
    link: "/tools/illustrator",
  },
  {
    name: "Framer",
    logo: "/design-tools/framer-icon.svg",
    link: "/tools/framer",
  },
  {
    name: "Blender",
    logo: "/design-tools/blender-icon.svg",
    link: "/tools/blender",
  },
  {
    name: "Unity",
    logo: "/design-tools/unity3d-icon.svg",
    link: "/tools/unity",
  },
];

const programmingTechSkills = [
  "C",
  "Java",
  "Python",
  "HTML & CSS",
  "React",
  "Next.js",
  "MySQL",
];

export default function TechStack() {
  return (
    <div className="skills-section-wrap">
      {/* Section Header */}
      <div className="skills-header-row">
        <div className="skills-header-left">
          <span className="skills-sticker-badge">
            <span aria-hidden="true">✿</span>
            <span>Toolkit &amp; Craft</span>
          </span>

          <h2 className="skills-main-heading">
            Things I Work With —{" "}
            <span className="skills-heading-accent">
              Skills &amp; Tools
              <svg
                className="skills-underline-svg"
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C58 4 152 4 237 11"
                  stroke="#E4A2A4"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.88"
                />
              </svg>
            </span>
          </h2>

          <p className="skills-intro-copy">
            A mix of creative thinking, visual exploration and technology that
            helps me bring ideas to life.
          </p>
        </div>

        <div className="skills-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower2.png"
            alt=""
            width={52}
            height={54}
            className="skills-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star1.png"
            alt=""
            width={28}
            height={34}
            className="skills-doodle-star"
          />
        </div>
      </div>

      {/* Three Balanced Category Cards */}
      <div className="skills-three-col-grid">
        {/* Card 1: Design & Creative */}
        <article className="skills-cat-card">
          <span className="skills-washi-tape tape-blush" aria-hidden="true" />

          <div className="skills-cat-top">
            <span className="skills-cat-num">01</span>
            <span className="skills-cat-pill pill-blush">Craft</span>
          </div>

          <h3 className="skills-cat-title">Design &amp; Creative</h3>

          <ul className="skills-pill-list">
            {designCreativeSkills.map((skill) => (
              <li key={skill} className="skills-item-pill tone-blush">
                <span className="skills-dot" aria-hidden="true" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>

          <div className="skills-card-doodle" aria-hidden="true">
            <Image
              src="/doodles/cutouts/flower1.png"
              alt=""
              width={36}
              height={36}
              className="skills-doodle-img"
            />
          </div>
        </article>

        {/* Card 2: Design Tools */}
        <article className="skills-cat-card">
          <span className="skills-washi-tape tape-sunshine" aria-hidden="true" />

          <div className="skills-cat-top">
            <span className="skills-cat-num">02</span>
            <span className="skills-cat-pill pill-sunshine">Software</span>
          </div>

          <h3 className="skills-cat-title">Design Tools</h3>

          <ul className="skills-tools-list">
            {designTools.map((tool) => (
              <li key={tool.name}>
                <Link href={tool.link} className="skills-tool-row">
                  <span className="skills-tool-icon-box">
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={24}
                      height={24}
                      className="skills-tool-svg"
                    />
                  </span>
                  <span className="skills-tool-label">{tool.name}</span>
                  <span className="skills-tool-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="skills-card-doodle" aria-hidden="true">
            <Image
              src="/doodles/cutouts/star2.png"
              alt=""
              width={26}
              height={32}
              className="skills-doodle-img"
            />
          </div>
        </article>

        {/* Card 3: Programming & Technology */}
        <article className="skills-cat-card">
          <span className="skills-washi-tape tape-olive" aria-hidden="true" />

          <div className="skills-cat-top">
            <span className="skills-cat-num">03</span>
            <span className="skills-cat-pill pill-olive">Engineering</span>
          </div>

          <h3 className="skills-cat-title">Programming &amp; Technology</h3>

          <ul className="skills-pill-list">
            {programmingTechSkills.map((tech) => (
              <li key={tech} className="skills-item-pill tone-olive">
                <span className="skills-dot" aria-hidden="true" />
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          <div className="skills-card-doodle" aria-hidden="true">
            <Image
              src="/doodles/cutouts/lily.png"
              alt=""
              width={36}
              height={48}
              className="skills-doodle-img"
            />
          </div>
        </article>
      </div>
    </div>
  );
}
