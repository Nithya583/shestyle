import React from "react";
import { useNavigate } from "react-router-dom";

import lipstick1 from "./assets/lipstick1.png";
import lipstick2 from "./assets/lipstick2.png";
import lipstick3 from "./assets/lipstick3.png";
import knowlipstick from "./assets/knowlipstick.png";

export default function LipstickPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    flexWrap: "wrap",
    marginBottom: "50px",
  };

  const textStyle = {
    flex: "1",
    minWidth: "280px",
    color: "#5a2d2d",
    lineHeight: "1.6",
  };

  const imgStyle = {
    flex: "1",
    minWidth: "280px",
    width: "100%",
    maxWidth: "350px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  const extraContentStyle = {
    backgroundColor: "#fde2e4",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
    marginBottom: "50px",
    color: "#5a2d2d",
    lineHeight: "1.6",
  };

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
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/lip-makeup")}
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
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Lipstick</h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <img src={lipstick1} alt="Lipstick 1" style={imgStyle} />
        <div style={textStyle}>
          <h3>What is Lipstick?</h3>
          <p>
            Lipstick is a cosmetic product that adds color, texture, and
            protection to the lips. It enhances your overall look, highlights
            facial features, and can complement your makeup style.
          </p>
          <p>Lipsticks come in multiple finishes:</p>
          <ul>
            <li>
              <strong>Matte:</strong> Bold, long-lasting color with no shine.
            </li>
            <li>
              <strong>Cream:</strong> Smooth, moisturizing, moderate shine.
            </li>
            <li>
              <strong>Gloss:</strong> Shiny, sheer, adds volume to lips.
            </li>
            <li>
              <strong>Satin:</strong> Balanced color with subtle sheen.
            </li>
          </ul>
        </div>
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <img src={lipstick2} alt="Lipstick 2" style={imgStyle} />
        <div style={textStyle}>
          <h3>Choosing the Right Lipstick Shade</h3>
          <p>
            Selecting the right lipstick depends on your skin tone, occasion,
            and personal style. Test the shade on your lips in natural light to
            ensure a perfect match.
          </p>
          <ul>
            <li>
              <strong>Light Skin Tone:</strong> Soft pinks, corals, and peach
              shades.
            </li>
            <li>
              <strong>Medium Skin Tone:</strong> Mauves, berries, and warm reds.
            </li>
            <li>
              <strong>Dark Skin Tone:</strong> Deep reds, plums, and rich
              browns.
            </li>
            <li>
              <strong>Neutral Skin Tone:</strong> Universal shades like nude,
              rose, and classic red.
            </li>
          </ul>
        </div>
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <img src={lipstick3} alt="Lipstick 3" style={imgStyle} />
        <div style={textStyle}>
          <h3>Know Your Lipstick</h3>
          <p>
            Modern lipsticks include nourishing ingredients such as vitamins and
            oils to protect your lips and improve comfort during wear.
          </p>
          <ul>
            <li>Vitamin E or C – Hydrates and protects lips</li>
            <li>SPF – Shields lips from sun damage</li>
            <li>Long-lasting pigments – Maintain color throughout the day</li>
            <li>Moisturizing formula – Prevents dryness and cracking</li>
          </ul>
        </div>
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <img src={knowlipstick} alt="Know Lipstick" style={imgStyle} />
        <div style={textStyle}>
          <h3>Tips for Applying Lipstick</h3>
          <ul style={{ lineHeight: "1.6" }}>
            <li>Exfoliate lips to remove dead skin for smooth application.</li>
            <li>Use a lip liner to define edges and prevent feathering.</li>
            <li>
              Apply with a brush for precision or directly from the bullet for
              bold color.
            </li>
            <li>Blot and layer to increase longevity.</li>
            <li>
              Choose finishes according to occasion: matte for events,
              cream/gloss for casual looks.
            </li>
          </ul>
        </div>
      </div>

      {/* Extra Content Section */}
      <div style={extraContentStyle}>
        <h3>Fun Facts About Lipsticks</h3>
        <ul>
          <li>
            The first lipsticks were made from crushed gemstones in Ancient
            Egypt.
          </li>
          <li>
            Red lipstick was a symbol of power and femininity in the 1920s.
          </li>
          <li>
            Modern lipsticks often contain hydrating ingredients like shea
            butter or jojoba oil.
          </li>
          <li>
            Matte lipsticks have become extremely popular for long-lasting
            looks.
          </li>
        </ul>
      </div>

      {/* Explore Lipstick Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => navigate("/explore-lipstick-shades")}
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
          Explore Lipstick Shades
        </button>
      </div>
    </div>
  );
}
