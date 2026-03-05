import React from "react";
import { useNavigate } from "react-router-dom";

import highlighter1 from "./assets/highlighter1.png";
import highlighter2 from "./assets/highlighter2.png";
import highlighter3 from "./assets/highlighter3.png";
import knowhighlighter from "./assets/knowhighlighter.png";

export default function HighlighterPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "50px",
  };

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
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  return (
    <div
      style={{
        height: "100%",
        maxHeight: "100vh",
        overflowY: "scroll",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/face-makeup")}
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
          Highlighter
        </h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>What is Highlighter?</h2>
          <p>
            Highlighter is a cosmetic product used to accentuate the high points
            of the face, adding glow and radiance. It enhances cheekbones, brow
            bones, the bridge of the nose, and cupid’s bow, creating a luminous,
            youthful look. Highlighters come in powder, cream, liquid, and stick
            formulas.
          </p>
        </div>
        <img src={highlighter1} alt="Highlighter 1" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Types of Highlighter</h2>
          <ul>
            <li>
              <strong>Powder Highlighter:</strong> Best for oily and combination
              skin, blends easily.
            </li>
            <li>
              <strong>Cream Highlighter:</strong> Adds natural glow, ideal for
              dry skin.
            </li>
            <li>
              <strong>Liquid / Serum Highlighter:</strong> Lightweight,
              buildable, perfect for dewy finish.
            </li>
            <li>
              <strong>Stick Highlighter:</strong> Convenient for on-the-go
              application and precision.
            </li>
          </ul>
        </div>
        <img src={highlighter2} alt="Highlighter 2" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Choosing the Right Shade</h2>
          <p>Select a highlighter shade that complements your skin tone:</p>
          <ul>
            <li>
              <strong>Fair Skin:</strong> Pearl, champagne, soft pink
            </li>
            <li>
              <strong>Medium Skin:</strong> Warm gold, rose gold, peachy shimmer
            </li>
            <li>
              <strong>Deep Skin:</strong> Bronze, copper, rich gold
            </li>
          </ul>
          <p>
            Apply subtly and blend well to avoid harsh lines or an overly shiny
            finish.
          </p>
        </div>
        <img src={highlighter3} alt="Highlighter 3" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Know Your Highlighter</h2>
          <p>
            Modern highlighters may include light-reflecting pigments, SPF, or
            hydrating ingredients. Choose based on your desired finish:
          </p>
          <ul>
            <li>Matte Glow: Subtle, natural radiance without shimmer</li>
            <li>Luminous / Dewy: Enhances glow, perfect for dry skin</li>
            <li>
              Shimmer / Sparkle: High-impact shine for events or photography
            </li>
          </ul>
        </div>
        <img src={knowhighlighter} alt="Know Highlighter" style={imgStyle} />
      </div>

      {/* Section 5 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Tips for Applying Highlighter</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Apply to high points of the face where light naturally hits.</li>
          <li>Blend with fingers, sponge, or brush for a seamless finish.</li>
          <li>Layer gradually for buildable intensity.</li>
          <li>Combine powder over cream for long-lasting glow.</li>
          <li>
            Avoid applying too much on textured areas to prevent emphasizing
            pores.
          </li>
        </ul>
      </div>

      {/* Section 6 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Common Mistakes to Avoid</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Over-applying and looking overly shiny.</li>
          <li>Using a shade that clashes with your undertone.</li>
          <li>
            Applying highlighter on wrong areas like sides of nose or chin.
          </li>
          <li>Not blending properly, leaving harsh edges.</li>
          <li>Ignoring other makeup products and overall finish.</li>
        </ul>
      </div>

      {/* Learn More Button */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <a
          href="https://www.maybelline.com/makeup-tips/face/highlighter"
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
            Learn More About Highlighter →
          </button>
        </a>
      </div>
    </div>
  );
}
