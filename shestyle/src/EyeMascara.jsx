import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import mascara1 from "./assets/mascara1.png";
import mascara2 from "./assets/mascara2.png";
import mascara3 from "./assets/mascara3.png";
import mascara4 from "./assets/mascara4.png";
import mascara5 from "./assets/mascara5.png";

export default function EyeMascaraPage() {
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
        <h2 style={{ color: "#ffd6e8", fontWeight: "700" }}>Eye Mascara</h2>
      </div>

      {/* Section 1: What is Mascara */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Mascara?</h3>
          <p>
            Mascara is a cosmetic product designed to enhance your eyelashes by
            adding length, volume, curl, and color. A good mascara can make your
            eyes appear bigger and more awake.
          </p>
          <p>
            It is essential for both subtle everyday looks and bold evening
            makeup styles.
          </p>
        </div>
        <img src={mascara1} alt="Mascara" style={imgStyle} />
      </div>

      {/* Section 2: Benefits of Mascara */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>Benefits of Mascara</h3>
        <ul>
          <li>Instantly lifts and curls eyelashes without an eyelash curler</li>
          <li>Defines and separates lashes for a polished look</li>
          <li>Adds volume for fuller, more dramatic lashes</li>
          <li>Enhances eye shape and emphasizes natural eye color</li>
          <li>Waterproof options resist smudging in heat or rain</li>
        </ul>
      </div>

      {/* Section 3: Types of Mascara */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Types of Mascara</h3>
          <ul>
            <li>
              <strong>Lengthening:</strong> Extends lashes for a more open-eye
              look
            </li>
            <li>
              <strong>Volumizing:</strong> Adds thickness for bold, dramatic
              eyes
            </li>
            <li>
              <strong>Curling:</strong> Holds a curl without needing a curler
            </li>
            <li>
              <strong>Waterproof:</strong> Perfect for long-lasting wear,
              sports, or humid conditions
            </li>
            <li>
              <strong>Fiber Mascara:</strong> Adds tiny fibers to lashes for
              extreme length
            </li>
          </ul>
        </div>
        <img src={mascara2} alt="Mascara Types" style={imgStyle} />
      </div>

      {/* Section 4: How to Apply Mascara Correctly */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>How to Apply Mascara Correctly</h3>
        <ul>
          <li>Always start with clean, dry lashes</li>
          <li>
            Use an eyelash curler for a natural lift before applying mascara
          </li>
          <li>Wiggle the wand at the base of the lashes to add volume</li>
          <li>Brush upward in a steady motion to coat each lash evenly</li>
          <li>
            Apply a second coat only if needed, letting the first coat dry
            slightly
          </li>
          <li>Use a clean spoolie to separate lashes and remove clumps</li>
        </ul>
      </div>

      {/* Section 5: Step-by-Step Mascara Tutorial */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Step-by-Step Mascara Tutorial</h3>
          <ul>
            <li>Step 1: Curl your lashes for extra lift</li>
            <li>Step 2: Start at the base of lashes, wiggle and pull upward</li>
            <li>Step 3: Apply a second coat for added thickness</li>
            <li>Step 4: Separate lashes using a clean spoolie brush</li>
            <li>Step 5: Apply to lower lashes carefully for a complete look</li>
          </ul>
        </div>
        <img src={mascara3} alt="Mascara Step Tutorial" style={imgStyle} />
      </div>

      {/* Section 6: Common Mistakes */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Common Mistakes to Avoid</h3>
          <ul>
            <li>Applying too many coats at once causing clumps</li>
            <li>Pulling lashes while applying</li>
            <li>Not cleaning mascara wand, causing uneven application</li>
            <li>Using old or dried-out mascara, which can flake or smudge</li>
            <li>Skipping lower lashes if it complements your eye shape</li>
          </ul>
        </div>
        <img src={mascara4} alt="Mascara Mistakes" style={imgStyle} />
      </div>

      {/* Section 7: Mascara Removal Tips */}
      <div style={{ marginBottom: "60px", color: "#ffd6e8" }}>
        <h3>Mascara Removal Tips</h3>
        <ul>
          <li>Use an oil-free, gentle eye makeup remover</li>
          <li>Hold a soaked cotton pad on lashes for a few seconds</li>
          <li>Gently wipe off from root to tip without rubbing</li>
          <li>Moisturize the eye area to prevent dryness or irritation</li>
        </ul>
      </div>

      {/* Section 8: Best Mascara for Different Lash Types */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Best Mascara for Different Lash Types</h3>
          <ul>
            <li>
              <strong>Short lashes:</strong> Lengthening mascaras
            </li>
            <li>
              <strong>Sparse lashes:</strong> Volumizing mascaras
            </li>
            <li>
              <strong>Straight lashes:</strong> Curling mascaras
            </li>
            <li>
              <strong>For oily eyes or long wear:</strong> Waterproof mascaras
            </li>
            <li>
              <strong>For sensitive eyes:</strong> Hypoallergenic mascaras
            </li>
          </ul>
        </div>
        <img src={mascara5} alt="Mascara Tips" style={imgStyle} />
      </div>

      {/* Learn More */}
      <a
        href="https://www.maybelline.com/eye-makeup/mascara"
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
