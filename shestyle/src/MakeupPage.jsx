import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import faceImg from "./assets/face.png";
import lipsImg from "./assets/lips.png";
import eyesImg from "./assets/eyes.png";
import hairImg from "./assets/hair.png";
import toolsImg from "./assets/tools.png";
import toneImg from "./assets/tone.png";

export default function MakeupPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const categories = [
    { name: "Face Makeup", img: faceImg },
    { name: "Lip Care", img: lipsImg },
    { name: "Eye Makeup", img: eyesImg },
    { name: "Hair Styling", img: hairImg },
    { name: "Tools", img: toolsImg },
    { name: "Discover Your Tone", img: toneImg },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "linear-gradient(to bottom, #ff9cd6, #c47aff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "380px",
          height: "100%",
          padding: "12px 16px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "56px",
            marginBottom: "8px",
          }}
        >
          <button
            onClick={() => navigate("/")}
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
            Choose a Category
          </h1>
        </div>

        {/* GRID */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
          }}
        >
          {categories.map((item) => (
            <div
              key={item.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => {
                if (item.name === "Face Makeup") {
                  navigate("/face-makeup");
                } else if (item.name === "Lip Care") {
                  navigate("/lip-makeup");
                } else if (item.name === "Eye Makeup") {
                  navigate("/eye-makeup");
                } else if (item.name === "Hair Styling") {
                  navigate("/hairstylingpage"); // ✅ FIXED
                } else if (item.name === "Tools") {
                  navigate("/tools");
                } else if (item.name === "Discover Your Tone") {
                  navigate("/find-tone");
                }
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              <span
                style={{
                  marginTop: "6px",
                  fontFamily: "'Kaushan Script', cursive",
                  fontSize: "20px",
                  color: "white",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
