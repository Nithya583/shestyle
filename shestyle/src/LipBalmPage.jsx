import React from "react";
import { useNavigate } from "react-router-dom";

import balm1 from "./assets/balm1.png";
import balm2 from "./assets/balm2.png";
import balm3 from "./assets/balm3.png";
import knowbalm from "./assets/knowbalm.png";
import knowbalm1 from "./assets/knowbalm1.png";

export default function LipBalmPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "50px",
  };

  const textStyle = {
    flex: "1",
    minWidth: "250px",
    color: "#7a1c4b",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(122, 28, 75, 0.3)",
  };

  return (
    <div
      style={{
        height: "100%",
        maxHeight: "100vh",
        overflowY: "scroll",
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/lip-makeup")}
          style={{
            background: "#d63384",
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
            boxShadow: "0 3px 6px rgba(214, 51, 132, 0.4)",
            marginRight: "12px",
          }}
        >
          ←
        </button>

        <h2
          style={{
            color: "#7a1c4b",
            fontWeight: "700",
            fontSize: "28px",
          }}
        >
          Lip Balm
        </h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>What is Lip Balm?</h2>
          <p>
            Lip balm is a skincare product used to moisturize, protect, and heal
            dry or chapped lips. It forms a protective layer that locks in
            moisture and keeps lips soft and smooth.
          </p>
        </div>
        <img src={balm1} alt="Lip Balm" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Types of Lip Balm</h2>
          <ul>
            <li>
              <strong>Hydrating Balm:</strong> For dry and cracked lips
            </li>
            <li>
              <strong>Tinted Balm:</strong> Adds light color + moisture
            </li>
            <li>
              <strong>SPF Lip Balm:</strong> Protects lips from sun damage
            </li>
            <li>
              <strong>Overnight Balm:</strong> Repairs lips while sleeping
            </li>
          </ul>
        </div>
        <img src={balm2} alt="Lip Balm Types" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Choosing the Right Lip Balm</h2>
          <p>Select lip balm based on your lip condition:</p>
          <ul>
            <li>
              <strong>Very Dry Lips:</strong> Shea butter, beeswax, ceramides
            </li>
            <li>
              <strong>Pigmented Lips:</strong> Vitamin C, almond oil
            </li>
            <li>
              <strong>Sensitive Lips:</strong> Fragrance-free formulas
            </li>
          </ul>
          <p>Apply regularly for best results.</p>
        </div>
        <img src={balm3} alt="Choosing Lip Balm" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Know Your Lip Balm</h2>
          <p>
            Modern lip balms include nourishing ingredients that improve lip
            health over time:
          </p>
          <ul>
            <li>Shea Butter & Cocoa Butter – Deep hydration</li>
            <li>SPF – Sun protection</li>
            <li>Vitamin E – Repairs damaged lips</li>
          </ul>
        </div>
        <img src={knowbalm} alt="Know Lip Balm" style={imgStyle} />
      </div>

      {/* Section 5 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Why Lip Balm is Important</h2>
          <p>
            Lips do not have oil glands, which makes them more prone to dryness.
            Lip balm helps seal moisture, prevents cracking, and keeps lips
            healthy and soft throughout the day.
          </p>
          <ul>
            <li>Prevents dryness and peeling</li>
            <li>Acts as a base for lip makeup</li>
            <li>Protects lips from weather damage</li>
          </ul>
        </div>
        <img src={knowbalm1} alt="Lip Balm Benefits" style={imgStyle} />
      </div>

      {/* Tips */}
      <div style={{ marginBottom: "50px" }}>
        <h3 style={{ color: "#7a1c4b" }}>Tips for Using Lip Balm</h3>
        <ul style={{ color: "#7a1c4b", lineHeight: "1.6" }}>
          <li>Apply lip balm before lipstick for smooth finish</li>
          <li>Use SPF lip balm during daytime</li>
          <li>Apply a thick layer at night for repair</li>
          <li>Reapply after eating or drinking</li>
        </ul>
      </div>

      {/* Mistakes */}
      <div style={{ marginBottom: "50px" }}>
        <h3 style={{ color: "#7a1c4b" }}>Common Mistakes to Avoid</h3>
        <ul style={{ color: "#7a1c4b", lineHeight: "1.6" }}>
          <li>Over-licking lips</li>
          <li>Skipping lip balm before makeup</li>
          <li>Using expired products</li>
          <li>Ignoring SPF protection</li>
        </ul>
      </div>
      {/* Learn More Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => alert("You can add more detailed content here!")}
          style={{
            background: "#d63384",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 3px 6px rgba(214, 51, 132, 0.4)",
            transition: "transform 0.3s, box-shadow 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 6px 12px rgba(214, 51, 132, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 3px 6px rgba(214, 51, 132, 0.4)";
          }}
        >
          Learn More
        </button>
      </div>
    </div>
  );
}
