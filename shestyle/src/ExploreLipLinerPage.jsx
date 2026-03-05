import React from "react";
import { useNavigate } from "react-router-dom";

import liner1 from "./assets/liner1.png";
import liner2 from "./assets/liner2.png";
import liner3 from "./assets/liner3.png";
import knowliner from "./assets/knowliner.png";

export default function ExploreLipLinerPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px",
  };

  const textStyle = {
    flex: "1",
    minWidth: "250px",
    color: "#7a1c4b",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "280px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(122, 28, 75, 0.3)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        padding: "20px 16px",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}
      >
        <button
          onClick={() => navigate("/lip-liner")}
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
          Explore Lip Liner Shades
        </h2>
      </div>

      {/* Light Skin Tone */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Light Skin Tone</h2>
          <p>
            Choose soft nude or pink shades for a natural enhancement. Light
            shades help define lips without overpowering your natural
            complexion. Layer lightly for a delicate finish.
          </p>
        </div>
        <img src={liner1} alt="Light Skin Tone Lip Liner" style={imgStyle} />
      </div>

      {/* Medium Skin Tone */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Medium Skin Tone</h2>
          <p>
            Warm nude, mauve, or soft berry tones work best. These shades
            enhance your lips naturally while complementing medium skin tones.
            Perfect for everyday wear or layering with lipstick.
          </p>
        </div>
        <img src={liner2} alt="Medium Skin Tone Lip Liner" style={imgStyle} />
      </div>

      {/* Dark Skin Tone */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Dark Skin Tone</h2>
          <p>
            Rich reds, deep berries, and chocolate tones add elegance and
            definition. Dark shades provide a bold statement while blending
            beautifully with your natural lip color.
          </p>
        </div>
        <img src={liner3} alt="Dark Skin Tone Lip Liner" style={imgStyle} />
      </div>

      {/* Normal / Versatile */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Normal / Versatile</h2>
          <p>
            Transparent or soft nude liners work well for any skin tone. These
            can be layered with any lipstick to prevent feathering and provide a
            clean outline for a polished look.
          </p>
        </div>
        <img src={knowliner} alt="Versatile Lip Liner" style={imgStyle} />
      </div>

      {/* Tips Section */}
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ color: "#7a1c4b" }}>Tips for Using Lip Liners</h3>
        <ul style={{ color: "#7a1c4b", lineHeight: "1.6" }}>
          <li>Sharpen your pencil before application for precision.</li>
          <li>Outline the lips starting from the corners and move inward.</li>
          <li>
            Choose a shade slightly darker than your lipstick for contouring.
          </li>
          <li>
            Use transparent liners for layering without changing base color.
          </li>
          <li>Always blend gently to avoid harsh edges.</li>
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
          onClick={() => alert("Learn more about lip liner techniques!")}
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
