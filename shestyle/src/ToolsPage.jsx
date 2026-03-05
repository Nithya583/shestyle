// ToolsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import faceToolsImg from "./assets/facetools.png";
import hairToolsImg from "./assets/hairtools.png";
import eyeToolsImg from "./assets/eyetools.png";

export default function ToolsPage() {
  const navigate = useNavigate();

  const tools = [
    { name: "Face Tools", img: faceToolsImg, route: "/facetools" },
    { name: "Hair Tools", img: hairToolsImg, route: "/hairtools" },
    { name: "Eye Tools", img: eyeToolsImg, route: "/eyetools" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "linear-gradient(to bottom, #ff9cd6, #c47aff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        overflowY: "auto",
        padding: "20px 0",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "380px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "56px",
            marginBottom: "8px",
          }}
        >
          <button
            onClick={() => navigate("/makeup")}
            style={{
              background: "linear-gradient(135deg, #ff69b4, #c47aff)",
              border: "none",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              color: "white",
              fontSize: "22px",
              boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
              marginRight: "10px",
              cursor: "pointer",
            }}
          >
            ←
          </button>

          <h1
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "22px",
            }}
          >
            Learn About Tools
          </h1>
        </div>

        {tools.map((tool) => (
          <div
            key={tool.name}
            style={{
              width: "40%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => navigate(tool.route)}
          >
            <div
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            >
              <img
                src={tool.img}
                alt={tool.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <span
              style={{
                marginTop: "8px",
                fontFamily: "'Kaushan Script', cursive",
                fontSize: "20px",
                color: "white",
                fontWeight: "bold",
              }}
            >
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
