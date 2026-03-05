import React from "react";
import { useNavigate } from "react-router-dom";

import thingel from "./assets/thingel.png";
import thickgel from "./assets/thickgel.png";
import curlgel from "./assets/curlgel.png";
import normalgel from "./assets/normalgel.png";

function HairGelPage() {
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
    border: "none",
  };

  const gelTypes = [
    {
      id: 1,
      title: "Thin Hair Gel",
      img: thingel,
      usedFor:
        "Provides light hold and volume without weighing down thin or fine hair.",
      apply:
        "Take a small amount and apply evenly through damp hair. Style gently for natural volume.",
      brands: "Light Hold Styling Gel, Volume Boost Gel",
    },
    {
      id: 2,
      title: "Thick Hair Gel",
      img: thickgel,
      usedFor:
        "Provides strong hold and control for thick or heavy hair, keeping styles in place for long hours.",
      apply:
        "Apply a moderate amount to damp hair and distribute evenly before styling.",
      brands: "Strong Hold Control Gel, Ultimate Fix Gel",
    },
    {
      id: 3,
      title: "Curl Hair Gel",
      img: curlgel,
      usedFor:
        "Enhances natural curls, reduces frizz, and keeps curls defined and bouncy.",
      apply:
        "Apply to damp curly hair, scrunch curls gently, and allow to air dry or diffuse.",
      brands: "Curl Define Gel, Bounce Curl Styling Gel",
    },
    {
      id: 4,
      title: "Normal Hair Gel",
      img: normalgel,
      usedFor:
        "Provides medium hold and shine for everyday hairstyles without stiffness.",
      apply: "Apply a small amount to damp or dry hair and style as desired.",
      brands: "Classic Styling Gel, Everyday Hold Gel",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
        }}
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

        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Hair Gel Guide</h2>
      </div>

      {/* What is Hair Gel */}
      <div
        style={{
          marginBottom: "50px",
          color: "#5a2d2d",
          lineHeight: "1.7",
          maxWidth: "800px",
        }}
      >
        <h3>What is Hair Gel?</h3>

        <p>
          Hair gel is a styling product used to hold hair in place and create
          different hairstyles. It provides shine, structure, and long-lasting
          hold.
        </p>

        <p>
          Hair gel can be used to define curls, create sleek looks, or add
          texture depending on the hair type and the gel formula used.
        </p>
      </div>

      {/* Gel Types */}
      {gelTypes.map((type) => (
        <div
          key={type.id}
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
              <strong>Suggested Gels:</strong> {type.brands}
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
          maxWidth: "800px",
        }}
      >
        <h3>Avoid Common Mistakes While Applying Hair Gel</h3>

        <ul>
          <li>Using too much gel can make hair stiff and crunchy.</li>
          <li>Apply gel evenly to avoid clumps.</li>
          <li>Use gel on damp hair for better styling.</li>
          <li>Choose gel strength according to your hair type.</li>
          <li>Wash hair regularly to avoid product buildup.</li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() => alert("Explore more hair gel styles coming soon 💇‍♀️")}
        >
          Explore Hair Gels
        </button>
      </div>
    </div>
  );
}

export default HairGelPage;
