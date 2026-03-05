// SkinTypeQuizPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SkinTypeQuizPage() {
  const navigate = useNavigate();

  // Questions with options and points
  const questions = [
    {
      question: "1. How does your skin feel most of the time?",
      options: [
        {
          text: "Oily",
          points: { oily: 2, dry: 0, combination: 0, normal: 0 },
        },
        { text: "Dry", points: { oily: 0, dry: 2, combination: 0, normal: 0 } },
        {
          text: "Combination",
          points: { oily: 0, dry: 0, combination: 2, normal: 0 },
        },
        {
          text: "Normal",
          points: { oily: 0, dry: 0, combination: 0, normal: 2 },
        },
      ],
    },
    {
      question: "2. How often do you get acne or breakouts?",
      options: [
        {
          text: "Frequently",
          points: { oily: 2, dry: 0, combination: 0, normal: 0 },
        },
        {
          text: "Rarely",
          points: { oily: 0, dry: 0, combination: 0, normal: 2 },
        },
        {
          text: "Sometimes",
          points: { oily: 0, dry: 0, combination: 2, normal: 0 },
        },
        {
          text: "Never",
          points: { oily: 0, dry: 2, combination: 0, normal: 0 },
        },
      ],
    },
    {
      question: "3. How does your skin feel after cleansing?",
      options: [
        {
          text: "Tight/Dry",
          points: { oily: 0, dry: 2, combination: 0, normal: 0 },
        },
        {
          text: "Shiny/Oily",
          points: { oily: 2, dry: 0, combination: 0, normal: 0 },
        },
        {
          text: "Oily in T-zone",
          points: { oily: 0, dry: 0, combination: 2, normal: 0 },
        },
        {
          text: "Comfortable",
          points: { oily: 0, dry: 0, combination: 0, normal: 2 },
        },
      ],
    },
    {
      question: "4. How large are your pores?",
      options: [
        {
          text: "Large",
          points: { oily: 2, dry: 0, combination: 0, normal: 0 },
        },
        {
          text: "Small/Tight",
          points: { oily: 0, dry: 2, combination: 0, normal: 0 },
        },
        {
          text: "Mixed",
          points: { oily: 0, dry: 0, combination: 2, normal: 0 },
        },
        {
          text: "Medium",
          points: { oily: 0, dry: 0, combination: 0, normal: 2 },
        },
      ],
    },
    {
      question: "5. How often does your skin get shiny/oily?",
      options: [
        {
          text: "All day",
          points: { oily: 2, dry: 0, combination: 0, normal: 0 },
        },
        {
          text: "Rarely",
          points: { oily: 0, dry: 2, combination: 0, normal: 0 },
        },
        {
          text: "Mostly T-zone",
          points: { oily: 0, dry: 0, combination: 2, normal: 0 },
        },
        {
          text: "Never",
          points: { oily: 0, dry: 0, combination: 0, normal: 2 },
        },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState({
    oily: 0,
    dry: 0,
    combination: 0,
    normal: 0,
  });
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (points) => {
    setScore({
      oily: score.oily + points.oily,
      dry: score.dry + points.dry,
      combination: score.combination + points.combination,
      normal: score.normal + points.normal,
    });

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const maxScore = Math.max(
      score.oily,
      score.dry,
      score.combination,
      score.normal
    );
    if (score.oily === maxScore) return "Oily";
    if (score.dry === maxScore) return "Dry";
    if (score.combination === maxScore) return "Combination";
    return "Normal";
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
            Your Skin Type is:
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
