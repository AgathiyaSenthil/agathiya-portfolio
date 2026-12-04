"use client";

import { useState } from "react";
import Image from "next/image";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "idle", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFeedback({ type: "error", text: "Please enter your name." });
      return;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (!trimmedMessage) {
      setFeedback({
        type: "error",
        text: "Please write a message before sending.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Unable to send your message right now. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          "Thank you! Your message has been sent directly to my inbox.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending your message. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-studio-wrap">
      {/* Section Header */}
      <div className="contact-header-row">
        <div className="contact-header-left">
          <span className="contact-sticker-badge">
            <span aria-hidden="true">✉</span>
            <span>Get In Touch</span>
          </span>

          <h2 className="contact-main-heading">
            Let&apos;s{" "}
            <span className="contact-heading-accent">
              Connect!
              <svg
                className="contact-underline-svg"
                viewBox="0 0 200 16"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10C48 3 132 3 197 11"
                  stroke="#F4C44E"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <p className="contact-intro-copy">
            Have an idea, a project or an opportunity to share? I&apos;d love
            to hear from you. Let&apos;s create something meaningful together.
          </p>
        </div>

        <div className="contact-header-doodle" aria-hidden="true">
          <Image
            src="/doodles/cutouts/flower1.png"
            alt=""
            width={50}
            height={50}
            className="contact-doodle-img"
          />
          <Image
            src="/doodles/cutouts/star2.png"
            alt=""
            width={28}
            height={34}
            className="contact-doodle-star"
          />
        </div>
      </div>

      {/* Main Two-Column Postcard & Form */}
      <div className="contact-wrapper">
        {/* LEFT — Hand-Drawn Envelope Postcard & Direct Links */}
        <div className="contact-postcard">
          <span className="contact-washi-tape tape-blush" aria-hidden="true" />

          {/* Hand-drawn Envelope + Flower Illustration */}
          <div className="contact-envelope-stage" aria-hidden="true">
            <div className="envelope-flower-left">
              <Image
                src="/doodles/cutouts/lily.png"
                alt=""
                width={66}
                height={90}
                className="contact-doodle-img"
              />
            </div>

            <svg
              viewBox="0 0 220 154"
              fill="none"
              className="contact-envelope-svg"
            >
              {/* Soft sunshine glow behind envelope */}
              <circle cx="112" cy="78" r="58" fill="#FCE8A6" fillOpacity="0.65" />

              {/* Letter paper peeking out */}
              <rect
                x="44"
                y="24"
                width="132"
                height="72"
                rx="10"
                fill="#FFFDF8"
                stroke="#493329"
                strokeWidth="2"
              />
              <path
                d="M64 44H156M64 56H136"
                stroke="#657653"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />

              {/* Envelope body */}
              <rect
                x="30"
                y="50"
                width="160"
                height="90"
                rx="14"
                fill="#FAF6EE"
                stroke="#493329"
                strokeWidth="2.2"
              />
              {/* Envelope flap lines */}
              <path
                d="M32 54L110 104L188 54"
                stroke="#493329"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M34 136L82 94M186 136L138 94"
                stroke="#493329"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />

              {/* Terracotta wax seal with heart */}
              <circle
                cx="110"
                cy="98"
                r="16"
                fill="#D26944"
                stroke="#493329"
                strokeWidth="2"
              />
              <path
                d="M110 105C110 105 102 99.6 102 94.5C102 92 104 90.2 106.3 90.2C107.9 90.2 109.3 91.1 110 92.4C110.7 91.1 112.1 90.2 113.7 90.2C116 90.2 118 92 118 94.5C118 99.6 110 105 110 105Z"
                fill="#FFFDF8"
              />
            </svg>

            <div className="envelope-flower-right">
              <Image
                src="/doodles/cutouts/flower2.png"
                alt=""
                width={46}
                height={48}
                className="contact-doodle-img"
              />
            </div>
          </div>

          <div className="postcard-say-hello">
            <a href="mailto:agathiya410@gmail.com" className="say-hello-btn">
              <span>Say Hello</span>
              <span aria-hidden="true">✉</span>
            </a>
          </div>

          {/* Clickable Contact Links */}
          <div className="contact-links-list" aria-label="Direct contact links">
            <a href="mailto:agathiya410@gmail.com" className="contact-link-pill">
              <span className="pill-icon" aria-hidden="true">
                @
              </span>
              <span className="pill-meta">
                <span className="pill-label">Email</span>
                <span className="pill-value">agathiya410@gmail.com</span>
              </span>
              <span className="pill-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              href="https://github.com/AgathiyaSenthil"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-pill"
            >
              <span className="pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.1 3.29 9.42 7.86 10.95.57.1.78-.25.78-.55v-2.1c-3.2.7-3.88-1.54-3.88-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.56-.29-5.26-1.28-5.26-5.72 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.45-2.7 5.42-5.28 5.7.41.35.78 1.04.78 2.1v3.11c0 .3.21.65.79.54A11.52 11.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
                </svg>
              </span>
              <span className="pill-meta">
                <span className="pill-label">GitHub</span>
                <span className="pill-value">github.com/AgathiyaSenthil</span>
              </span>
              <span className="pill-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              href="https://linkedin.com/in/your-linkedin-id"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-pill"
            >
              <span className="pill-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
              </span>
              <span className="pill-meta">
                <span className="pill-label">LinkedIn</span>
                <span className="pill-value">Connect on LinkedIn</span>
              </span>
              <span className="pill-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div className="contact-form-box">
          <span
            className="contact-washi-tape tape-sunshine"
            aria-hidden="true"
          />

          <h3 className="contact-title">Send a Note</h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span className="label-text">Name</span>
              <input
                type="text"
                placeholder="Enter your name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className="form-group">
              <span className="label-text">Email</span>
              <input
                type="email"
                placeholder="Enter your email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="form-group">
              <span className="label-text">Message</span>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="form-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            <button
              type="submit"
              className="btn-send"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              <span className="btn-send-icon" aria-hidden="true">
                ✦
              </span>
            </button>

            {feedback.type !== "idle" && (
              <p
                className={`contact-form-feedback ${
                  feedback.type === "error" ? "is-error" : ""
                }`}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                {feedback.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
