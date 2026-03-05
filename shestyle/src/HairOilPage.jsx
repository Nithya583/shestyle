import React from "react";
import { useNavigate } from "react-router-dom";

import hairfalloil from "./assets/hairfalloil.png";
import frizzyoil from "./assets/frizzyoil.png";
import dandrufoil from "./assets/dandruffoil.png";
import damageoil from "./assets/damageoil.png";

export default function HairOilPage() {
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

  const oilTypes = [
    {
      title: "Hair Fall Control Oil",
      img: hairfalloil,
      usedFor:
        "Strengthens hair roots, reduces hair fall, and promotes healthy hair growth.",
      apply:
        "Apply oil gently to the scalp and massage in circular motions for 5–10 minutes. Leave overnight or wash after 1 hour.",
      oils: "Castor Oil, Onion Oil, Bhringraj Oil",
    },
    {
      title: "Frizzy Hair Oil",
      img: frizzyoil,
      usedFor:
        "Smooths rough hair strands, controls frizz, and improves hair softness and shine.",
      apply:
        "Warm a small amount of oil and apply to mid-lengths and ends. Leave for 30 minutes before washing.",
      oils: "Argan Oil, Almond Oil, Coconut Oil",
    },
    {
      title: "Dandruff Treatment Oil",
      img: dandrufoil,
      usedFor:
        "Reduces dandruff, soothes itchy scalp, and keeps the scalp healthy and moisturized.",
      apply:
        "Massage oil into the scalp and leave for 1–2 hours before washing with mild shampoo.",
      oils: "Tea Tree Oil, Neem Oil, Coconut Oil",
    },
    {
      title: "Damaged Hair Repair Oil",
      img: damageoil,
      usedFor:
        "Repairs split ends, restores moisture, and strengthens damaged hair strands.",
      apply:
        "Apply oil to scalp and hair length, wrap with warm towel, and leave for 1 hour before washing.",
      oils: "Olive Oil, Avocado Oil, Coconut Oil",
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

        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Hair Oil Guide</h2>
      </div>

      {/* What is Hair Oil */}
      <div
        style={{ marginBottom: "50px", color: "#5a2d2d", lineHeight: "1.7" }}
      >
        <h3>What is Hair Oil?</h3>
        <p>
          Hair oil is a nourishing treatment used to strengthen hair roots,
          moisturize the scalp, and improve hair health. Regular oiling can
          reduce hair fall, repair damage, and make hair soft and shiny.
        </p>
      </div>

      {/* Oil Types */}
      {oilTypes.map((type, index) => (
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
              <strong>Recommended Oils:</strong> {type.oils}
            </p>
          </div>
        </div>
      ))}

      {/* Tips */}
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
        <h3>Hair Oiling Tips</h3>
        <ul>
          <li>Do not apply too much oil as it can make hair greasy.</li>
          <li>Massage gently to improve blood circulation.</li>
          <li>Warm oil slightly for better absorption.</li>
          <li>Wash hair properly after oiling.</li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() => alert("More hair oil tips coming soon 💆‍♀️")}
        >
          Explore Hair Oils
        </button>
      </div>
    </div>
  );
}
