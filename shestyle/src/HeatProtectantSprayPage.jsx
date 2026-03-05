import React from "react";
import { useNavigate } from "react-router-dom";

import normalheat from "./assets/normalheat.png";
import thinheat from "./assets/thinheat.png";
import thickheat from "./assets/thickheat.png"
import curlyheat from "./assets/curelyheat.png";


export default function HeatProtectantPage() {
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
      img: normalheat,
      usedFor:
        "Protects hair from heat damage caused by styling tools like straighteners, curling irons, and blow dryers.",
      apply:
        "Spray evenly on damp hair before blow-drying or styling with heat tools.",
      brands: "Thermal Shield Spray, Everyday Heat Guard",
    },
    {
      title: "Thin Hair",
      img: thinheat,
      usedFor:
        "Lightweight heat protection that prevents hair breakage while maintaining natural volume.",
      apply: "Use a light spray on mid-lengths and ends before styling tools.",
      brands: "Light Thermal Protect Spray, Volume Heat Shield",
    },
    {
      title: "Thick Hair",
      img: thickheat,
      usedFor:
        "Provides strong heat protection and smoothness for dense or coarse hair.",
      apply:
        "Spray generously through the hair and comb for even distribution before styling.",
      brands: "Intense Heat Defense Spray, Smooth Protect Spray",
    },
    {
      title: "Curly Hair",
      img: curlyheat,
      usedFor:
        "Protects curls from heat damage while maintaining curl definition and moisture.",
      apply:
        "Spray lightly on damp curls before diffusing or using styling tools.",
      brands: "Curl Guard Heat Spray, Moisture Lock Heat Shield",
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
          Heat Protectant Spray Guide
        </h2>
      </div>

      {/* What is Heat Protectant */}
      <div
        style={{ marginBottom: "50px", color: "#5a2d2d", lineHeight: "1.7" }}
      >
        <h3>What is Heat Protectant Spray?</h3>
        <p>
          Heat protectant spray is a hair product designed to protect hair from
          damage caused by heat styling tools such as straighteners, curling
          irons, and blow dryers.
        </p>
        <p>
          It forms a protective layer on the hair, reducing moisture loss,
          preventing breakage, and keeping hair smooth and shiny.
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
            marginBottom: "5px",
          }}
        >
          <h3
            style={{ color: "#5a2d2d", fontSize: "22px", fontWeight: "250px" }}
          >
            {type.title}
          </h3>

          <img
            src={type.img}
            alt={`${type.title} Heat Protectant`}
            style={imgStyle}
          />

          <div
            style={{
              textAlign: "centre",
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
              <strong>Suggested Products:</strong> {type.brands}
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
        <h3>Avoid Common Mistakes While Using Heat Protectant</h3>
        <ul>
          <li>Do not apply heat styling tools without heat protection.</li>
          <li>Spray evenly to cover all hair sections.</li>
          <li>Do not overspray as it may make hair heavy.</li>
          <li>Allow the spray to dry slightly before using heat tools.</li>
          <li>Always choose a protectant suitable for your hair type.</li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() =>
            alert("Explore more about heat protectants coming soon! 💇‍♀️")
          }
        >
          Explore Heat Protectants
        </button>
      </div>
    </div>
  );
}
