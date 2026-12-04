import Link from "next/link";

export default function BlenderPage() {
  return (
    <div className="tool-page">

      <Link href="/" className="back-btn">
        ← Back to Portfolio
      </Link>

      <h1>🧊 Blender Projects</h1>

      <div className="video-card">
        <video
          controls
          className="tool-video"
        >
          <source
            src="/tool-work/blender/blender-demo.mp4"
            type="video/mp4"
          />
        </video>

        <h3>3D Animation</h3>

        <p>
          Created using Blender showcasing modeling and animation skills.
        </p>
      </div>

    </div>
  );
}