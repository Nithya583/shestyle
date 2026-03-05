// HairToolsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

import hairdryer from "./assets/hairdryer.png";
import roundbrush from "./assets/roundbrush.png";
import straightener from "./assets/straightener.png";
import curlingiron from "./assets/curlingiron.png";
import comb from "./assets/comb.png";
import hairspray from "./assets/hairspray.png";

export default function HairToolsPage() {
  const navigate = useNavigate();

  const sectionStyle = {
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
          Hair Tools
        </h2>
      </div>

      {/* Hair Dryer */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Hair Dryer</h2>
        <p style={textStyle}>
          A hair dryer is an essential tool for quick drying and styling. It
          helps add volume, reduce frizz, and create bouncy blowouts when used
          with the right technique.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Use medium heat to protect hair from damage.</li>
          <li>Dry from root to tip for smoother results.</li>
          <li>Pair with a round brush for salon-like blowouts.</li>
        </ul>
        <img src={hairdryer} alt="Hair Dryer" style={imgStyle} />
      </div>

      {/* Round Brush */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Round Brush</h2>
        <p style={textStyle}>
          A round brush is used to add volume, curl, and smoothness while
          blow-drying. The size of the brush affects the curl—larger barrels
          create soft waves, while smaller ones add tighter curls.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Perfect for achieving a bouncy blowout.</li>
          <li>Helps control frizz and flyaways.</li>
          <li>Works best with a hair dryer for shaping hair.</li>
        </ul>
        <img src={roundbrush} alt="Round Brush" style={imgStyle} />
      </div>

      {/* Straightener */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>
          Hair Straightener
        </h2>
        <p style={textStyle}>
          A hair straightener is ideal for creating sleek, smooth hairstyles. It
          can also be used for soft curls and waves when angled properly.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Use heat protectant spray before styling.</li>
          <li>Work in small sections for best results.</li>
          <li>Adjust heat based on your hair type.</li>
        </ul>
        <img src={straightener} alt="Straightener" style={imgStyle} />
      </div>

      {/* Curling Iron */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Curling Iron</h2>
        <p style={textStyle}>
          A curling iron helps create defined curls or loose waves depending on
          the barrel size. It’s perfect for adding texture and volume to hair.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Smaller barrels = tighter curls.</li>
          <li>Larger barrels = loose waves.</li>
          <li>Wrap hair away from the face for a flattering look.</li>
        </ul>
        <img src={curlingiron} alt="Curling Iron" style={imgStyle} />
      </div>

      {/* Hair Comb */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Hair Comb</h2>
        <p style={textStyle}>
          A hair comb is a basic styling tool used for detangling, parting, and
          smoothing hair. Different types of combs serve different purposes.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Wide-tooth combs help detangle wet hair safely.</li>
          <li>Fine-tooth combs create precise parts and smooth styles.</li>
          <li>Comb gently from ends to roots to avoid breakage.</li>
        </ul>
        <img src={comb} alt="Hair Comb" style={imgStyle} />
      </div>

      {/* Hair Spray */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "12px" }}>Hair Spray</h2>
        <p style={textStyle}>
          Hair spray is used to set hairstyles, reduce frizz, and maintain
          long-lasting hold. It comes in different strengths depending on your
          styling needs.
        </p>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Light hold for natural styles.</li>
          <li>Medium hold for soft curls and waves.</li>
          <li>Strong hold for structured styles and updos.</li>
        </ul>
        <img src={hairspray} alt="Hair Spray" style={imgStyle} />
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <button
          onClick={() => navigate("/hairtools/explore")}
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
          Explore Hair Styling Tips →
        </button>
      </div>
    </div>
  );
}
