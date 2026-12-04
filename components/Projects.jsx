import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "SpeakUp",
    tag: "UI/UX • Web Application",
    desc: "Anonymous Harassment Reporting System",
    verifiedTech: ["UI/UX", "Web Application"],
    github:
      "https://github.com/AgathiyaSenthil/Anonymous-Harassment-Reporting-System",
    tape: "blush",
    tone: "blush",
    preview: null,
  },
  {
    number: "02",
    title: "Alone Alert – Women's Safety & Auto Check-in System",
    tag: "Mobile Application",
    desc: "A safety application for elderly travellers featuring automated check-ins, trip monitoring and emergency alerts for safer independent travel.",
    verifiedTech: ["Mobile Application"],
    github: "https://github.com/AgathiyaSenthil/alone_alert",
    tape: "olive",
    tone: "olive",
    preview: null,
  },
  {
    number: "03",
    title: "Dhananjayan Fashions",
    tag: "E-Commerce",
    desc: "Fashion e-commerce website with responsive layouts, product catalog, shopping cart and intuitive user experience.",
    verifiedTech: ["E-Commerce", "Responsive Layouts"],
    github: "https://github.com/AgathiyaSenthil/dhananjayan-fashions",
    tape: "sunshine",
    tone: "sunshine",
    preview: null,
  },
  {
    number: "04",
    title: "AI Research Assistant",
    tag: "Artificial Intelligence",
    desc: "LLM-powered PDF chatbot with semantic search using vector embeddings.",
    verifiedTech: ["LLM", "Semantic Search", "Vector Embeddings"],
    github: "https://github.com/AgathiyaSenthil/AI-Research-Assistant",
    tape: "terracotta",
    tone: "terracotta",
    preview: null,
  },
];

function ProjectCoverPlate({ preview, number, tag, title }) {
  if (preview) {
    return (
      <div className="selected-cover-mat has-preview">
        <div className="selected-cover-media">
          <Image
            src={preview.src}
            alt={preview.alt || `${title} preview`}
            width={preview.width}
            height={preview.height}
            className="selected-preview-img"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="selected-cover-mat is-placeholder">
      <div className="selected-cover-top">
        <span className="selected-cover-num">{number}</span>
        <span className="selected-cover-tag">{tag}</span>
      </div>

      <div className="selected-coming-box">
        <span className="selected-coming-badge">Preview coming soon</span>
      </div>

      <span className="selected-repo-hint">GitHub Repository</span>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="selected-projects-wrap">
      {/* Section Header */}
      <div className="selected-header-row">
        <div className="selected-header-left">
          <span className="selected-sticker-badge">
            <span aria-hidden="true">★</span>
            <span>Portfolio Highlights</span>
          </span>

          <h2 className="selected-main-heading">
            Selected{" "}
            <span className="selected-heading-accent">
              Projects
              <svg
                className="selected-underline-svg"
                viewBox="0 0 220 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C52 3 142 3 217 11"
                  stroke="#F4C44E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.82"
                />
              </svg>
            </span>
          </h2>

          <p className="selected-intro-copy">
            A selection of projects that combine user-centered design, problem
            solving and modern development technologies.
          </p>
        </div>

        <div className="selected-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower1.png"
            alt=""
            width={52}
            height={52}
            className="selected-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star2.png"
            alt=""
            width={28}
            height={34}
            className="selected-doodle-star"
          />
        </div>
      </div>

      {/* Balanced 2-Column Grid */}
      <div className="selected-two-col-grid">
        {projects.map((project) => (
          <article key={project.title} className="selected-card">
            <span
              className={`selected-washi-tape tape-${project.tape}`}
              aria-hidden="true"
            />

            <ProjectCoverPlate
              preview={project.preview}
              number={project.number}
              tag={project.tag}
              title={project.title}
            />

            <div className="selected-card-body">
              <h3 className="selected-card-title">{project.title}</h3>

              <p className="selected-card-desc">{project.desc}</p>

              <div
                className="selected-tech-row"
                aria-label="Project focus and technologies"
              >
                {project.verifiedTech.map((item) => (
                  <span
                    key={item}
                    className={`selected-tech-pill tone-${project.tone}`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="selected-card-action">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="selected-view-btn"
                >
                  <span>View Project</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
