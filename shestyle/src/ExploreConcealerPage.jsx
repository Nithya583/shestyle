import React from "react";
import { useNavigate } from "react-router-dom";

import clight from "./assets/clight.png";
import cmedium from "./assets/cmedium.png";
import cdark from "./assets/cdark.png";

export default function ExploreConcealerPage() {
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
    maxWidth: "250px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.15)",
    marginBottom :"1px",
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
          onClick={() => navigate("/concealer")}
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
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" , fontSize :"22px"}}>
          Explore Concealer
        </h2>
      </div>

      {/* Light Skin Concealer */}
      <div style={sectionContainer}>
        <img src={clight} alt="Light Concealer" style={imgStyle} />
        <div style={textStyle}>
          <h2>Light Skin</h2>
          <p>
            Light skin concealers help brighten under-eye areas and cover minor
            blemishes. Choose lightweight, creamy formulas for a natural finish.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Brightening, Lightweight)</span>
            <span style={typeStyle}>Cream (Medium Coverage)</span>
            <span style={typeStyle}>Stick (Spot Correcting)</span>
          </div>
        </div>
      </div>

      {/* Medium Skin Concealer */}
      <div style={sectionContainer}>
        <img src={cmedium} alt="Medium Concealer" style={imgStyle} />
        <div style={textStyle}>
          <h2>Medium Skin</h2>
          <p>
            Medium skin concealers help balance uneven tones and cover
            imperfections. Semi-matte or creamy textures work best for all-day
            wear.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Medium Coverage, Matte)</span>
            <span style={typeStyle}>Cream (Buildable Coverage)</span>
            <span style={typeStyle}>
              Color Correcting (Neutralizing Redness)
            </span>
          </div>
        </div>
      </div>

      {/* Dark Skin Concealer */}
      <div style={sectionContainer}>
        <img src={cdark} alt="Dark Concealer" style={imgStyle} />
        <div style={textStyle}>
          <h2>Dark Skin</h2>
          <p>
            Dark/deep skin concealers need rich, pigmented formulas for full
            coverage. Satin or matte finishes help maintain vibrancy and even
            out tone.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Liquid (Full Coverage, Satin/Matte)</span>
            <span style={typeStyle}>Cream (Buildable Coverage)</span>
            <span style={typeStyle}>Stick (Targeted Coverage)</span>
          </div>
        </div>
      </div>

      {/* Learn More Button */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          paddingBottom: "60px",
        }}
      >
        <a
          href="https://www.maybelline.com/makeup-tips/face/concealer"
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
            Learn More About Concealer →
          </button>
        </a>
      </div>
    </div>
  );
}
