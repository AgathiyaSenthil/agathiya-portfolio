import Image from "next/image";

const cmfCategories = [
  {
    id: "colour-stories",
    number: "01",
    title: "Colour Stories",
    status: "Exploration in Progress",
    desc: "Colour palettes and colour combinations for everyday products.",
    tape: "sunshine",
    tone: "sunshine",
    visualType: "colour",
  },
  {
    id: "material-studies",
    number: "02",
    title: "Material Studies",
    status: "Exploration in Progress",
    desc: "Exploring materials such as wood, metal, plastic, fabric and glass.",
    tape: "olive",
    tone: "olive",
    visualType: "material",
  },
  {
    id: "surface-finish",
    number: "03",
    title: "Surface & Finish",
    status: "Exploration in Progress",
    desc: "Matte, glossy, metallic, textured and other surface finishes.",
    tape: "blush",
    tone: "blush",
    visualType: "finish",
  },
  {
    id: "product-sketchbook",
    number: "04",
    title: "Product Sketchbook",
    status: "Exploration in Progress",
    desc: "Space to showcase my original product sketches and form explorations.",
    tape: "terracotta",
    tone: "terracotta",
    visualType: "sketchbook",
  },
];

const colourChips = [
  { name: "Terracotta", hex: "#D26944" },
  { name: "Sunflower", hex: "#F4C44E" },
  { name: "Blush", hex: "#E4A2A4" },
  { name: "Olive", hex: "#657653" },
  { name: "Coffee", hex: "#493329" },
];

const materialChips = [
  { label: "Wood", kind: "wood" },
  { label: "Metal", kind: "metal" },
  { label: "Plastic", kind: "plastic" },
  { label: "Fabric", kind: "fabric" },
  { label: "Glass", kind: "glass" },
];

const finishChips = [
  { label: "Matte", kind: "matte" },
  { label: "Glossy", kind: "glossy" },
  { label: "Metallic", kind: "metallic" },
  { label: "Textured", kind: "textured" },
];

function CmfVisualBoard({ type }) {
  if (type === "colour") {
    return (
      <div className="cmf-sample-board board-colour" aria-hidden="true">
        <div className="cmf-chips-row">
          {colourChips.map((chip) => (
            <div key={chip.name} className="cmf-pigment-card">
              <span
                className="cmf-pigment-fill"
                style={{ backgroundColor: chip.hex }}
              />
              <span className="cmf-pigment-label">{chip.name}</span>
            </div>
          ))}
        </div>
        <span className="cmf-progress-stamp">Exploration in Progress</span>
      </div>
    );
  }

  if (type === "material") {
    return (
      <div className="cmf-sample-board board-material" aria-hidden="true">
        <div className="cmf-material-grid">
          {materialChips.map((mat) => (
            <div key={mat.label} className="cmf-material-chip">
              <span className={`cmf-material-swatch swatch-${mat.kind}`} />
              <span className="cmf-chip-name">{mat.label}</span>
            </div>
          ))}
        </div>
        <span className="cmf-progress-stamp">Exploration in Progress</span>
      </div>
    );
  }

  if (type === "finish") {
    return (
      <div className="cmf-sample-board board-finish" aria-hidden="true">
        <div className="cmf-finish-grid">
          {finishChips.map((fin) => (
            <div key={fin.label} className="cmf-finish-item">
              <span className={`cmf-finish-disc finish-${fin.kind}`} />
              <span className="cmf-chip-name">{fin.label}</span>
            </div>
          ))}
        </div>
        <span className="cmf-progress-stamp">Exploration in Progress</span>
      </div>
    );
  }

  return (
    <div className="cmf-sample-board board-sketchbook" aria-hidden="true">
      <div className="cmf-sketch-placeholder">
        <svg viewBox="0 0 180 95" fill="none" className="cmf-sketch-lines">
          <path
            d="M42 78L48 32C49 24 56 20 64 20H116C124 20 131 24 132 32L138 78"
            stroke="#493329"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeOpacity="0.45"
          />
          <ellipse
            cx="90"
            cy="22"
            rx="38"
            ry="7"
            stroke="#B96849"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            strokeOpacity="0.55"
          />
          <path
            d="M36 78H144"
            stroke="#657653"
            strokeWidth="1.4"
            strokeOpacity="0.5"
          />
        </svg>
        <span className="cmf-sketch-caption">
          Original Product Sketches — Coming Soon
        </span>
      </div>
      <span className="cmf-progress-stamp">Exploration in Progress</span>
    </div>
  );
}

export default function ProductCmf() {
  return (
    <div className="cmf-section-wrap">
      {/* Section Header */}
      <div className="cmf-header-row">
        <div className="cmf-header-left">
          <span className="cmf-sticker-badge">
            <span aria-hidden="true">❖</span>
            <span>Personal Exploration</span>
          </span>

          <h2 className="cmf-main-heading">
            Beyond the Screen —{" "}
            <span className="cmf-heading-accent">
              Product &amp; CMF
              <svg
                className="cmf-underline-svg"
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 11C58 4 152 4 237 10"
                  stroke="#F4C44E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.82"
                />
              </svg>
            </span>
          </h2>

          <p className="cmf-intro-copy">
            I&apos;m fascinated by how colours, materials and finishes shape the
            way we experience everyday objects. I&apos;m exploring the
            relationship between aesthetics, functionality and material
            expression.
          </p>
        </div>

        {/* Subtle botanical & star doodle accent */}
        <div className="cmf-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower1.png"
            alt=""
            width={54}
            height={54}
            className="cmf-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star2.png"
            alt=""
            width={28}
            height={34}
            className="cmf-doodle-star"
          />
        </div>
      </div>

      {/* Balanced 2-Column CMF Exploration Grid */}
      <div className="cmf-two-col-grid">
        {cmfCategories.map((item) => (
          <article key={item.id} className="cmf-card">
            <span
              className={`cmf-washi-tape tape-${item.tape}`}
              aria-hidden="true"
            />

            <CmfVisualBoard type={item.visualType} />

            <div className="cmf-card-body">
              <div className="cmf-card-meta">
                <span className="cmf-index-num">{item.number}</span>
                <span className={`cmf-status-pill tone-${item.tone}`}>
                  {item.status}
                </span>
              </div>

              <h3 className="cmf-card-title">{item.title}</h3>
              <p className="cmf-card-desc">{item.desc}</p>

              <div className="cmf-card-footer">
                <span className="cmf-exploration-note">
                  <span aria-hidden="true">✎</span>
                  <span>Personal Study &amp; Material Notes</span>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
