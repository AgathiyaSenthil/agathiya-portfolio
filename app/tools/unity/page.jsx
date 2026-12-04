import Link from "next/link";

export default function UnityPage() {
  return (
    <div className="tool-page">

      <Link href="/" className="back-btn">
        ← Back to Portfolio
      </Link>

      <h1>🎮 Unity Projects</h1>

      <div className="video-card">
        <video
          controls
          className="tool-video"
        >
          <source
            src="/tool-work/unity/unity-demo.mp4"
            type="video/mp4"
          />
        </video>

        <h3>Unity Application Demo</h3>

        <p>
          Interactive application developed using Unity.
        </p>
      </div>

    </div>
  );
}