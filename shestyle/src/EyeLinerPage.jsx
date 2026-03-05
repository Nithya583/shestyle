import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import eyeliner1 from "./assets/eliner1.png";
import eyeliner2 from "./assets/eliner2.png";
import eyeliner3 from "./assets/eliner3.png";
import eyeliner4 from "./assets/eliner4.png";
import eyeliner5 from "./assets/eliner5.png";

export default function EyeLinerPage() {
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
        <h2 style={{ color: "#ffd6e8", fontWeight: "700" }}>
          Eye Liner Tips & Tricks
        </h2>
      </div>

      {/* Section 1: Why We Use Eye Liner */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Why Use Eye Liner?</h3>
          <ul>
            <li>Defines your eyes and makes them stand out</li>
            <li>Enhances the shape of your eyes</li>
            <li>Makes lashes appear thicker</li>
            <li>Allows for creative looks like wings or smoky eyes</li>
          </ul>
        </div>
        <img src={eyeliner1} alt="Why Use Eye Liner" style={imgStyle} />
      </div>

      {/* Section 2: Tips for Applying Eye Liner */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Tips for Perfect Eye Liner</h3>
          <ul>
            <li>Choose the right type: pencil, gel, or liquid</li>
            <li>Start with short strokes instead of one long line</li>
            <li>Steady your hand on your cheek for control</li>
            <li>Keep the line close to your lash line</li>
            <li>Set pencil liners with eyeshadow to avoid smudging</li>
          </ul>
        </div>
        <img src={eyeliner2} alt="Tips" style={imgStyle} />
      </div>

      {/* Section 3: Common Mistakes */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Common Mistakes to Avoid</h3>
          <ul>
            <li>Pulling your eyelid while applying</li>
            <li>Making the line too thick at once</li>
            <li>Not cleaning the liner brush or tip</li>
            <li>Using old or dried-out liners</li>
            <li>Ignoring symmetry between both eyes</li>
          </ul>
        </div>
        <img src={eyeliner3} alt="Mistakes" style={imgStyle} />
      </div>

      {/* Section 4: Step-by-Step Application */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>How to Apply Eye Liner</h3>
          <ul>
            <li>Step 1: Choose liner type</li>
            <li>Step 2: Start at inner corner, move outward along lash line</li>
            <li>Step 3: For wings, extend line slightly upward</li>
            <li>Step 4: Fill in gaps and adjust thickness gradually</li>
            <li>Step 5: Blend for smoky or soft looks if desired</li>
          </ul>
        </div>
        <img src={eyeliner4} alt="How to Apply" style={imgStyle} />
      </div>

      {/* Section 5: Best Liners for Different Looks */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Best Liners for Different Looks</h3>
          <ul>
            <li>Pencil: Natural or soft looks</li>
            <li>Gel: Bold or evening looks</li>
            <li>Liquid: Precise and dramatic wings</li>
            <li>Kohl: Smoky or sultry eyes</li>
            <li>Waterproof: Long-lasting or humid conditions</li>
          </ul>
        </div>
        <img src={eyeliner5} alt="Best Liners" style={imgStyle} />
      </div>

      {/* Learn More */}
      <a
        href="https://www.maybelline.com/eye-makeup/eyeliner"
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
