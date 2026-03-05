import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import lipbalm from "./assets/lipbalm.png";
import lipliner from "./assets/lipliner.png";
import lipstick from "./assets/lipstick.png";
import lipgloss from "./assets/lipgloss.png";

export default function LipMakeupPage() {
  const navigate = useNavigate();

  const items = [
    { name: "Lip Balm", img: lipbalm, route: "/lip-balm" },
    { name: "Lip Liner", img: lipliner, route: "/lip-liner" },
    { name: "Lipstick", img: lipstick, route: "/lipstick" },
    { name: "Lip Gloss", img: lipgloss, route: "/lip-gloss" }, // ✅ LipGlossPage
  ];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.style.margin = "0";
    return () => {
      document.body.style.overflow = "auto";
      document.body.style.margin = "initial";
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "linear-gradient(to bottom right, #ffd6e8, #ffb3d9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        padding: "30px 20px",
      }}
    >
      {/* Back Arrow + Title */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: "600px",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => navigate("/makeup")}
          style={{
            background: "#7a1c4b",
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
            boxShadow: "0 3px 6px rgba(122, 28, 75, 0.5)",
            marginRight: "12px",
          }}
        >
          ←
        </button>

        <span style={{ fontWeight: "700", fontSize: "20px", color: "#7a1c4b" }}>
          Lip Makeup Steps
        </span>
      </div>

      {/* Lip makeup grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: "16px",
          maxWidth: "600px",
          width: "100%",
          flex: 1,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.route)}
            style={{
              background: "#fff",
              borderRadius: "14px",
              padding: "8px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(122, 28, 75, 0.3)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              width: "fit-content",
              margin: "auto",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(122, 28, 75, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(122, 28, 75, 0.3)";
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{ width: "120px", height: "auto" }}
            />
            <p
              style={{
                marginTop: "6px",
                fontWeight: "600",
                color: "#7a1c4b",
              }}
            >
              Step {index + 1}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
