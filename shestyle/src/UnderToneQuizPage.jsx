// UndertoneQuizPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UndertoneQuizPage() {
  const navigate = useNavigate();

  // Questions with options and points
  const questions = [
    {
      question: "1. Your veins appear more:",
      options: [
        { text: "Blue or Purple", points: { cool: 2, warm: 0, neutral: 0 } },
        { text: "Greenish", points: { cool: 0, warm: 2, neutral: 0 } },
        { text: "Mix of both", points: { cool: 0, warm: 0, neutral: 2 } },
      ],
    },
    {
      question: "2. Which jewelry looks better on you?",
      options: [
        { text: "Silver", points: { cool: 2, warm: 0, neutral: 0 } },
        { text: "Gold", points: { cool: 0, warm: 2, neutral: 0 } },
        { text: "Both", points: { cool: 0, warm: 0, neutral: 2 } },
      ],
    },
    {
      question: "3. Your skin undertone is often described as:",
      options: [
        { text: "Pink/Red", points: { cool: 2, warm: 0, neutral: 0 } },
        { text: "Yellow/Peach", points: { cool: 0, warm: 2, neutral: 0 } },
        { text: "Neither", points: { cool: 0, warm: 0, neutral: 2 } },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState({ cool: 0, warm: 0, neutral: 0 });
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (points) => {
    setScore({
      cool: score.cool + points.cool,
      warm: score.warm + points.warm,
      neutral: score.neutral + points.neutral,
    });

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const maxScore = Math.max(score.cool, score.warm, score.neutral);
    if (score.cool === maxScore) return "Cool Undertone";
    if (score.warm === maxScore) return "Warm Undertone";
    return "Neutral Undertone";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "1rem",
        background: "linear-gradient(to bottom, #ff9cd6, #c47aff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Back button */}
      <button
        onClick={() => navigate("/find-tone")}
        style={{
          alignSelf: "flex-start",
          marginBottom: "1rem",
          background: "linear-gradient(135deg, #ff69b4, #c47aff)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          fontSize: "24px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        ←
      </button>

      {!showResult ? (
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            padding: "1rem",
            borderRadius: "12px",
            textAlign: "center",
            color: "white",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <h2
            style={{
              fontWeight: "bold",
              fontSize: "18px",
              marginBottom: "1rem",
            }}
          >
            {questions[currentQuestion].question}
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}
          >
            {questions[currentQuestion].options.map((opt, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(opt.points)}
                style={{
                  padding: "0.8rem",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  background: "linear-gradient(135deg, #ff69b4, #c47aff)",
                  color: "white",
                }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            backgroundColor: "rgba(255,255,255,0.2)",
            padding: "1.5rem",
            borderRadius: "12px",
            color: "white",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <h2
            style={{
              fontWeight: "bold",
              fontSize: "20px",
              marginBottom: "1rem",
            }}
          >
            Your Undertone is:
          </h2>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{getResult()}</p>
          <button
            onClick={() => navigate("/find-tone")}
            style={{
              marginTop: "1.5rem",
              padding: "0.8rem 1.2rem",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              background: "linear-gradient(135deg, #ff69b4, #c47aff)",
              color: "white",
            }}
          >
            Back to Categories
          </button>
        </div>
      )}
    </div>
  );
}
