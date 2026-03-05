import React from "react";
import { useNavigate } from "react-router-dom";

import compact1 from "./assets/compact1.png";
import compact2 from "./assets/compact2.png";
import compact3 from "./assets/compact3.png";
import knowcompact from "./assets/knowcompact.png";

export default function CompactPowderPage() {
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
    color: "#5a2d2d",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  return (
    <div
      style={{
        height: "100%",
        maxHeight: "100vh",
        overflowY: "scroll",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        padding: "30px 20px",
        boxSizing: "border-box",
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
            color: "white",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Compact Powder</h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Compact Powder?</h3>
          <p>
            Compact powder is a pressed powder used to set foundation, control
            shine, and give a smooth, matte finish. Perfect for touch-ups
            throughout the day, it ensures your makeup stays fresh and lasts
            longer. It also provides light coverage and evens out skin tone.
          </p>
        </div>
        <img src={compact1} alt="Compact 1" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Types of Compact Powder</h3>
          <ul>
            <li>
              <strong>Translucent:</strong> Clear powder that sets makeup
              without changing your base color.
            </li>
            <li>
              <strong>Tinted:</strong> Offers light coverage and evens skin
              tone.
            </li>
            <li>
              <strong>Matte:</strong> Controls oil and shine, ideal for oily
              skin.
            </li>
            <li>
              <strong>Glowy / Illuminating:</strong> Adds a subtle radiance for
              dry or dull skin.
            </li>
            <li>
              <strong>Pressed Powder with SPF:</strong> Protects skin from sun
              damage while setting makeup.
            </li>
          </ul>
        </div>
        <img src={compact2} alt="Compact 2" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Choosing the Right Shade</h3>
          <p>
            Always select a compact powder that closely matches your skin tone
            or is slightly lighter to brighten your complexion. Test on your
            jawline or cheek in natural daylight for the most accurate result.
          </p>
          <ul>
            <li>
              <strong>Fair Skin:</strong> Go for light shades with neutral or
              pink undertones.
            </li>
            <li>
              <strong>Medium Skin:</strong> Warm beige or honey shades work
              well.
            </li>
            <li>
              <strong>Deep Skin:</strong> Rich, caramel, or cocoa shades give a
              natural finish.
            </li>
          </ul>
        </div>
        <img src={compact3} alt="Compact 3" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Know Your Compact Powder</h3>
          <p>
            Modern compact powders often include SPF, oil-absorbing agents,
            moisturizers, and anti-aging ingredients. Pick one suitable for your
            skin type—oily, dry, or combination.
          </p>
          <ul>
            <li>Oily Skin: Matte or oil-control powders</li>
            <li>Dry Skin: Hydrating, luminous powders</li>
            <li>
              Combination Skin: Lightweight powders that balance oil and
              moisture
            </li>
          </ul>
        </div>
        <img src={knowcompact} alt="Know Compact" style={imgStyle} />
      </div>

      {/* Section 5 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Tips for Applying Compact Powder</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Use a fluffy brush or sponge for even application.</li>
          <li>Apply in light layers to avoid cakiness.</li>
          <li>Focus on T-zone or areas prone to oiliness.</li>
          <li>Set foundation lightly with powder for a natural finish.</li>
          <li>Reapply during the day for touch-ups if needed.</li>
        </ul>
      </div>

      {/* Section 6 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Common Mistakes to Avoid</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Using a shade too light or too dark</li>
          <li>Applying too much powder at once</li>
          <li>Ignoring dry patches on the skin</li>
          <li>Not blending edges near jawline and hairline</li>
          <li>Using the wrong type of powder for your skin type</li>
        </ul>
      </div>

      {/* Learn More Button */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <a
          href="https://www.maybelline.com/makeup-tips/face/compact-powder"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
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
            Learn More About Compact Powder →
          </button>
        </a>
      </div>
    </div>
  );
}
