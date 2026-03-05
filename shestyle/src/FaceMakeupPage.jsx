import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import primer from "./assets/primer.png";
import foundation from "./assets/foundation.png";
import concealer from "./assets/concealer.png";
import compact from "./assets/compact.png";
import blush from "./assets/blush.png";
import highlighter from "./assets/highlighter.png";

export default function FaceMakeupPage() {
  const navigate = useNavigate();

  const items = [
    { name: "Primer", img: primer, route: "/primer" },
    { name: "Foundation", img: foundation, route: "/foundation" },
    { name: "Concealer", img: concealer, route: "/concealer" },
    { name: "Compact", img: compact, route: "/compact-powder" },
    { name: "Blush", img: blush, route: "/blush" },
    { name: "Highlighter", img: highlighter, route: "/highlighter" }, // ✅ updated
  ];

  // 🔒 Lock scroll & remove body margin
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
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        padding: "30px 20px",
      }}
    >
      {/* Back Arrow + Title Inline */}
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
            fontWeight: "bold",
            color: "white",
            boxShadow: "0 3px 6px rgba(90, 45, 45, 0.5)",
            marginRight: "12px",
          }}
        >
          ←
        </button>

        <span style={{ fontWeight: "700", fontSize: "20px", color: "#5a2d2d" }}>
          Face Makeup Steps
        </span>
      </div>

      {/* Face makeup grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gap: "12px",
          maxWidth: "600px",
          width: "100%",
          flex: 1,
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => {
              if (item.route) {
                navigate(item.route);
              } else {
                alert(`${item.name} page coming soon 💄`);
              }
            }}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "6px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(90, 45, 45, 0.3)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              width: "fit-content",
              margin: "auto",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(90, 45, 45, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(90, 45, 45, 0.3)";
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{ width: "115px", height: "auto" }}
            />
            <p
              style={{ marginTop: "5px", fontWeight: "600", color: "#5a2d2d" }}
            >
              Step {index + 1}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
