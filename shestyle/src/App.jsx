/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import womanLogo from "./assets/woman3.png";
import background from "./assets/background.jpg";

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Fixed background */}
      <div
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "fixed",
          inset: 0,
          zIndex: -1,
        }}
      />

      {/* Top-left title */}
      <motion.p
        style={{
          position: "absolute",
          top: "16px",
          left: "15px",
          color: "deeppink",
          fontWeight: "bold",
          fontSize: "45px",
          fontFamily: "Kaushan Script, cursive",
          zIndex: 10,
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        SheStyle
      </motion.p>

      {/* Center content (pushed slightly down) */}
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          textAlign: "center",
          paddingTop: "24vh", // 👈 pushes content downward
        }}
      >
        <motion.img
          src={womanLogo}
          alt="SheStyle Logo"
          style={{
            width: "clamp(200px, 55vw, 360px)",
            height: "auto",
            marginBottom: "1rem",
            marginRight: "17px",
            marginLeft: "1px",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          style={{
            fontSize: "clamp(16px, 4vw, 32px)",
            color: "#000",
            fontWeight: "600",
            maxWidth: "90%",
            marginTop: "20px",
            Size: "18px",
            marginRight :"18px"
          }}
        >
          “Find Your Beauty. Learn Your Style.”
        </motion.h1>
      </div>

      {/* Bottom-right button */}
      <motion.button
        onClick={() => navigate("/makeup")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: "absolute",
          bottom: "50px",
          right: "40px",
          backgroundColor: "#8a2be2",
          padding: "0.9rem 1.4rem",
          fontSize: "clamp(14px, 4vw, 18px)",
          borderRadius: "14px",
          color: "white",
          fontWeight: "600",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          cursor: "pointer",
        }}
      >
        Learn MakeUp
      </motion.button>
      <motion.button
    onClick={() => navigate("/feedback")}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    style={{
      backgroundColor: "deeppink",
      padding: "0.9rem 1.4rem",
      fontSize: "clamp(14px, 4vw, 18px)",
      borderRadius: "14px",
      color: "white",
      fontWeight: "600",
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      cursor: "pointer",
      bottom :"150px",
    }}
  >
    Feedback 💬
  </motion.button>
</div>
  );
}
