import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import gloss1 from "./assets/gloss1.png";
import gloss2 from "./assets/gloss2.png";
import gloss3 from "./assets/gloss3.png";
import gloss4 from "./assets/gloss4.png";
import knowgloss from "./assets/knowgloss.png";

export default function LipGlossPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
  }, []);

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "30px",
    flexWrap: "wrap",
    marginBottom: "60px",
  };

  const textStyle = {
    flex: "1",
    minWidth: "260px",
    color: "#6b1f3a",
    lineHeight: "1.7",
  };

  const imgStyle = {
    width: "280px",
    height: "280px",
    objectFit: "cover",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(107,31,58,0.35)",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflowY: "auto",
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "40px" }}
      >
        <button
          onClick={() => navigate("/lip-makeup")}
          style={{
            background: "#6b1f3a",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            cursor: "pointer",
            fontSize: "24px",
            color: "white",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#6b1f3a", fontWeight: "700" }}>Lip Gloss</h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Lip Gloss?</h3>
          <p>
            Lip gloss is designed to add shine, hydration, and dimension to the
            lips. It can be worn alone for a natural glow or layered over
            lipstick to enhance color and fullness.
          </p>
          <p>
            Lip gloss is perfect for everyday makeup, soft glam looks, and quick
            touch-ups because it is easy to apply and comfortable to wear.
          </p>
        </div>
        <img src={gloss1} alt="Lip Gloss Shine" style={imgStyle} />
      </div>

      {/* NEW CONTENT */}
      <div style={{ marginBottom: "60px", color: "#6b1f3a" }}>
        <h3>Benefits of Using Lip Gloss</h3>
        <ul>
          <li>Adds instant shine and freshness to the face</li>
          <li>Makes lips appear fuller and healthier</li>
          <li>Provides hydration and prevents dryness</li>
          <li>Easy to reapply without a mirror</li>
          <li>Perfect for minimal and no-makeup looks</li>
        </ul>
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Types of Lip Gloss</h3>
          <ul>
            <li>
              <strong>Clear Gloss:</strong> Natural shine, perfect over lipstick
            </li>
            <li>
              <strong>Tinted Gloss:</strong> Light color with glossy finish
            </li>
            <li>
              <strong>High-Shine Gloss:</strong> Bold, glass-like lips
            </li>
            <li>
              <strong>Plumping Gloss:</strong> Makes lips look fuller
            </li>
          </ul>
          <p>Choose non-sticky formulas for daily comfort and smooth wear.</p>
        </div>
        <img src={gloss2} alt="Gloss Types" style={imgStyle} />
      </div>

      {/* NEW CONTENT */}
      <div style={{ marginBottom: "60px", color: "#6b1f3a" }}>
        <h3>When Should You Use Lip Gloss?</h3>
        <ul>
          <li>Daily college or casual outings</li>
          <li>Soft glam or natural makeup looks</li>
          <li>Beach, brunch, or daytime events</li>
          <li>Quick touch-ups when you don’t want heavy makeup</li>
        </ul>
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Best Lip Gloss for Your Skin Tone</h3>
          <ul>
            <li>
              <strong>Light Skin:</strong> Soft pinks, peach, nude gloss
            </li>
            <li>
              <strong>Medium Skin:</strong> Rose, coral, berry shades
            </li>
            <li>
              <strong>Dark Skin:</strong> Deep red, brown, burgundy gloss
            </li>
          </ul>
          <p>Neutral shades work well for all skin tones and beginners.</p>
        </div>
        <img src={gloss3} alt="Gloss Shades" style={imgStyle} />
      </div>

      {/* NEW CONTENT */}
      <div style={{ marginBottom: "60px", color: "#6b1f3a" }}>
        <h3>Lip Gloss vs Lipstick</h3>
        <ul>
          <li>
            <strong>Lip Gloss:</strong> Light, shiny, hydrating, natural look
          </li>
          <li>
            <strong>Lipstick:</strong> Bold color, long-lasting, structured look
          </li>
        </ul>
        <p>
          You can layer lip gloss over lipstick to get the best of both worlds —
          color + shine.
        </p>
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>How to Apply Lip Gloss Perfectly</h3>
          <ul>
            <li>Exfoliate lips to remove dryness</li>
            <li>Apply lip balm before gloss</li>
            <li>Start from the center and blend outward</li>
            <li>Use minimal product to avoid mess</li>
          </ul>
          <p>For extra shine, apply gloss only at the center of the lips.</p>
        </div>
        <img src={gloss4} alt="Applying Gloss" style={imgStyle} />
      </div>

      {/* Section 5 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Common Mistakes to Avoid</h3>
          <ul>
            <li>Applying on dry or cracked lips</li>
            <li>Using too much gloss</li>
            <li>Ignoring lip liner for bold looks</li>
            <li>Choosing sticky formulas</li>
          </ul>
          <p>Always hydrate lips first for a smooth finish.</p>
        </div>
        <img src={knowgloss} alt="Know Your Gloss" style={imgStyle} />
      </div>

      {/* Learn More */}
      <a
        href="https://www.maybelline.com/lips/lip-gloss"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          margin: "40px auto",
          backgroundColor: "#6b1f3a",
          color: "white",
          padding: "14px 30px",
          fontSize: "16px",
          fontWeight: "700",
          borderRadius: "14px",
          textDecoration: "none",
          textAlign: "center",
          width: "fit-content",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        Learn More
      </a>
    </div>
  );
}
