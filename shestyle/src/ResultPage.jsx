import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const skinTone = params.get("skintone");
  const undertone = params.get("undertone");
  const skinType = params.get("skintype");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to bottom, #ff9cd6, #c47aff)",
        color: "white",
        padding: "1rem",
        textAlign: "center",
      }}
    >
      <h1
        style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "1rem" }}
      >
        Your Skin Results
      </h1>

      {skinTone && (
        <p style={{ fontSize: "20px", marginBottom: "0.5rem" }}>
          <strong>Skin Tone:</strong> {skinTone}
        </p>
      )}

      {undertone && (
        <p style={{ fontSize: "20px", marginBottom: "0.5rem" }}>
          <strong>Undertone:</strong> {undertone}
        </p>
      )}

      {skinType && (
        <p style={{ fontSize: "20px", marginBottom: "1.5rem" }}>
          <strong>Skin Type:</strong> {skinType}
        </p>
      )}

      <button
        onClick={() => navigate("/find-tone")}
        style={{
          background: "white",
          color: "#c47aff",
          padding: "12px 20px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          fontWeight: "bold",
          transition: "0.2s all",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = "#f2f2f2")}
        onMouseOut={(e) => (e.currentTarget.style.background = "white")}
      >
        Back to Categories
      </button>
    </div>
  );
}
