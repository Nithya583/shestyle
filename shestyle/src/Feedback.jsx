import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  // Load saved feedback
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("feedbacks")) || [];
    setFeedbacks(stored);
  }, []);

  const submitFeedback = () => {
    if (!name || !message) {
      alert("Please fill all fields");
      return;
    }

    const newFeedback = { name, message };

    const updated = [...feedbacks, newFeedback];

    setFeedbacks(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));

    setName("");
    setMessage("");
  };

  // Delete review
  const deleteReview = (index) => {
    const updated = feedbacks.filter((_, i) => i !== index);
    setFeedbacks(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#fff6fb",
        backgroundColor :"pink",
           }}
    >
      {/* Back Arrow */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            background:"none",
            border: "none",
            fontSize: "30px",
            cursor: "pointer",
          }}
        >
          ←
        </button>
      </div>

      <h1 style={{ color: "deeppink", marginBottom: "10px" }}>
        SheStyle Feedback 💬
      </h1>

      {/* Form */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "14px",
          }}
        />

        <textarea
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            height: "100px",
            resize: "none",
            fontSize: "14px",
          }}
        />

        <button
          onClick={submitFeedback}
          style={{
            padding: "12px",
            backgroundColor: "deeppink",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "0.2s",
          }}
        >
          Submit Feedback
        </button>
      </div>

      {/* Reviews */}
      <h2 style={{ marginTop: "30px", color: "#333" }}>User Reviews</h2>

      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          marginTop: "10px",
        }}
      >
        {feedbacks.map((fb, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "15px",
              marginBottom: "12px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <strong style={{ color: "#444" }}>{fb.name}</strong>

            <p style={{ fontSize: "14px", color: "#555" }}>{fb.message}</p>

            <button
              onClick={() => deleteReview(index)}
              style={{
                alignSelf: "flex-end",
                background: "#ff4d6d",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "8px",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
