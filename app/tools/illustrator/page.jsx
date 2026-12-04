import Image from "next/image";
import Link from "next/link";

const images = [
  "/tool-work/illustrator/Screenshot 2024-11-17 212700.png",
  "/tool-work/illustrator/Screenshot 2024-11-17 213621.png",
  "/tool-work/illustrator/Screenshot 2024-11-17 213827.png",
  "/tool-work/illustrator/Screenshot 2024-11-17 220254.png",
  "/tool-work/illustrator/Screenshot 2024-11-17 220416.png",
];

export default function IllustratorPage() {
  return (
    <div className="tool-page">
      <Link href="/" className="back-btn">
        ← Back to Portfolio
      </Link>

      <h1>🎨 Adobe Illustrator Designs</h1>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-card" key={index}>
            <Image
              src={img}
              alt={`Illustrator ${index + 1}`}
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