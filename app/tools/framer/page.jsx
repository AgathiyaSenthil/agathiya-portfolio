import Image from "next/image";
import Link from "next/link";

const images = [
  "/tool-work/framer/Screenshot 2024-11-17 215825.png",
  "/tool-work/framer/Screenshot 2024-11-17 215944.png",
  "/tool-work/framer/Screenshot 2024-11-17 220105.png",
];

export default function FramerPage() {
  return (
    <div className="tool-page">
      <Link href="/" className="back-btn">
        ← Back to Portfolio
      </Link>

      <h1>⚡ Framer Designs</h1>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-card" key={index}>
            <Image
              src={img}
              alt={`Framer ${index + 1}`}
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