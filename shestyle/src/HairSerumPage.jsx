import React from "react";
import { useNavigate } from "react-router-dom";

import normalserum from "./assets/normalserum.png";
import thinserum from "./assets/thinserum.png";
import thickserum from "./assets/thickserum.png";
import frizzyserum from "./assets/frizzyserum.png";
import combinationserum from "./assets/combinationserum.png";
import damageserum from "./assets/damageserum.png";
import oilserum from "./assets/oilserum.png";
import dryserum from "./assets/dryserum.png";

export default function HairSerumPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
    flexWrap: "wrap",
    marginBottom: "50px",
  };

  const textStyle = {
    flex: "1",
    minWidth: "280px",
    color: "#5a2d2d",
    lineHeight: "1.7",
  };

  const imgStyle = {
    flex: "1",
    minWidth: "280px",
    width: "100%",
    maxWidth: "350px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
  };

  const exploreBtn = {
    backgroundColor: "#5a2d2d",
    color: "white",
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "700",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  };

  const hairTypes = [
    {
      title: "Normal Hair",
      img: normalserum,
      usedFor:
        "Enhances natural shine and smoothness without weighing down hair, keeping it soft and healthy.",
      apply:
        "Take 2-3 drops, gently massage through mid-lengths and ends. Can be used daily or before styling.",
      brands: "Silky Shine Serum, Everyday Glow Serum",
    },
    {
      title: "Thin Hair",
      img: thinserum,
      usedFor:
        "Adds lightweight volume and shine while preventing hair from looking flat or greasy.",
      apply:
        "Use 1-2 drops on mid-lengths to ends, avoiding roots to prevent heaviness.",
      brands: "Volume Boost Light Serum, Airy Shine Serum",
    },
    {
      title: "Thick Hair",
      img: thickserum,
      usedFor:
        "Controls frizz, smooths strands, and makes thick hair more manageable without weighing it down.",
      apply:
        "Apply 2-3 drops to damp or dry hair, focusing on mid-lengths and ends.",
      brands: "Smooth Control Intense Serum, Ultimate Shine Serum",
    },
    {
      title: "Frizzy Hair",
      img: frizzyserum,
      usedFor:
        "Tames frizz and flyaways, keeps hair sleek in humidity, and adds a polished finish.",
      apply:
        "Apply 2-3 drops to damp hair, comb through evenly, and style as usual.",
      brands: "Frizz Shield Shine Serum, Sleek & Smooth Serum",
    },
    {
      title: "Combination Hair",
      img: combinationserum,
      usedFor:
        "Balances oily roots with dry ends, providing softness and shine without greasiness.",
      apply: "Use 1-2 drops on mid-lengths and ends, avoiding the scalp.",
      brands: "Balance Care Dual Serum, Harmony Shine Serum",
    },
    {
      title: "Damaged Hair",
      img: damageserum,
      usedFor:
        "Repairs split ends, strengthens hair, and prevents breakage while restoring healthy shine.",
      apply:
        "Apply 2-3 drops to mid-lengths and ends on damp hair and leave in before styling.",
      brands: "Repair Restore Therapy Serum, Strength & Shine Serum",
    },
    {
      title: "Oily Hair",
      img: oilserum,
      usedFor:
        "Controls excess oil, adds shine to ends, and prevents hair from appearing greasy.",
      apply: "Use 1 drop on ends only, avoid the scalp for best results.",
      brands: "Oil Control Light Gloss Serum, Fresh Ends Serum",
    },
    {
      title: "Dry Hair",
      img: dryserum,
      usedFor:
        "Deeply hydrates and nourishes dry strands, adding softness, shine, and smoothness.",
      apply:
        "Apply 2-3 drops to mid-lengths and ends, can be used on damp or dry hair.",
      brands: "Deep Hydration Silk Serum, Nourish & Shine Serum",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        padding: "30px 20px",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {/* Back Arrow */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/hairstylingpage")}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            fontSize: "22px",
            color: "white",
            cursor: "pointer",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700" }}>
          Hair Serum Guide
        </h2>
      </div>

      {/* What is Hair Serum */}
      <div
        style={{ marginBottom: "50px", color: "#5a2d2d", lineHeight: "1.7" }}
      >
        <h3>What is Hair Serum?</h3>
        <p>
          Hair serum is a lightweight hair product designed to coat the hair
          surface, providing smoothness, shine, and protection against frizz,
          heat, and environmental damage.
        </p>
        <p>
          It helps improve hair manageability, reduces dryness, and leaves your
          hair looking polished, soft, and healthy.
        </p>
      </div>

      {/* Hair Type Sections */}
      {hairTypes.map((type, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            flexDirection: "column", // stack vertically: heading → image → text
            alignItems: "center",
            gap: "5px",
            marginBottom: "5px",
          }}
        >
          <h3 style={{ color: "#5a2d2d" ,fontSize:"22px", fontWeight:"250px"}}>{type.title}</h3>
          <img src={type.img} alt={`${type.title} Serum`} style={imgStyle} />
          <div
            style={{
              textAlign: "centre",
              color: "#5a2d2d",
              lineHeight: "1.7",
              maxWidth: "600px",
            }}
          >
            <p>
              <strong>Why Use:</strong> {type.usedFor}
            </p>
            <p>
              <strong>How to Apply:</strong> {type.apply}
            </p>
            <p>
              <strong>Suggested Serums:</strong> {type.brands}
            </p>
          </div>
        </div>
      ))}

      {/* Common Mistakes */}
      <div
        style={{
          backgroundColor: "#fde2e4",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
          color: "#5a2d2d",
          lineHeight: "1.7",
          marginBottom: "30px",
        }}
      >
        <h3>Avoid Common Mistakes While Applying Hair Serum</h3>
        <ul>
          <li>
            Applying too much serum can make hair greasy instead of smooth.
          </li>
          <li>
            Never apply directly on the scalp; focus on mid-lengths and ends.
          </li>
          <li>Do not use on unwashed or dirty hair; always clean first.</li>
          <li>Choose serum according to your hair type for best results.</li>
          <li>
            Allow hair to towel-dry after washing before applying serum to
            prevent over-saturation.
          </li>
        </ul>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center" }}>
        <button
          style={exploreBtn}
          onClick={() =>
            alert("Explore more about hair serums coming soon! 💇‍♀️")
          }
        >
          Explore Hair Serums
        </button>
      </div>
    </div>
  );
}
