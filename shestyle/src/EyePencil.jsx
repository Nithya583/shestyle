import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import pencil1 from "./assets/pencil1.png";
import pencil2 from "./assets/pencil2.png";
import pencil3 from "./assets/pencil3.png";
import pencil4 from "./assets/pencil4.png";
import knowpencil from "./assets/knowpencil.png";

export default function EyePencilPage() {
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
        <h2 style={{ color: "#ffd6e8", fontWeight: "700" }}>Eyebrow Pencil</h2>
      </div>

      {/* Section 1: What is Eyebrow Pencil */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Eyebrow Pencil?</h3>
          <p>
            An eyebrow pencil is a cosmetic tool used to fill, shape, and define
            eyebrows. It creates natural, symmetrical, and fuller-looking brows.
          </p>
          <p>
            Ideal for daily grooming, special events, or professional looks.
          </p>
        </div>
        <img src={pencil1} alt="Eyebrow Pencil" style={imgStyle} />
      </div>

      {/* Section 2: Why Use Eyebrow Pencil */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>Why Use Eyebrow Pencil?</h3>
        <ul>
          <li>Defines and shapes eyebrows clearly</li>
          <li>Fills gaps for thicker-looking brows</li>
          <li>Enhances facial symmetry and balance</li>
          <li>Gives a polished, professional appearance</li>
          <li>Quick touch-ups for everyday look</li>
        </ul>
      </div>

      {/* Section 3: Types of Eyebrow Pencils */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Types of Eyebrow Pencils</h3>
          <ul>
            <li>
              <strong>Traditional Pencil:</strong> Hard tip for precise lines
            </li>
            <li>
              <strong>Creamy Pencil:</strong> Smooth and blendable
            </li>
            <li>
              <strong>Mechanical Pencil:</strong> Twist-up, easy to use
            </li>
            <li>
              <strong>Colored Pencil:</strong> For depth or creative looks
            </li>
          </ul>
        </div>
        <img src={pencil2} alt="Eyebrow Pencil Types" style={imgStyle} />
      </div>

      {/* Section 4: How to Use Eyebrow Pencil */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>How to Use Eyebrow Pencil</h3>
        <ul>
          <li>Pick a shade matching your natural brows</li>
          <li>Fill from the arch with small hair-like strokes</li>
          <li>Blend using a spoolie brush for a natural look</li>
          <li>Define the tail carefully to avoid harsh lines</li>
          <li>Set with eyebrow gel if needed</li>
        </ul>
      </div>

      {/* Section 5: Step-by-Step Eyebrow Tutorial (pencil4) */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Step-by-Step Eyebrow Tutorial</h3>
          <ul>
            <li>Step 1: Start with clean brows</li>
            <li>Step 2: Outline the shape lightly</li>
            <li>Step 3: Fill in gaps using small strokes</li>
            <li>Step 4: Blend with a spoolie brush</li>
            <li>Step 5: Set with eyebrow gel for a lasting look</li>
          </ul>
        </div>
        <img src={pencil4} alt="Eyebrow Step Tutorial" style={imgStyle} />
      </div>

      {/* Section 6: Common Mistakes to Avoid */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Common Mistakes to Avoid</h3>
          <ul>
            <li>Using a shade too dark or too light</li>
            <li>Overfilling or creating unnatural lines</li>
            <li>Skipping blending for a smooth finish</li>
            <li>Pulling skin too much while applying</li>
          </ul>
        </div>
        <img src={knowpencil} alt="Eyebrow Pencil Tips" style={imgStyle} />
      </div>

      {/* Section 7: How to Remove Eyebrow Pencil */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>How to Remove Eyebrow Pencil</h3>
        <ul>
          <li>Use gentle makeup remover or micellar water</li>
          <li>Press cotton pad on brows for a few seconds</li>
          <li>Wipe softly without rubbing</li>
          <li>Moisturize brow area after removal</li>
        </ul>
      </div>

      {/* Section 8: Best Shades for Eyebrows */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Best Shades for Eyebrows</h3>
          <ul>
            <li>
              <strong>Black:</strong> Dark hair or bold look
            </li>
            <li>
              <strong>Brown:</strong> Medium hair for natural look
            </li>
            <li>
              <strong>Blonde / Taupe:</strong> Light hair or soft look
            </li>
            <li>
              <strong>Colored Pencils:</strong> For creative or fashion styles
            </li>
          </ul>
        </div>
        <img src={pencil3} alt="Eyebrow Pencil Shades" style={imgStyle} />
      </div>

      {/* Learn More */}
      <a
        href="https://www.maybelline.com/eye-makeup/eyebrow"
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
