import React from "react";
import { useNavigate } from "react-router-dom";
import primer1 from "./assets/primer1.png";
import primer2 from "./assets/primer2.png";
import knowprimer from "./assets/knowprimer.png";

export default function PrimerPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "90vh",
        overflowY: "auto",
        background: "linear-gradient(to bottom right, #fde2e4, #fadadd)",
        padding: "30px 20px",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/face-makeup")}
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
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <span style={{ fontWeight: "700", fontSize: "30px", color: "#5a2d2d" }}>
          Primer
        </span>
      </div>

      {/* Section 1 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 1: What is a Primer?
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            A primer is a lightweight cosmetic product designed to prepare your
            skin before makeup. Think of it as a smooth canvas for an artist —
            it makes your skin even, soft, and ready for foundation. Primers are
            usually formulated with silicones, water, or light oils, giving your
            skin a silky texture.
          </p>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            Primers can be colorless, tinted, or contain subtle shimmers,
            depending on their purpose. They are suitable for all skin types,
            but the formulation may vary:
            <br />
            <strong>Oily skin:</strong> mattifying primers reduce shine
            <br />
            <strong>Dry skin:</strong> hydrating primers add moisture and glow
            <br />
            <strong>Combination skin:</strong> balancing primers adjust to both
            dry and oily areas
          </p>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
            Using a primer can also help makeup last longer throughout the day
            and prevent uneven patches. Some primers even target specific
            concerns like redness, enlarged pores, or dullness.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={primer1}
            alt="Primer 1"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Section 2 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 2: History and Origin of Primers
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            Primers have been around since the early 20th century. Initially
            used by stage performers and actors, they helped makeup withstand
            bright lights and long hours. Today, primers are a staple in
            everyday makeup routines worldwide. Modern formulations often
            include skin-nourishing ingredients, SPF, or anti-aging properties,
            making them both functional and protective.
          </p>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
            Over time, primers have evolved into specialized products, like
            blurring primers for smooth skin appearance, illuminating primers
            for a radiant glow, and color-correcting primers to neutralize skin
            imperfections.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={primer2}
            alt="Primer 2"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Section 3 */}
      <div
        style={{
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          marginBottom: "50px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
            Section 3: Why You Should Use a Primer
          </h2>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
            <strong>Smooth Base:</strong> Fills in pores, fine lines, and uneven
            texture for a flawless finish.
            <br />
            <strong>Long-Lasting Makeup:</strong> Helps foundation, blush, and
            eyeshadow stay in place all day.
            <br />
            <strong>Enhanced Appearance:</strong> Can give your skin a matte,
            radiant, or dewy finish depending on the type of primer.
            <br />
            <strong>Skin Protection:</strong> Many primers include SPF,
            antioxidants, or hydrating ingredients to protect your skin from
            environmental damage.
            <br />
            <strong>Customizable Makeup:</strong> Different primers can enhance
            certain tones or correct redness, dullness, or uneven skin tone.
          </p>
          <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
            Primers can also improve the texture of your makeup tools, making
            brushes and sponges glide more smoothly. They can be applied all
            over the face or just on problem areas for targeted effects.
          </p>
        </div>
        <div style={{ flex: "1", minWidth: "200px", textAlign: "center" }}>
          <img
            src={knowprimer}
            alt="Know Primer"
            style={{
              width: "100%",
              maxWidth: "300px",
              borderRadius: "12px",
              boxShadow: "0 3px 10px rgba(90,45,45,0.3)",
            }}
          />
        </div>
      </div>

      {/* Section 5 */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
          Section 5: Primer Shades for Every Skin Tone
        </h2>
        <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          Primers also come in shades that suit different skin tones. Scrolling
          down, users can explore all available shades:
          <br />
          <strong>Fair Skin:</strong> Light, translucent, brightening formulas
          <br />
          <strong>Medium Skin:</strong> Peachy or beige shades to balance
          undertones
          <br />
          <strong>Deep Skin:</strong> Richer shades that even out the complexion
          without leaving ashy residue
        </p>
        <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
          Some primers may include tinted or color-correcting formulas, such as
          green primers for redness, purple primers for dullness, or peach
          primers to neutralize dark spots.
        </p>
      </div>

      {/* NEW Section 6 */}
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#5a2d2d", marginBottom: "15px" }}>
          Section 6: How to Apply Primer & Common Mistakes to Avoid
        </h2>
        <p style={{ color: "#5a2d2d", lineHeight: "1.6" }}>
          <strong>How to Apply Primer:</strong>
          <br />
          1. Cleanse and moisturize your face properly.
          <br />
          2. Take a pea-sized amount of primer.
          <br />
          3. Apply it on forehead, nose, cheeks, and chin.
          <br />
          4. Gently blend using fingers, brush, or sponge.
          <br />
          5. Wait 30–60 seconds before applying foundation.
        </p>

        <p style={{ color: "#5a2d2d", lineHeight: "1.6", marginTop: "10px" }}>
          <strong>Common Mistakes to Avoid:</strong>
          <br />
          • Using too much primer
          <br />
          • Skipping moisturizer before primer
          <br />
          • Not letting primer settle before foundation
          <br />
          • Using the wrong primer for your skin type
          <br />• Applying primer unevenly
        </p>
      </div>

      {/* Explore Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => navigate("/explore-primer")}
          style={{
            backgroundColor: "#5a2d2d",
            color: "white",
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "700",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          Explore Primer for Your Skin Type
        </button>
      </div>
    </div>
  );
}
