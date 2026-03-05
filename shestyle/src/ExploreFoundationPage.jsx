import React from "react";
import { useNavigate } from "react-router-dom";

import light from "./assets/light.png";
import medium from "./assets/medium.png";
import dark from "./assets/dark.png";

export default function ExploreFoundationPage() {
  const navigate = useNavigate();

  const sectionContainer = {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    marginBottom: "60px",
    flexWrap: "wrap",
  };

  const textStyle = {
    flex: "1",
    minWidth: "280px",
    color: "#5a2d2d",
    lineHeight: "1.7",
  };

  const imgStyle = {
    flex: "1",
    minWidth: "280px",
    width: "100%",
    maxWidth: "350px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.15)",
  };

  const typeContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    marginTop: "10px",
    gap: "10px",
  };

  const typeStyle = {
    backgroundColor: "#fde2e4",
    padding: "8px 14px",
    borderRadius: "20px",
    fontWeight: "600",
    fontSize: "16px",
    color: "#5a2d2d",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        overflowY: "auto",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "50px" }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
            marginRight: "15px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>
          Explore Foundation
        </h2>
      </div>

      {/* Light Skin */}
      <div style={sectionContainer}>
        <img src={light} alt="Light Skin" style={imgStyle} />
        <div style={textStyle}>
          <h2>Light Skin</h2>
          <p>
            Foundations for fair/light skin should match your undertone for a
            natural look. Lightweight formulas give a radiant finish without
            looking cakey.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Hydrating, Luminous)</span>
            <span style={typeStyle}>Cream (Medium Coverage)</span>
            <span style={typeStyle}>Tinted Moisturizer (Light Coverage)</span>
          </div>
        </div>
      </div>

      {/* Medium Skin */}
      <div style={sectionContainer}>
        <img src={medium} alt="Medium Skin" style={imgStyle} />
        <div style={textStyle}>
          <h2>Medium Skin</h2>
          <p>
            Medium skin tones look best with warm or neutral shades. Semi-matte
            or hydrating foundations help maintain a natural glow while evening
            out skin tone.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Semi-Matte, Medium Coverage)</span>
            <span style={typeStyle}>Cream-to-Powder (Medium Coverage)</span>
            <span style={typeStyle}>BB/CC Cream (Light-Medium Coverage)</span>
          </div>
        </div>
      </div>

      {/* Dark Skin */}
      <div style={sectionContainer}>
        <img src={dark} alt="Dark Skin" style={imgStyle} />
        <div style={textStyle}>
          <h2>Dark Skin</h2>
          <p>
            Dark/deep skin tones need rich, pigmented formulas for even
            coverage. Matte or satin finishes work well to prevent patchiness
            and maintain vibrancy.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Full Coverage, Satin/Matte)</span>
            <span style={typeStyle}>Cream (Full Coverage)</span>
            <span style={typeStyle}>Stick Foundation (Targeted Coverage)</span>
          </div>
        </div>
      </div>
      {/* Learn More Button */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          paddingBottom: "60px", // important for scroll end
        }}
      >
        <a
          href="https://www.maybelline.com/makeup-tips/face/what-is-face-primer"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              background: "#5a2d2d",
              color: "white",
              border: "none",
              padding: "14px 32px",
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "30px",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
            }}
          >
            Learn More About Face Foundation →
          </button>
        </a>
      </div>
    </div>
  );
}
