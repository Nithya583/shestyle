import React from "react";
import { useNavigate } from "react-router-dom";

import concealer1 from "./assets/concealer1.png";
import concealer2 from "./assets/concealer2.png";
import knowconcealer from "./assets/knowconcealer.png";

export default function ConcealerPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "90vh",
        overflowY: "auto",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        padding: "30px 20px",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/face-makeup")}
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
            fontWeight: "bold",
            color: "white",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <span style={{ fontWeight: "700", fontSize: "30px", color: "#5a2d2d" }}>
          Concealer
        </span>
      </div>

      {/* Section 1 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 1: What is a Concealer?
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            A concealer is a cosmetic product used to mask dark circles,
            blemishes, redness, and other skin imperfections. It creates a
            smooth and even skin tone, complementing your foundation for a
            flawless makeup look.
          </p>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
            Concealers come in various forms including liquid, cream, stick, or
            pencil, and in different shades to match or correct your skin tone.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={concealer1}
            alt="Concealer 1"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Section 2 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 2: Types of Concealer
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            There are several types of concealers for different needs:
            <br />
            <strong>Liquid Concealer:</strong> Lightweight, best for under eyes
            and light coverage.
            <br />
            <strong>Cream Concealer:</strong> Medium to full coverage, ideal for
            blemishes and redness.
            <br />
            <strong>Stick Concealer:</strong> Thick texture, good for spot
            correcting.
            <br />
            <strong>Color Correcting Concealer:</strong> Neutralizes specific
            tones like redness or dark circles.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={concealer2}
            alt="Concealer 2"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Section 3 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 3: How to Apply Concealer
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            <strong>Under Eyes:</strong> Apply in a triangle shape to brighten
            the area.
            <br />
            <strong>On Blemishes:</strong> Dab directly on spots and blend
            gently.
            <br />
            <strong>On Redness:</strong> Use color-correcting concealer before
            foundation.
            <br />
            <strong>Blend Well:</strong> Use a sponge or brush for seamless
            finish.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={knowconcealer}
            alt="Know Concealer"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Explore Concealer Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => navigate("/explore-concealer")}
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
          Explore Concealer for Your Skin Tone
        </button>
      </div>
    </div>
  );
}
