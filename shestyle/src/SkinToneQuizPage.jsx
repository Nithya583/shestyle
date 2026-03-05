// SkinToneQuizPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SkinToneQuizPage() {
  const navigate = useNavigate();

  // Quiz questions with options and associated points for Light, Medium, Dark
  const questions = [
    {
      question: "1. Your natural skin color is:",
      options: [
        { text: "Pale", points: { light: 2, medium: 0, dark: 0 } },
        { text: "Beige", points: { light: 1, medium: 1, dark: 0 } },
        { text: "Olive", points: { light: 0, medium: 2, dark: 0 } },
        { text: "Brown", points: { light: 0, medium: 1, dark: 1 } },
        { text: "Dark Brown", points: { light: 0, medium: 0, dark: 2 } },
      ],
    },
    {
      question: "2. How does your skin react to the sun?",
      options: [
        { text: "Burns easily", points: { light: 2, medium: 0, dark: 0 } },
        { text: "Tans lightly", points: { light: 1, medium: 1, dark: 0 } },
        { text: "Tans well", points: { light: 0, medium: 2, dark: 0 } },
        { text: "Rarely burns", points: { light: 0, medium: 1, dark: 1 } },
        { text: "Never burns", points: { light: 0, medium: 0, dark: 2 } },
      ],
    },
    {
      question: "3. Your wrist veins look:",
      options: [
        { text: "Blue/Purple", points: { light: 2, medium: 0, dark: 0 } },
        { text: "Greenish", points: { light: 0, medium: 2, dark: 0 } },
        { text: "Mix of both", points: { light: 0, medium: 1, dark: 1 } },
        { text: "Hard to see", points: { light: 0, medium: 0, dark: 2 } },
      ],
    },
    {
      question: "4. How easily do you tan?",
      options: [
        { text: "Never", points: { light: 2, medium: 0, dark: 0 } },
        { text: "Sometimes", points: { light: 1, medium: 1, dark: 0 } },
        { text: "Easily", points: { light: 0, medium: 2, dark: 0 } },
        { text: "Very easily", points: { light: 0, medium: 1, dark: 1 } },
      ],
    },
    {
      question: "5. Which jewelry looks better on you?",
      options: [
        { text: "Silver", points: { light: 2, medium: 0, dark: 0 } },
        { text: "Gold", points: { light: 0, medium: 1, dark: 1 } },
        { text: "Both", points: { light: 0, medium: 2, dark: 0 } },
        { text: "Neither", points: { light: 0, medium: 0, dark: 2 } },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState({ light: 0, medium: 0, dark: 0 });
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (points) => {
    setScore({
      light: score.light + points.light,
      medium: score.medium + points.medium,
      dark: score.dark + points.dark,
    });

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const maxScore = Math.max(score.light, score.medium, score.dark);
    if (score.light === maxScore) return "Light";
    if (score.medium === maxScore) return "Medium";
    return "Dark";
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
      {/* Back button goes to FindTonePage */}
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
            Your Skin Tone is:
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
