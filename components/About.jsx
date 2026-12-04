import Image from "next/image";

const creativeInterests = [
  { label: "UI/UX Design", tone: "terracotta" },
  { label: "Product Design", tone: "sunshine" },
  { label: "Industrial Design", tone: "olive" },
  { label: "CMF Design", tone: "blush" },
];

export default function About() {
  return (
    <div className="about-sketchbook-wrap">
      {/* Section Header Row */}
      <div className="about-top-intro">
        <span className="about-sticker-eyebrow">
          <span className="eyebrow-star" aria-hidden="true">✦</span>
          <span>About Me — Sketchbook Notes</span>
        </span>
      </div>

      {/* Asymmetrical Scrapbook Spread */}
      <div className="about-asym-grid">
        {/* Left Asymmetrical Zone: Taped Studio Artwork + Swatches + Botanicals */}
        <div className="about-visual-col">
          <div className="about-art-collage">
            {/* Soft organic blush circle backdrop */}
            <div className="about-blush-aura" aria-hidden="true" />

            {/* Existing Original Illustration framed as an Arched Sketchbook Print */}
            <figure className="about-art-print">
              <span className="about-washi-pink" aria-hidden="true" />
              <div className="about-art-print-inner">
                <Image
                  src="/hero-doole.png"
                  alt="Agathiya Senthil creative studio illustration"
                  width={420}
                  height={420}
                  className="about-art-img"
                />
              </div>
              <figcaption className="about-art-caption">
                <span>Sketching &amp; Visual Play</span>
                <span aria-hidden="true">✿</span>
              </figcaption>
            </figure>

            {/* Hand-drawn Botanical & Star Cutouts */}
            <div className="about-doodle-sunflower" aria-hidden="true">
              <Image
                src="/doodles/cutouts/marigold.png"
                alt=""
                width={66}
                height={88}
                className="about-doodle-img"
              />
            </div>

            <div className="about-doodle-star" aria-hidden="true">
              <Image
                src="/doodles/cutouts/star2.png"
                alt=""
                width={34}
                height={42}
                className="about-doodle-img"
              />
            </div>

            {/* Hand-drawn SVG Curved Sketch Arrow */}
            <svg
              className="about-sketch-arrow"
              viewBox="0 0 110 56"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 42C26 14 68 8 98 28"
                stroke="#493329"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="5 5"
                strokeOpacity="0.65"
              />
              <path
                d="M90 29L100 29L96 19"
                stroke="#493329"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.65"
              />
            </svg>
          </div>
        </div>

        {/* Right Asymmetrical Zone: Personal Artist's Sketchbook Page */}
        <div className="about-notebook-col">
          <div className="sketchbook-sheet">
            {/* Spiral Notebook Rings along Left Spine */}
            <div className="sketchbook-rings" aria-hidden="true">
              <span className="ring-loop" />
              <span className="ring-loop" />
              <span className="ring-loop" />
              <span className="ring-loop" />
              <span className="ring-loop" />
            </div>

            {/* Tiny Floating Lotus & Flower Doodles on Sheet Edge */}
            <div className="sheet-flower-accent" aria-hidden="true">
              <Image
                src="/doodles/cutouts/flower1.png"
                alt=""
                width={46}
                height={46}
                className="about-doodle-img"
              />
            </div>

            <div className="sheet-content">
              <h2 className="about-editorial-heading">
                Meet{" "}
                <span className="about-name-highlight">
                  Agathiya Senthil
                  <svg
                    className="about-heading-squiggle"
                    viewBox="0 0 240 14"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 9C48 3 118 3 238 8"
                      stroke="#E4A2A4"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="about-story-lead">
                I enjoy drawing, sketching, exploring colours and creative
                design—turning raw curiosity into tactile, expressive moments.
              </p>

              <p className="about-story-body">
                I am interested in{" "}
                <strong className="about-inline-emphasis">
                  UI/UX Design, Product Design, Industrial Design and CMF Design
                </strong>
                . I enjoy transforming ideas into meaningful visual experiences,
                and I am continuously learning and improving my creative and
                design skills.
              </p>

              {/* Playful Organic Discipline Stickers */}
              <div
                className="about-interests-row"
                aria-label="Design interests"
              >
                {creativeInterests.map((item, index) => (
                  <span
                    key={item.label}
                    className={`about-interest-sticker tone-${item.tone} tilt-${index % 2 === 0 ? "left" : "right"}`}
                  >
                    <span className="interest-star" aria-hidden="true">✦</span>
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>

              {/* Hand-drawn Sketch Marks Divider */}
              <div className="about-sketch-divider" aria-hidden="true">
                <svg viewBox="0 0 260 18" fill="none" className="divider-svg">
                  <path
                    d="M4 9C32 3 54 15 82 9C110 3 132 15 160 9C188 3 210 15 256 8"
                    stroke="#657653"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />
                </svg>
                <span className="divider-leaf">❀</span>
              </div>

              {/* Preserved Career Objective Pinned Note (Exact Wording Unchanged) */}
              <div className="about-objective-scrap">
                <span className="objective-olive-tape" aria-hidden="true" />
                <div className="objective-scrap-header">
                  <span className="objective-scrap-label">Career Objective</span>
                  <Image
                    src="/doodles/cutouts/star1.png"
                    alt=""
                    width={22}
                    height={26}
                    aria-hidden="true"
                    className="objective-mini-star"
                  />
                </div>
                <blockquote className="objective-exact-quote">
                  A passionate Computer Science and Design student looking for
                  an opportunity to apply my skills, learn from experienced
                  professionals, and contribute effectively to organizational
                  success while continuously improving my technical and
                  professional abilities.
                </blockquote>
              </div>
            </div>
          </div>

          {/* Tucked Pink Lotus Sticker at Bottom Right of Notebook */}
          <div className="about-doodle-lotus" aria-hidden="true">
            <Image
              src="/doodles/cutouts/lily.png"
              alt=""
              width={64}
              height={88}
              className="about-doodle-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
