import Image from "next/image";
import Link from "next/link";

const images = [
  "/tool-work/figma/image.png",
  "/tool-work/figma/Screenshot 2026-07-17 091640.png",
  "/tool-work/figma/Screenshot 2026-07-17 091826.png",
];

export default function FigmaPage() {
  return (
    <div className="tool-page">

      <Link href="/" className="back-btn">
        ← Back to Portfolio
      </Link>

      <h1>🎨 Figma Designs</h1>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-card" key={index}>
            <Image
              src={img}
              alt={`Figma Design ${index + 1}`}
              width={700}
              height={450}
              className="gallery-image"
            />
          </div>
        ))}
      </div>

    </div>
  );
}