// FaceToolsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

import brush from "./assets/brush.png";
import brush1 from "./assets/brush1.png";
import brush2 from "./assets/brush2.png";
import sponge from "./assets/sponge.png";

export default function FaceToolsPage() {
  const navigate = useNavigate();

  const textStyle = {
    flex: "1",
    minWidth: "250px",
    color: "#5a2d2d",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.2)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        padding: "30px 20px",
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/tools")}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "24px",
            color: "white",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700", fontSize: "28px" }}>
          Face Tools
        </h2>
      </div>

      {/* Section 1: Makeup Brush */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Makeup Brush</h2>
        <p style={textStyle}>
          Brushes are essential for applying face makeup with precision and a
          flawless finish. They ensure even application, better blending, and
          professional-looking results.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Foundation brushes: smooth, even base coverage.</li>
          <li>Blush brushes: add color to cheeks without over-applying.</li>
          <li>Contour brushes: sculpt facial features precisely.</li>
          <li>Powder brushes: set makeup or reduce shine.</li>
        </ul>
        <p style={textStyle}>
          Using the right brush reduces product waste and creates a polished
          look.
        </p>
        <img src={brush} alt="Makeup Brush" style={imgStyle} />
      </div>

      {/* Section 2: Brush 1 */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Foundation Brush
        </h2>
        <p style={textStyle}>
          This brush is perfect for applying foundation or powder. Dense, soft
          bristles blend products seamlessly, avoiding streaks.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Provides smooth, even coverage.</li>
          <li>Minimizes product wastage.</li>
          <li>Allows circular blending for a natural finish.</li>
          <li>Works well with liquid and powder products.</li>
        </ul>
        <p style={textStyle}>
          Clean regularly to maintain softness and hygiene.
        </p>
        <img src={brush1} alt="Foundation Brush" style={imgStyle} />
      </div>

      {/* Section 3: Brush 2 */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Blush/Contour Brush
        </h2>
        <p style={textStyle}>
          Designed for blush, contour, or highlighting. Angled shape allows
          precise application on cheekbones, jawline, and nose.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Tap off excess product to avoid harsh lines.</li>
          <li>Apply in light strokes and build gradually.</li>
          <li>Blend thoroughly for a seamless look.</li>
          <li>Use for powder and cream products.</li>
        </ul>
        <img src={brush2} alt="Blush Brush" style={imgStyle} />
      </div>

      {/* Section 4: Makeup Sponge */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Makeup Sponge
        </h2>
        <p style={textStyle}>
          Sponges blend liquid and cream products into skin for a smooth,
          airbrushed finish. Ideal for foundation, concealer, blush, and
          highlighter.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Dampen slightly for a dewy finish.</li>
          <li>Use tapping or bouncing motions to blend.</li>
          <li>Layer products gradually to avoid cakiness.</li>
          <li>Clean regularly to maintain softness and hygiene.</li>
        </ul>
        <img src={sponge} alt="Makeup Sponge" style={imgStyle} />
      </div>

      {/* Tips */}
      <div style={{ marginBottom: "50px" }}>
        <h3 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Tips for Using Face Tools
        </h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Always clean brushes and sponges after use.</li>
          <li>Use brushes for intended products only.</li>
          <li>Dampen sponges for smooth blending.</li>
          <li>Layer makeup gradually instead of applying too much.</li>
          <li>Store tools in a clean, dry area.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div style={{ marginBottom: "50px" }}>
        <h3 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Common Mistakes to Avoid
        </h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Using dirty tools that may cause breakouts.</li>
          <li>Applying too much product at once.</li>
          <li>Using the wrong brush for a product.</li>
          <li>Not blending properly, leaving streaks.</li>
          <li>Over-dampening sponges, causing uneven coverage.</li>
          <li>Neglecting to clean tools regularly.</li>
        </ul>
      </div>

      {/* Learn More Button */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <a
          href="https://www.maybelline.com/makeup-tips/face/tools"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              backgroundColor: "#5a2d2d",
              color: "white",
              padding: "12px 24px",
              fontSize: "16px",
              fontWeight: "700",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            Learn More About Face Tools →
          </button>
        </a>
      </div>
    </div>
  );
}
