// EyeToolsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

import shadowBrush from "./assets/shadowbrush.png";
import mascaraWand from "./assets/mascarawand.png";
import eyelashCurler from "./assets/eyelashcurler.png";
import browBrush from "./assets/browbrush.png";

export default function EyeToolsPage() {
  const navigate = useNavigate();

  const sectionStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    marginBottom: "50px",
  };

  const textStyle = {
    color: "#5a2d2d",
    lineHeight: "1.6",
  };

  const imgStyle = {
    width: "100%",
    maxWidth: "320px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(90,45,45,0.2)",
    marginTop: "12px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #d3f2ff, #a8d0ff)",
        padding: "30px 20px",
        boxSizing: "border-box",
        overflowY: "auto",
      }}
    >
      {/* Back Arrow + Heading */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}
      >
        <button
          onClick={() => navigate("/tools")}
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
            color: "white",
            boxShadow: "0 3px 6px rgba(0,0,0,0.3)",
            marginRight: "12px",
          }}
        >
          ←
        </button>
        <h2 style={{ color: "#5a2d2d", fontWeight: "700", fontSize: "28px" }}>
          Eye Tools
        </h2>
      </div>

      {/* Section: Shadow Brush */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d" }}>Eyeshadow Brush</h2>
        <p style={textStyle}>
          The eyeshadow brush is essential for any makeup routine. It allows
          precise application of eyeshadow and helps create seamless gradients
          and blended looks.
        </p>
        <p style={textStyle}>
          <strong>History:</strong> Modern eyeshadow brushes evolved from
          traditional cosmetic brushes used in ancient Egypt and Rome for fine
          eye makeup application.
        </p>
        <p style={textStyle}>
          <strong>Types:</strong> Flat brushes for packing color, blending
          brushes for smooth transitions, angled brushes for corners and crease
          definition.
        </p>
        <p style={textStyle}>
          <strong>Materials:</strong> Natural hair brushes (like sable or goat)
          are soft and pick up pigment well, while synthetic brushes work best
          with cream or liquid eyeshadow.
        </p>
        <ul style={textStyle}>
          <li>Blend multiple shades without harsh lines.</li>
          <li>Define crease, lid, or browbone effortlessly.</li>
          <li>Works with powder, cream, and shimmer shadows.</li>
          <li>
            Use smaller brushes for detail work and larger brushes for blending.
          </li>
          <li>Always clean after use to prevent color mixing and bacteria.</li>
        </ul>
        <p style={textStyle}>
          <strong>Pro Tip:</strong> Patting motion deposits shimmer, while
          windshield-wiper motion blends seamlessly.
        </p>
        <img src={shadowBrush} alt="Shadow Brush" style={imgStyle} />
      </div>

      {/* Section: Mascara Wand */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d" }}>Mascara Wand</h2>
        <p style={textStyle}>
          The mascara wand is a tool designed to coat eyelashes evenly with
          mascara, adding length, volume, and curl.
        </p>
        <p style={textStyle}>
          <strong>History:</strong> Mascara wands became popular in the 20th
          century with tube mascaras. Early wands were simple brushes; today,
          designs vary for specific effects.
        </p>
        <p style={textStyle}>
          <strong>Types:</strong> Curved wands for curl, straight wands for
          separation, thick bristles for volume, fine bristles for length.
        </p>
        <p style={textStyle}>
          <strong>Materials:</strong> Plastic, rubber, or nylon bristles with
          ergonomic handles for precise control.
        </p>
        <ul style={textStyle}>
          <li>Use upward strokes from roots to tips for maximum impact.</li>
          <li>
            Choose wand shape based on desired effect (curled, straight, thick).
          </li>
          <li>Clean wand regularly to prevent clumps and bacteria.</li>
          <li>For lower lashes, use the tip gently to avoid smudging.</li>
          <li>Use a zig-zag motion to separate lashes.</li>
        </ul>
        <p style={textStyle}>
          <strong>Fun Fact:</strong> Some wands are designed for wet or dry
          mascara formulas, giving different finishes from glossy to matte.
        </p>
        <img src={mascaraWand} alt="Mascara Wand" style={imgStyle} />
      </div>

      {/* Section: Eyelash Curler */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d" }}>Eyelash Curler</h2>
        <p style={textStyle}>
          Eyelash curlers lift lashes, making the eyes appear wider and
          brighter. Proper use prevents lash breakage and enhances mascara
          performance.
        </p>
        <p style={textStyle}>
          <strong>History:</strong> The modern eyelash curler was invented in
          the 1930s, revolutionizing eye makeup application by lifting lashes
          before mascara.
        </p>
        <p style={textStyle}>
          <strong>Types:</strong> Classic clamp curlers, heated curlers for
          longer-lasting curl, mini curlers for short lashes.
        </p>
        <p style={textStyle}>
          <strong>Materials:</strong> Metal or plastic frames with soft silicone
          pads for gentle curling.
        </p>
        <ul style={textStyle}>
          <li>Position at base of lashes and squeeze gently.</li>
          <li>Hold 5–10 seconds for natural curl.</li>
          <li>Replace rubber pads regularly for optimal performance.</li>
          <li>For dramatic curl, curl in two steps: base then mid-lash.</li>
          <li>Never tug or pull lashes.</li>
        </ul>
        <p style={textStyle}>
          <strong>Pro Tip:</strong> Slightly warm curler with a hair dryer (not
          hot) for longer-lasting curl.
        </p>
        <img src={eyelashCurler} alt="Eyelash Curler" style={imgStyle} />
      </div>

      {/* Section: Brow Brush */}
      <div style={sectionStyle}>
        <h2 style={{ color: "#5a2d2d" }}>Brow Brush</h2>
        <p style={textStyle}>
          Brow brushes help shape, fill, and groom eyebrows for a natural or
          bold look.
        </p>
        <p style={textStyle}>
          <strong>History:</strong> Brow brushes became common in the 20th
          century as eyebrow grooming became a beauty standard.
        </p>
        <p style={textStyle}>
          <strong>Types:</strong> Angled brushes for filling, spoolies for
          blending and grooming, dual brushes combining both.
        </p>
        <p style={textStyle}>
          <strong>Materials:</strong> Synthetic bristles for powders, firm
          bristles for pomade, soft spoolies for delicate grooming.
        </p>
        <ul style={textStyle}>
          <li>Angled side fills sparse areas.</li>
          <li>Spoolie side grooms and blends.</li>
          <li>Keep brush clean to maintain hygiene.</li>
          <li>Use short strokes following natural brow direction.</li>
          <li>Combine powder and gel for fuller, natural brows.</li>
        </ul>
        <p style={textStyle}>
          <strong>Fun Fact:</strong> Brushing brows upward before filling helps
          create a lifted, youthful look.
        </p>
        <img src={browBrush} alt="Brow Brush" style={imgStyle} />
      </div>

      {/* Section: Tips & Common Mistakes */}
      <div style={sectionStyle}>
        <h3 style={{ color: "#5a2d2d" }}>Tips for Using Eye Tools</h3>
        <ul style={textStyle}>
          <li>Clean brushes, wands, and curlers after use.</li>
          <li>Use the right tool for the right product.</li>
          <li>Build products gradually; avoid overloading.</li>
          <li>Store tools in a dry and clean area.</li>
          <li>Apply gentle pressure with eyelash curlers.</li>
        </ul>

        <h3 style={{ color: "#5a2d2d" }}>Common Mistakes to Avoid</h3>
        <ul style={textStyle}>
          <li>Using dirty tools that irritate eyes.</li>
          <li>Clumping mascara from too many layers.</li>
          <li>Skipping blending of eyeshadow.</li>
          <li>Pressing eyelash curler too hard.</li>
          <li>Ignoring brow grooming before filling.</li>
        </ul>
      </div>

      {/* Learn More */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <a
          href="https://www.maybelline.com/makeup-tips/eye/tools"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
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
            Learn More About Eye Tools →
          </button>
        </a>
      </div>
    </div>
  );
}
