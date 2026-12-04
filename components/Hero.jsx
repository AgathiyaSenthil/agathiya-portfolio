import Image from "next/image";

const disciplineTags = [
  { label: "UI/UX Design", tone: "terracotta" },
  { label: "Product Design", tone: "sunshine" },
  { label: "Illustration", tone: "blush" },
  { label: "CMF Exploration", tone: "olive" },
];

export default function Hero() {
  return (
    <div className="playful-home">
      {/* Artistic Asymmetrical Scrapbook Hero Composition */}
      <div className="playful-hero-grid">
        {/* Left Column: Expressive Oversized Typography & Intro */}
        <div className="playful-hero-copy">
          <h1 className="playful-hero-heading">
            <span className="heading-greeting">Hello, I&apos;m</span>{" "}
            <span className="heading-name-wrap">
              <span className="heading-name">Agathiya Senthil!</span>
              <svg
                className="heading-underline-svg"
                viewBox="0 0 360 22"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 15C72 5 186 4 356 13"
                  stroke="#F4C44E"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeOpacity="0.82"
                />
                <path
                  d="M14 18C105 9 235 8 344 16"
                  stroke="#D26944"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />
              </svg>
            </span>
          </h1>

          <p className="playful-tagline">
            I turn ideas into <span className="tagline-highlight">visual stories.</span>
          </p>

          <p className="playful-intro">
            A curious creative exploring digital design, illustrations, colours
            and the beauty of everyday objects.
          </p>

          {/* Discipline Tags as Playful Scrapbook Stickers */}
          <div
            className="discipline-tags-wrap"
            aria-label="Creative focus areas"
          >
            {disciplineTags.map((tag) => (
              <span
                key={tag.label}
                className={`discipline-sticker tone-${tag.tone}`}
              >
                <span className="sticker-dot" aria-hidden="true" />
                <span>{tag.label}</span>
              </span>
            ))}
          </div>

          {/* Primary Action Links */}
          <div className="playful-cta-row">
            <a href="#projects" className="playful-btn primary">
              <span>Explore My Work</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>

            <a href="#contact" className="playful-btn secondary">
              <span>Contact Me</span>
              <span className="btn-sparkle" aria-hidden="true">✦</span>
            </a>
          </div>
        </div>

        {/* Right Column: Scrapbook Collage with Profile Photo + New Original Illustrations */}
        <div className="playful-hero-collage">
          <div className="collage-canvas">
            {/* Organic sunshine & blush shapes behind collage */}
            <div className="collage-sun-blob" aria-hidden="true" />
            <div className="collage-olive-leaf" aria-hidden="true" />

            {/* Profile Photo Polaroid / Scrapbook Frame */}
            <figure className="scrapbook-photo-card">
              <span className="washi-tape tape-top-left" aria-hidden="true" />
              <span className="washi-tape tape-top-right" aria-hidden="true" />

              <div className="scrapbook-photo-inner">
                <Image
                  src="/myphoto1.png"
                  alt="Agathiya Senthil"
                  width={360}
                  height={440}
                  priority
                  className="scrapbook-photo-img"
                />
              </div>

              <figcaption className="scrapbook-photo-caption">
                <span className="caption-handnote">Agathiya&apos;s Studio</span>
                <span className="caption-heart" aria-hidden="true">✿</span>
              </figcaption>
            </figure>

            {/* New Original Playful Studio Character Sticker */}
            <div className="collage-character-sticker" aria-hidden="true">
              <Image
                src="/illustrations/artist-character.png"
                alt=""
                width={176}
                height={294}
                className="character-sticker-img"
              />
            </div>

            {/* New Original Hand-Drawn Sunflower & Lotus Botanical Sticker */}
            <div className="collage-botanical-sticker" aria-hidden="true">
              <Image
                src="/illustrations/botanical-bouquet.png"
                alt=""
                width={165}
                height={150}
                className="botanical-sticker-img"
              />
            </div>

            {/* Floating hand-drawn SVG doodle loop */}
            <svg
              className="collage-doodle-loop"
              viewBox="0 0 90 60"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 48C22 14 48 10 44 28C40 44 24 34 38 18C52 4 74 12 82 26"
                stroke="#493329"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
              <path
                d="M75 24L83 27L80 18"
                stroke="#493329"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.65"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
