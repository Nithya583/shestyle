import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import shadow1 from "./assets/shadow1.png";
import shadow2 from "./assets/shadow2.png";
import shadow3 from "./assets/shadow3.png";
import shadow4 from "./assets/shadow4.png";
import shadow5 from "./assets/shadow5.png";

export default function EyeShadowPage() {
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
    color: "#ffd6e8",
    lineHeight: "1.7",
  };

  const imgStyle = {
    width: "280px",
    height: "280px",
    objectFit: "cover",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(255,182,192,0.35)",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflowY: "auto",
        background: "linear-gradient(to bottom right, #000000, #ff7aa2)",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "40px" }}
      >
        <button
          onClick={() => navigate("/eye-makeup")}
          style={{
            background: "#000000",
            border: "2px solid #ff7aa2",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            cursor: "pointer",
            fontSize: "24px",
            color: "#ff7aa2",
            boxShadow: "0 3px 6px rgba(255,122,162,0.5)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#ffd6e8", fontWeight: "700" }}>Eye Shadow</h2>
      </div>

      {/* Section 1: What is Eye Shadow */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Eye Shadow?</h3>
          <p>
            Eye shadow is a cosmetic applied on the eyelids to enhance and
            highlight the eyes. It adds depth, dimension, and color to your
            look.
          </p>
          <p>
            Available in powder, cream, and stick formats, suitable for both
            daily and glamorous styles.
          </p>
        </div>
        <img src={shadow1} alt="Eye Shadow" style={imgStyle} />
      </div>

      {/* Section 2: Why Use Eye Shadow */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>Why Use Eye Shadow?</h3>
        <ul>
          <li>Adds depth and dimension to eyes</li>
          <li>Enhances eye color and shape</li>
          <li>Completes makeup look for day or night</li>
          <li>Allows creative experimentation with colors</li>
          <li>Highlights or defines eyelids</li>
        </ul>
      </div>

      {/* Section 3: Types of Eye Shadow */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Types of Eye Shadow</h3>
          <ul>
            <li>
              <strong>Matte:</strong> Flat, no shine, perfect for everyday looks
            </li>
            <li>
              <strong>Shimmer:</strong> Adds glow and sparkle to eyelids
            </li>
            <li>
              <strong>Cream:</strong> Smooth and blendable, great for long wear
            </li>
            <li>
              <strong>Powder:</strong> Versatile and easy to layer
            </li>
          </ul>
        </div>
        <img src={shadow2} alt="Eye Shadow Types" style={imgStyle} />
      </div>

      {/* Section 4: How to Apply Eye Shadow */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>How to Apply Eye Shadow</h3>
          <ul>
            <li>Start with a clean eyelid and primer</li>
            <li>Apply a base color across the lid</li>
            <li>Use darker shades in the crease for depth</li>
            <li>Blend well to avoid harsh lines</li>
            <li>Highlight brow bone and inner corner for brightness</li>
          </ul>
        </div>
        <img src={shadow3} alt="Eye Shadow Application" style={imgStyle} />
      </div>

      {/* Section 5: Step-by-Step Eye Shadow Tutorial */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Step-by-Step Eye Shadow Tutorial</h3>
          <ul>
            <li>Step 1: Apply primer to eyelids</li>
            <li>Step 2: Sweep light base shade over entire lid</li>
            <li>Step 3: Apply medium shade to crease</li>
            <li>Step 4: Dark shade on outer corner for depth</li>
            <li>Step 5: Blend and add shimmer if desired</li>
          </ul>
        </div>
        <img src={shadow4} alt="Eye Shadow Tutorial" style={imgStyle} />
      </div>

      {/* Section 6: Eye Shadow Mistakes to Avoid */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Eye Shadow Mistakes to Avoid</h3>
          <ul>
            <li>Using too many colors at once</li>
            <li>Not blending well</li>
            <li>Applying shadow beyond eyelid</li>
            <li>Skipping primer on oily eyelids</li>
          </ul>
        </div>
        <img src={shadow5} alt="Eye Shadow Mistakes" style={imgStyle} />
      </div>

      {/* Learn More */}
      <a
        href="https://www.maybelline.com/eye-makeup/eyeshadow"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          margin: "40px auto",
          backgroundColor: "#ff7aa2",
          color: "black",
          padding: "14px 30px",
          fontSize: "16px",
          fontWeight: "700",
          borderRadius: "14px",
          textDecoration: "none",
          textAlign: "center",
          width: "fit-content",
          boxShadow: "0 4px 12px rgba(255,122,162,0.5)",
        }}
      >
        Learn More
      </a>
    </div>
  );
}
