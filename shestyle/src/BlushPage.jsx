import React from "react";
import { useNavigate } from "react-router-dom";

import blush1 from "./assets/blush1.png";
import blush2 from "./assets/blush2.png";
import blush3 from "./assets/blush3.png";
import knowblush from "./assets/knowblush.png";

export default function BlushPage() {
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
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" , fontSize :"28px"}}>Blush</h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>What is Blush?</h2>
          <p>
            Blush is a cosmetic product used to add a healthy, natural flush to
            the cheeks. It enhances facial features, brightens the complexion,
            and adds a youthful glow. Blush comes in powder, cream, or gel
            forms.
          </p>
        </div>
        <img src={blush1} alt="Blush 1" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Types of Blush</h2>
          <ul>
            <li>
              <strong>Powder Blush:</strong> Easy to apply and blend, ideal for
              normal to oily skin.
            </li>
            <li>
              <strong>Cream Blush:</strong> Hydrating, perfect for dry skin and
              dewy looks.
            </li>
            <li>
              <strong>Gel / Liquid Blush:</strong> Lightweight, long-lasting,
              and gives a natural flush.
            </li>
            <li>
              <strong>Pressed vs Loose:</strong> Pressed blush is compact and
              travel-friendly; loose blush offers buildable intensity.
            </li>
          </ul>
        </div>
        <img src={blush2} alt="Blush 2" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Choosing the Right Shade</h2>
          <p>The ideal blush shade complements your skin tone and undertone:</p>
          <ul>
            <li>
              <strong>Fair Skin:</strong> Light pinks, peaches, soft corals
            </li>
            <li>
              <strong>Medium Skin:</strong> Rose, mauve, warm apricot
            </li>
            <li>
              <strong>Deep Skin:</strong> Rich berry, brick red, deep coral
            </li>
          </ul>
          <p>
            Always blend well and start with a small amount, building up if
            needed.
          </p>
        </div>
        <img src={blush3} alt="Blush 3" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Know Your Blush</h2>
          <p>
            Modern blushes may include ingredients like SPF, hydration, or
            long-lasting formulas. Choose according to skin type and desired
            finish:
          </p>
          <ul>
            <li>Matte: For natural, non-shiny finish</li>
            <li>Dewy / Luminous: Adds glow, perfect for dry or dull skin</li>
            <li>Long-wear: Stays throughout the day without reapplication</li>
          </ul>
        </div>
        <img src={knowblush} alt="Know Blush" style={imgStyle} />
      </div>

      {/* Section 5 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Tips for Applying Blush</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Smile and apply blush to the apples of your cheeks.</li>
          <li>Blend upwards towards the temples for a natural lift.</li>
          <li>Use a light hand; layering is better than over-applying.</li>
          <li>Choose brushes or sponges suitable for the blush formula.</li>
          <li>
            For cream blush, apply with fingers or a damp sponge for seamless
            finish.
          </li>
        </ul>
      </div>

      {/* Section 6 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Common Mistakes to Avoid</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Applying too much product at once</li>
          <li>Choosing a shade that clashes with your skin tone</li>
          <li>Not blending edges, leaving harsh lines</li>
          <li>Applying only on the cheekbones for every face shape</li>
          <li>Ignoring undertone and finish of other makeup products</li>
        </ul>
      </div>

      {/* Learn More Button */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <a
          href="https://www.maybelline.com/makeup-tips/face/blush"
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
            Learn More About Blush →
          </button>
        </a>
      </div>
    </div>
  );
}
