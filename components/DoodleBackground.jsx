"use client";
import Image from "next/image";

const floralDoodles = [
  {
    src: "/doodles/cutouts/flower1.png",
    top: "3%",
    right: "4%",
    size: 56,
    rotate: "12deg",
    delay: "0s",
    opacity: 0.3,
  },
  {
    src: "/doodles/cutouts/star1.png",
    top: "17%",
    left: "2%",
    size: 36,
    rotate: "-10deg",
    delay: "1.2s",
    opacity: 0.28,
  },
  {
    src: "/doodles/cutouts/lily.png",
    top: "33%",
    right: "2.5%",
    size: 66,
    rotate: "8deg",
    delay: "2.4s",
    opacity: 0.24,
  },
  {
    src: "/doodles/cutouts/flower2.png",
    top: "49%",
    left: "2%",
    size: 46,
    rotate: "-16deg",
    delay: "0.7s",
    opacity: 0.26,
  },
  {
    src: "/doodles/cutouts/marigold.png",
    top: "64%",
    right: "3.5%",
    size: 64,
    rotate: "-8deg",
    delay: "1.9s",
    opacity: 0.24,
  },
  {
    src: "/doodles/cutouts/star2.png",
    top: "78%",
    left: "3%",
    size: 34,
    rotate: "16deg",
    delay: "2.9s",
    opacity: 0.26,
  },
  {
    src: "/doodles/cutouts/flower1.png",
    top: "91%",
    right: "5%",
    size: 52,
    rotate: "-14deg",
    delay: "1.1s",
    opacity: 0.22,
  },
];

export default function DoodleBackground() {
  return (
    <div className="doodle-container" aria-hidden="true">
      {/* Existing hand-drawn floral & star PNG cutouts */}
      {floralDoodles.map((d, i) => (
        <div
          key={`doodle-${i}`}
          className="doodle-float-wrap"
          style={{
            top: d.top,
            left: d.left,
            right: d.right,
            animationDelay: d.delay,
            opacity: d.opacity,
          }}
        >
          <Image
            src={d.src}
            alt=""
            width={d.size}
            height={d.size}
            className="doodle-item"
            style={{
              transform: `rotate(${d.rotate})`,
            }}
          />
        </div>
      ))}

      {/* Playful hand-drawn SVG squiggle & botanical accents */}
      <svg
        className="doodle-svg doodle-svg-1"
        viewBox="0 0 80 80"
        fill="none"
      >
        <path
          d="M40 12C44 26 54 36 68 40C54 44 44 54 40 68C36 54 26 44 12 40C26 36 36 26 40 12Z"
          fill="#F4C44E"
          fillOpacity="0.32"
          stroke="#493329"
          strokeOpacity="0.22"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="doodle-svg doodle-svg-2"
        viewBox="0 0 120 48"
        fill="none"
      >
        <path
          d="M6 34C18 10 34 10 46 28C58 46 74 42 86 20C96 4 106 8 114 22"
          stroke="#B96849"
          strokeOpacity="0.26"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="doodle-svg doodle-svg-3"
        viewBox="0 0 90 90"
        fill="none"
      >
        <path
          d="M45 45C45 36 56 36 56 45C56 58 34 58 34 45C34 26 66 26 66 45C66 69 24 69 24 45C24 18 76 18 76 45"
          stroke="#657653"
          strokeOpacity="0.24"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
