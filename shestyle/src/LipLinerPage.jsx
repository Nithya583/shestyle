import React from "react";
import { useNavigate } from "react-router-dom";

import lipliner1 from "./assets/lipliner1.png";
import lipliner2 from "./assets/lipliner2.png";
import lipliner3 from "./assets/lipliner3.png";
import knowlipliner from "./assets/knowlipliner.png";

export default function LipLinerPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px", // reduced from 50px
  };

  const textStyle = {
    flex: "1",
    minWidth: "250px",
    color: "#7a1c4b",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "280px", // slightly smaller for spacing
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(122, 28, 75, 0.3)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        padding: "20px 16px", // reduced padding top/bottom
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}
      >
        <button
          onClick={() => navigate("/lip-makeup")}
          style={{
            background: "#d63384",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "22px",
            color: "white",
            boxShadow: "0 3px 6px rgba(214, 51, 132, 0.4)",
            marginRight: "10px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#7a1c4b", fontWeight: "700", fontSize: "26px" }}>
          Lip Liner
        </h2>
      </div>

      {/* Section 1 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>What is Lip Liner?</h2>
          <p>
            Lip liner is a cosmetic pencil used to define and shape lips. It
            prevents lipstick from feathering, enhances lip shape, and creates a
            more polished look. Choosing the right lip liner can make your
            lipstick last longer.
          </p>
        </div>
        <img src={lipliner1} alt="Lip Liner" style={imgStyle} />
      </div>

      {/* Section 2 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Types of Lip Liners</h2>
          <ul>
            <li>
              <strong>Pencil Liner:</strong> Classic and precise application
            </li>
            <li>
              <strong>Automatic/Retractable:</strong> No sharpening needed
            </li>
            <li>
              <strong>Gel or Cream Liner:</strong> Smooth, long-lasting finish
            </li>
            <li>
              <strong>Colored Liners:</strong> Available in shades matching
              popular lipsticks
            </li>
          </ul>
        </div>
        <img src={lipliner2} alt="Lip Liner Types" style={imgStyle} />
      </div>

      {/* Section 3 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Choosing the Right Lip Liner</h2>
          <p>Pick a lip liner based on your lipstick or the look you want:</p>
          <ul>
            <li>
              <strong>Matching Lipstick:</strong> Same shade for a seamless look
            </li>
            <li>
              <strong>Neutral Shade:</strong> For a natural everyday look
            </li>
            <li>
              <strong>Darker Shade:</strong> For contouring and fuller lips
            </li>
          </ul>
          <p>
            Always test the liner on your hand to see how it blends with your
            lipstick.
          </p>
        </div>
        <img src={lipliner3} alt="Choosing Lip Liner" style={imgStyle} />
      </div>

      {/* Section 4 */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Know Your Lip Liner</h2>
          <p>
            Modern lip liners include nourishing ingredients that protect lips
            and ensure long-lasting makeup:
          </p>
          <ul>
            <li>Vitamin E – Repairs and moisturizes lips</li>
            <li>Long-lasting pigments – Prevent feathering</li>
            <li>Soft texture – Smooth and easy application</li>
          </ul>
        </div>
        <img src={knowlipliner} alt="Know Lip Liner" style={imgStyle} />
      </div>

      {/* Explore Shades Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() => navigate("/explore-lipliner")}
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
          Explore Different Shades Lipliners
        </button>
      </div>
    </div>
  );
}
