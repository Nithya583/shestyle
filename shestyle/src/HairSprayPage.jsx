import React from "react";
import { useNavigate } from "react-router-dom";

import thinspray from "./assets/thinspray.png";
import thickspray from "./assets/thickspray.png";
import curlspray from "./assets/curlspray.png";
import normalspray from "./assets/normalspray.png";

export default function HairSprayPage() {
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

  const sprayTypes = [
    {
      title: "Thin Hair Spray",
      img: thinspray,
      usedFor:
        "Provides light hold and volume without making thin or fine hair stiff or heavy.",
      apply:
        "Hold the spray 8–10 inches away and lightly mist over styled hair for flexible hold.",
      brands: "Light Hold Volume Spray, Airy Fix Hair Spray",
    },
    {
      title: "Thick Hair Spray",
      img: thickspray,
      usedFor:
        "Gives strong hold and keeps thick hairstyles in place for long hours.",
      apply:
        "Spray evenly over finished hairstyle to lock the style and control flyaways.",
      brands: "Strong Hold Fix Spray, Ultimate Control Hair Spray",
    },
    {
      title: "Curl Hair Spray",
      img: curlspray,
      usedFor:
        "Defines curls, reduces frizz, and helps curls stay bouncy and structured.",
      apply:
        "Spray lightly on curled hair and scrunch gently to maintain curl shape.",
      brands: "Curl Define Spray, Bounce Lock Hair Spray",
    },
    {
      title: "Normal Hair Spray",
      img: normalspray,
      usedFor:
        "Provides medium hold for everyday hairstyles while adding shine.",
      apply: "Spray lightly after styling to maintain shape without stiffness.",
      brands: "Classic Hold Spray, Everyday Styling Spray",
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
          Hair Spray Guide
        </h2>
      </div>

      {/* What is Hair Spray */}
      <div
        style={{ marginBottom: "50px", color: "#5a2d2d", lineHeight: "1.7" }}
      >
        <h3>What is Hair Spray?</h3>
        <p>
          Hair spray is a styling product used to hold hairstyles in place and
          protect them from humidity, wind, and movement.
        </p>
        <p>
          It helps maintain volume, structure, and shine while keeping hair
          styles neat and long-lasting.
        </p>
      </div>

      {/* Spray Types */}
      {sprayTypes.map((type, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            marginBottom: "40px",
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
              <strong>Suggested Sprays:</strong> {type.brands}
            </p>
          </div>
        </div>
      ))}

      {/* Common Mistakes */}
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
        <h3>Avoid Common Mistakes While Using Hair Spray</h3>

        <ul>
          <li>Spraying too close can make hair stiff or sticky.</li>
          <li>Using too much spray can make hair look unnatural.</li>
          <li>Always spray after styling, not before.</li>
          <li>Use the correct spray strength for your hair type.</li>
          <li>Wash hair regularly to prevent product buildup.</li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() => alert("Explore more hair spray styles coming soon 💇‍♀️")}
        >
          Explore Hair Sprays
        </button>
      </div>
    </div>
  );
}
