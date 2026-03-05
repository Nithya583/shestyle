import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import stick1 from "./assets/stick1.png";
import stick2 from "./assets/stick2.png";
import stick3 from "./assets/stick3.png";
import knowstick from "./assets/knowstick.png";

export default function ExploreLipstickShadesPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove default margin/padding from body and html to avoid white borders
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
  }, []);

  const sectionContainer = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "20px",
    marginBottom: "60px",
    flexWrap: "wrap",
    width: "100%",
  };

  const textStyle = {
    flex: "1",
    minWidth: "280px",
    color: "#7a1c4b",
    lineHeight: "1.7",
    width: "100%",
  };

  const imgStyle = {
    flex: "1",
    minWidth: "280px",
    width: "100%",
    maxWidth: "350px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(122,28,75,0.2)",
  };

  const typeContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    marginTop: "10px",
    gap: "10px",
  };

  const typeStyle = {
    backgroundColor: "#ffd6e8",
    padding: "8px 14px",
    borderRadius: "20px",
    fontWeight: "600",
    fontSize: "16px",
    color: "#7a1c4b",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        overflowY: "auto",
        boxSizing: "border-box",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "50px" }}
      >
        <button
          onClick={() => navigate("/lipstick")}
          style={{
            background: "#7a1c4b",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
            marginRight: "15px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#7a1c4b", fontWeight: "700" }}>
          Explore Lipstick Shades
        </h2>
      </div>

      {/* Light Tone */}
      <div style={sectionContainer}>
        <img src={stick1} alt="Light Tone Lipstick" style={imgStyle} />
        <div style={textStyle}>
          <h2>Light Skin Tone</h2>
          <p>
            Soft pinks, corals, and nude shades complement fair/light skin
            beautifully. Choose creamy formulas for hydration and subtle shine.
            Perfect for daily wear or layering with gloss for a delicate look.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Soft Pink</span>
            <span style={typeStyle}>Coral Nude</span>
            <span style={typeStyle}>Light Peach</span>
          </div>
        </div>
      </div>

      {/* Medium Tone */}
      <div style={sectionContainer}>
        <img src={stick2} alt="Medium Tone Lipstick" style={imgStyle} />
        <div style={textStyle}>
          <h2>Medium Skin Tone</h2>
          <p>
            Warm reds, mauves, and berry shades enhance medium skin tones
            naturally. Semi-matte or satin finishes provide a polished look
            without overpowering your complexion.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Mauve</span>
            <span style={typeStyle}>Warm Red</span>
            <span style={typeStyle}>Soft Berry</span>
          </div>
        </div>
      </div>

      {/* Dark Tone */}
      <div style={sectionContainer}>
        <img src={stick3} alt="Dark Tone Lipstick" style={imgStyle} />
        <div style={textStyle}>
          <h2>Dark Skin Tone</h2>
          <p>
            Deep reds, burgundy, and chocolate shades give bold elegance to
            dark/deep skin. Richly pigmented formulas ensure long-lasting
            vibrancy. Matte or satin finishes prevent patchiness and highlight
            your natural beauty.
          </p>
          <div style={typeContainerStyle}>
            <span style={typeStyle}>Burgundy</span>
            <span style={typeStyle}>Chocolate Brown</span>
            <span style={typeStyle}>Deep Red</span>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div style={{ marginBottom: "40px", width: "100%" }}>
        <h3 style={{ color: "#7a1c4b" }}>Tips for Applying Lipstick</h3>
        <ul style={{ color: "#7a1c4b", lineHeight: "1.6" }}>
          <li>Exfoliate lips for a smooth surface before application.</li>
          <li>Use a lip liner to prevent feathering and define the shape.</li>
          <li>Apply from the center outward for even coverage.</li>
          <li>Layer with gloss or balm for hydration and shine.</li>
          <li>Choose formulas suitable for your skin tone for best results.</li>
        </ul>
      </div>

      {/* Know Your Lipstick */}
      <div style={sectionContainer}>
        <img src={knowstick} alt="Know Your Lipstick" style={imgStyle} />
        <div style={textStyle}>
          <h2>Know Your Lipstick</h2>
          <p>
            Modern lipsticks offer moisturizing ingredients, long-lasting
            pigments, and smooth textures to ensure vibrant and comfortable wear
            throughout the day.
          </p>
        </div>
      </div>
      {/* Learn More Button */}
      <a
        href="https://www.maybelline.com/lips/lipstick"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          margin: "40px auto",
          backgroundColor: "#7a1c4b",
          color: "white",
          padding: "14px 28px",
          fontSize: "16px",
          fontWeight: "700",
          borderRadius: "12px",
          textDecoration: "none",
          textAlign: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          cursor: "pointer",
        }}
      >
        Learn More
      </a>
    </div>
  );
}
