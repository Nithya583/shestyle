import React from "react";
import { useNavigate } from "react-router-dom";

export default function FindTonePage() {
  const navigate = useNavigate();

  const skinInfo = [
    {
      name: "Skin Tone",
      description: "Light, Medium, Dark",
      route: "/skin-tone-quiz",
    },
    {
      name: "Undertone",
      description: "Cool, Warm, Neutral",
      route: "/undertone-quiz",
    },
    {
      name: "Skin Type",
      description: "Oily, Dry, Combination, Normal",
      route: "/skin-type-quiz",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "1rem",
        boxSizing: "border-box",
        background: "linear-gradient(to bottom, #ff9cd6, #c47aff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Back Button + Heading */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "2rem",
        }}
      >
        <button
          onClick={() => navigate("/makeup")}
          style={{
            background: "linear-gradient(135deg, #ff69b4, #c47aff)",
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
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "1rem",
            transition: "0.2s all",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(135deg, #ff85c1, #d18aff)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.background =
              "linear-gradient(135deg, #ff69b4, #c47aff)")
          }
        >
          ←
        </button>

        <h1
          style={{
            fontSize: "22px",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Discover Your Tone
        </h1>
      </div>

      {/* Quiz Cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        {skinInfo.map((item) => (
          <div
            key={item.name}
            onClick={() => navigate(item.route)}
            style={{
              backgroundColor: "rgba(255,255,255,0.2)",
              padding: "1.2rem",
              borderRadius: "12px",
              textAlign: "center",
              color: "white",
              cursor: "pointer",
              transition: "0.2s all",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.35)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)")
            }
          >
            <h2
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                marginBottom: "0.5rem",
              }}
            >
              {item.name}
            </h2>
            <p style={{ fontSize: "15px" }}>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
