import React from "react";
import { useNavigate } from "react-router-dom";
import foundation1 from "./assets/foundatin1.png";
import foundation2 from "./assets/foundation2.png";
import knowfoundation from "./assets/knowfoundation.png";

export default function FoundationPage() {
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
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Foundation</h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>What is Foundation?</h3>
          <p>
            Foundation is a cosmetic product used to create an even, uniform
            color to the complexion, cover imperfections, and provide a smooth
            base for other makeup products.
          </p>
          <p>
            It enhances your natural beauty while offering additional skin
            benefits like hydration, oil control, or sun protection. Foundation
            comes in multiple forms:
          </p>
          <ul>
            <li>
              <strong>Liquid:</strong> Hydrating, blendable, and works for most
              skin types.
            </li>
            <li>
              <strong>Powder:</strong> Matte finish, ideal for oily skin and
              touch-ups.
            </li>
            <li>
              <strong>Cream:</strong> Full coverage, rich texture, perfect for
              dry or mature skin.
            </li>
            <li>
              <strong>Stick:</strong> Convenient for on-the-go application and
              precise coverage.
            </li>
          </ul>
        </div>
        <img src={foundation1} alt="Foundation 1" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Choosing the Right Shade</h3>
          <p>
            The perfect foundation shade matches your face, neck, and skin
            undertone. Test on your jawline and blend toward the neck.
          </p>
          <ul>
            <li>
              <strong>Cool Undertones:</strong> Pink, red, or blue hues
            </li>
            <li>
              <strong>Warm Undertones:</strong> Yellow or golden hues
            </li>
            <li>
              <strong>Neutral Undertones:</strong> A mix of both, flexible for
              multiple shades
            </li>
          </ul>
          <p>
            Consider the lighting when testing shades; natural daylight is ideal
            for accurate results.
          </p>
        </div>
        <img src={foundation2} alt="Foundation 2" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h3>Know Your Foundation</h3>
          <p>
            Modern foundations can include SPF, moisturizing ingredients, and
            specific coverage formulas. They may be:
          </p>
          <ul>
            <li>
              <strong>Matte:</strong> Controls shine, ideal for oily skin.
            </li>
            <li>
              <strong>Dewy:</strong> Adds radiance, perfect for dry skin.
            </li>
            <li>
              <strong>Medium Coverage:</strong> Evens skin tone while looking
              natural.
            </li>
            <li>
              <strong>Full Coverage:</strong> Covers blemishes, scars, or
              discoloration.
            </li>
          </ul>
          <p>
            Always choose a formula suitable for your skin type to avoid
            clogging pores or causing dryness.
          </p>
        </div>
        <img src={knowfoundation} alt="Know Foundation" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Tips for Perfect Foundation Application</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Start with clean, moisturized skin.</li>
          <li>Use a primer to create a smooth canvas.</li>
          <li>
            Apply foundation using a brush, sponge, or fingers depending on the
            formula.
          </li>
          <li>
            Blend evenly into the skin, especially around the jawline and
            hairline.
          </li>
          <li>Set with powder if needed to avoid shine or creasing.</li>
        </ul>
      </div>

      {/* Section 5 */}
      <div style={{ marginBottom: "50px" }}>
        <h3>Common Mistakes to Avoid</h3>
        <ul style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <li>Choosing a shade too light or too dark</li>
          <li>Skipping moisturizer or primer</li>
          <li>Applying too much product at once</li>
          <li>Not blending into the neck and hairline</li>
          <li>Using the wrong formula for your skin type</li>
        </ul>
      </div>
      {/* Explore Foundation Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => navigate("/explore-foundation")}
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
          Explore Foundation for Your Skin Tone
        </button>
      </div>
    </div>
  );
}
