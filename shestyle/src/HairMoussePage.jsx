import React from "react";
import { useNavigate } from "react-router-dom";

import normalmousse from "./assets/normalmousse.png";
import thinmousse from "./assets/thinmousse.png";
import thickmousse from "./assets/thickmousse.png";
import curlmousse from "./assets/curlmousse.png";

export default function HairMoussePage() {
  const navigate = useNavigate();

  const imgStyle = {
    flex: "1",
    minWidth: "280px",
    width: "100%",
    maxWidth: "350px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  const exploreBtn = {
    backgroundColor: "#5a2d2d",
    color: "white",
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "700",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  };

  const hairTypes = [
    {
      title: "Normal Hair",
      img: normalmousse,
      usedFor:
        "Adds light volume and soft hold to maintain natural hair movement without stiffness.",
      apply:
        "Apply a small amount on damp hair, distribute evenly and style using fingers or a blow dryer.",
      brands: "Soft Volume Mousse, Everyday Styling Foam",
    },
    {
      title: "Thin Hair",
      img: thinmousse,
      usedFor:
        "Boosts volume and body for fine hair, making it appear fuller and thicker.",
      apply:
        "Apply a golf-ball sized amount to damp hair and blow dry while lifting roots.",
      brands: "Volume Boost Mousse, Lift & Body Foam",
    },
    {
      title: "Thick Hair",
      img: thickmousse,
      usedFor:
        "Provides strong hold and better control for thick hair while maintaining softness.",
      apply:
        "Apply evenly from mid-lengths to ends and style using a blow dryer or diffuser.",
      brands: "Strong Hold Styling Mousse, Smooth Control Foam",
    },
    {
      title: "Curly Hair",
      img: curlmousse,
      usedFor:
        "Defines curls, reduces frizz, and enhances natural curl shape without crunchiness.",
      apply:
        "Scrunch mousse into damp curls and allow to air dry or diffuse for defined curls.",
      brands: "Curl Define Mousse, Bounce & Shine Foam",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {/* Back Arrow */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/hairstylingpage")}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            fontSize: "22px",
            color: "white",
            cursor: "pointer",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>
          Hair Mousse Guide
        </h2>
      </div>

      {/* What is Hair Mousse */}
      <div
        style={{ marginBottom: "50px", color: "#5a2d2d", lineHeight: "1.7" }}
      >
        <h3>What is Hair Mousse?</h3>
        <p>
          Hair mousse is a lightweight foam styling product that adds volume,
          hold, and texture to hair without making it stiff or sticky.
        </p>
        <p>
          It is especially useful for creating fuller hairstyles, defining
          curls, and improving hair structure while maintaining natural
          movement.
        </p>
      </div>

      {/* Hair Types */}
      {hairTypes.map((type, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "5px",
            marginBottom: "20px",
          }}
        >
          <h3 style={{ color: "#5a2d2d", fontSize: "22px" }}>{type.title}</h3>

          <img src={type.img} alt={type.title} style={imgStyle} />

          <div
            style={{
              textAlign: "center",
              color: "#5a2d2d",
              lineHeight: "1.7",
              maxWidth: "600px",
            }}
          >
            <p>
              <strong>Why Use:</strong> {type.usedFor}
            </p>
            <p>
              <strong>How to Apply:</strong> {type.apply}
            </p>
            <p>
              <strong>Suggested Mousses:</strong> {type.brands}
            </p>
          </div>
        </div>
      ))}

      {/* Mistakes */}
      <div
        style={{
          backgroundColor: "#fde2e4",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
          color: "#5a2d2d",
          lineHeight: "1.7",
          marginBottom: "30px",
        }}
      >
        <h3>Avoid Common Mistakes While Using Hair Mousse</h3>
        <ul>
          <li>Using too much mousse can make hair sticky or crunchy.</li>
          <li>Always apply mousse to damp hair for best results.</li>
          <li>Do not apply directly to the scalp.</li>
          <li>Distribute evenly using fingers or a wide-tooth comb.</li>
          <li>Use a diffuser for better curl definition.</li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() => alert("Explore more about hair mousse coming soon 💇‍♀️")}
        >
          Explore Hair Mousses
        </button>
      </div>
    </div>
  );
}
