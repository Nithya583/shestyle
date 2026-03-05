import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import eyepencil from "./assets/eyepencil.png";
import eyemascara from "./assets/eyemascara.png";
import eyeshadow from "./assets/eyeshadow.png";
import eyeliner from "./assets/eyeliner.png";

export default function EyeMakeupPage() {
  const navigate = useNavigate();

  const items = [
    {
      name: "Eye Pencil",
      img: eyepencil,
      route: "/eye-pencil",
      tip: "Fill and define brows for a polished look. Apply in short strokes close to lash line; avoid harsh lines.",
    },
    {
      name: "Eye Mascara",
      img: eyemascara,
      route: "/eye-mascara",
      tip: "Lengthen, volumize, and curl lashes. Start at lash roots, wiggle wand, avoid clumps, and remove old mascara regularly.",
    },
    {
      name: "Eye Shadow",
      img: eyeshadow,
      route: "/eye-shadow",
      tip: "Enhance eyes with colors. Blend properly, use primer to prevent creasing, and avoid uneven patches.",
    },
    {
      name: "Eye Liner",
      img: eyeliner,
      route: "/eye-liner",
      tip: "Define eyes precisely. Keep line close to lashes, steady your hand, avoid pulling eyelid, and clean brush regularly.",
    },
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
        background: "linear-gradient(to bottom right, #000000, #ff7aa2)",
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
            background: "#000000",
            border: "2px solid #ff7aa2",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "24px",
            fontWeight: "bold",
            color: "#ff7aa2",
            boxShadow: "0 3px 8px rgba(255, 122, 162, 0.6)",
            marginRight: "12px",
          }}
        >
          ←
        </button>

        <span
          style={{
            fontWeight: "700",
            fontSize: "20px",
            color: "#ff7aa2",
          }}
        >
          Eye Makeup Steps
        </span>
      </div>

      {/* Eye makeup grid */}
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
            title={item.tip} // ✅ Updated hover tooltip with tips, mistakes, and how to apply
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              padding: "8px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(255, 122, 162, 0.3)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              width: "fit-content",
              margin: "auto",
              border: "2px solid #ff7aa2",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(255, 122, 162, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(255, 122, 162, 0.3)";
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
                color: "#ff7aa2",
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
