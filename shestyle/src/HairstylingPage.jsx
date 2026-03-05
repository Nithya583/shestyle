import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import hairspray from "./assets/hairspray1.png";
import hairserum from "./assets/hairserum1.png";
import hairoil from "./assets/hairoil1.png";
import hairgel from "./assets/hairgel1.png";
import heatprotectant from "./assets/heatprotectentspray1.png";
import hairmousse from "./assets/hairmousse1.png";

export default function HairStylingPage() {
  const navigate = useNavigate();

  const items = [
    { name: "Hair Oil", img: hairoil, route: "/hairoilpage" },
    {
      name: "Heat Protectant",
      img: heatprotectant,
      route: "/heatprotectantpage",
    },
    { name: "Hair Serum", img: hairserum, route: "/hairserumpage" }, // ✅ Updated
    { name: "Hair Mousse", img: hairmousse, route: "/hairmoussepage" },
    { name: "Hair Gel", img: hairgel, route: "/hairgelpage" },
    { name: "Hair Spray", img: hairspray, route: "/hairspraypage"},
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
        background: "linear-gradient(to bottom right, #fde2e4, #f7cfe6)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "15px 15px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: "600px",
          marginBottom: "10px",
        }}
      >
        <button
          onClick={() => navigate("/makeup")}
          style={{
            background: "#5a2d2d",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "20px",
            color: "white",
            marginRight: "10px",
          }}
        >
          ←
        </button>

        <span
          style={{
            fontWeight: "700",
            fontSize: "18px",
            color: "#5a2d2d",
          }}
        >
          Hair Styling Products
        </span>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gap: "10px",
          maxWidth: "600px",
          width: "100%",
          height: "100%",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => {
              if (item.route) {
                navigate(item.route);
              } else {
                alert(`${item.name} page coming soon 💇‍♀️`);
              }
            }}
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "2px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(90, 45, 45, 0.3)",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 5px 15px rgba(90, 45, 45, 0.4)";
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
              style={{
                width: "105px",
                height: "120px",
              }}
            />

            <p
              style={{
                marginTop: "6px",
                fontWeight: "600",
                fontSize: "14px",
                color: "#5a2d2d",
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
