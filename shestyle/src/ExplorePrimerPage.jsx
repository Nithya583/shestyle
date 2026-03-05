 import React from "react";
import { useNavigate } from "react-router-dom";

import oilyPrimer from "./assets/oliyprimer.png";
import dryPrimer from "./assets/dryprimer.png";
import sensitivePrimer from "./assets/sensitiveprimer.png";
import comboPrimer from "./assets/combinationprimer.png";
import specialPrimer from "./assets/specialprimer.png";

export default function ExplorePrimerPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "50px",
    flexWrap: "wrap",
  };

  const textStyle = {
    flex: "1",
    minWidth: "260px",
    color: "#5a2d2d",
    lineHeight: "1.7",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "280px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  return (
    <div
      style={{
        height: "90vh", // ⭐ REQUIRED for scrolling
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        overflowY: "auto", // ⭐ scroll ONLY this page
      }}
    >
      {/* Arrow + Heading */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
            marginRight: "12px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
          }}
        >
          ←
        </button>

        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>Explore Primer </h2>
      </div>

      {/* Oily Skin */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Oily Skin</h2>
          <p>
            Oily skin produces excess sebum, which can cause makeup to slide or
            break down quickly. A mattifying or oil-control primer helps absorb
            excess oil and keeps your makeup fresh for longer hours.
          </p>
          <p>
            Look for primers labeled <strong>oil-free</strong>,{" "}
            <strong>mattifying</strong>, or <strong>pore-minimizing</strong>.
          </p>
        </div>
        <img src={oilyPrimer} alt="Oily Skin Primer" style={imgStyle} />
      </div>

      {/* Dry Skin */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Dry Skin</h2>
          <p>
            Dry skin needs moisture and nourishment before makeup application.
            Hydrating primers smooth flaky areas and prevent foundation from
            looking patchy.
          </p>
          <p>
            Choose primers with <strong>hyaluronic acid</strong>,{" "}
            <strong>glycerin</strong>, or <strong>vitamin E</strong>.
          </p>
        </div>
        <img src={dryPrimer} alt="Dry Skin Primer" style={imgStyle} />
      </div>

      {/* Sensitive Skin */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Sensitive Skin</h2>
          <p>
            Sensitive skin reacts easily to harsh ingredients. A gentle primer
            creates a protective layer between skin and makeup.
          </p>
          <p>
            Always choose <strong>fragrance-free</strong>,{" "}
            <strong>hypoallergenic</strong>, and{" "}
            <strong>dermatologist-tested</strong> primers.
          </p>
        </div>
        <img
          src={sensitivePrimer}
          alt="Sensitive Skin Primer"
          style={imgStyle}
        />
      </div>

      {/* Combination Skin */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Combination Skin</h2>
          <p>
            Combination skin has both oily and dry areas. A balancing primer
            controls oil in the T-zone while hydrating dry areas.
          </p>
          <p>
            Multi-tasking primers or applying different primers to different
            areas works best.
          </p>
        </div>
        <img src={comboPrimer} alt="Combination Skin Primer" style={imgStyle} />
      </div>

      {/* Special Skin Concerns */}
      <div style={sectionStyle}>
        <div style={textStyle}>
          <h2>Special Skin Concerns</h2>
          <p>
            Some primers target specific concerns like redness, dullness,
            enlarged pores, or acne scars.
          </p>
          <p>
            <strong>Green primers</strong> neutralize redness,{" "}
            <strong>purple primers</strong> brighten dull skin,{" "}
            <strong>pore-filling primers</strong> smooth texture.
          </p>
        </div>
        <img src={specialPrimer} alt="Special Skin Primer" style={imgStyle} />
      </div>
      {/* Learn More Button */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          paddingBottom: "60px", // important for scroll end
        }}
      >
        <a
          href="https://www.maybelline.com/makeup-tips/face/what-is-face-primer"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              background: "#5a2d2d",
              color: "white",
              border: "none",
              padding: "14px 32px",
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "30px",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
            }}
          >
            Learn More About Face Primers →
          </button>
        </a>
      </div>
    </div>
  );
}
