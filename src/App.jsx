import React, { useState } from "react";

const questions = [
  {
    question: "What color is the sky on a clear day?",
    options: ["Green", "Blue", "Yellow", "Red"],
    answer: "Blue",
  },
  {
    question: "How many days are in a week?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4",
  },
  {
    question: "What do bees make?",
    options: ["Honey", "Milk", "Bread", "Oil"],
    answer: "Honey",
  },
  {
    question: "What is the opposite of cold?",
    options: ["Hot", "Wet", "Slow", "Soft"],
    answer: "Hot",
  },
  {
    question: "Which planet do we live on?",
    options: ["Mars", "Venus", "Earth", "Jupiter"],
    answer: "Earth",
  },
  {
    question: "What is a baby cat called?",
    options: ["Puppy", "Kitten", "Cub", "Chick"],
    answer: "Kitten",
  },
  {
    question: "What do you use to write?",
    options: ["Pen", "Plate", "Pillow", "Shoe"],
    answer: "Pen",
  },
  {
    question: "How many legs does a spider have?",
    options: ["4", "6", "8", "10"],
    answer: "8",
  },
  {
    question: "What do you drink when you're thirsty?",
    options: ["Sand", "Water", "Smoke", "Paper"],
    answer: "Water",
  },
];

export default function QuizApp() {
  const [userData, setUserData] = useState({ name: "", number: "" });
  const [quizStarted, setQuizStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

  const current = questions[index];

  // -------------------------------
  // Handle Form Input
  // -------------------------------
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleStart = (e) => {
    e.preventDefault();
    if (userData.name.trim() === "" || userData.number.trim() === "") {
      alert("Please enter both Name and Number!");
      return;
    }
    setQuizStarted(true);
  };

  // -------------------------------
  // Quiz Handlers
  // -------------------------------
  const handleOptionClick = (option) => {
    setSelected(option);
    if (option === current.answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelected("");
    setIndex(index + 1);
  };

  // -------------------------------
  // Render Form if quiz not started
  // -------------------------------
  if (!quizStarted) {
    return (
      <div className="form-container">
        <h1 className="title">Welcome to Easy Quiz</h1>
        <form onSubmit={handleStart} className="user-form">
          <input
            type="text"
            name="name"
            placeholder="Enter your Name"
            value={userData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="number"
            placeholder="Enter your Number"
            value={userData.number}
            onChange={handleChange}
            required
          />
          <button type="submit" className="start-btn">
            Start Quiz →
          </button>
        </form>
      </div>
    );
  }

  // -------------------------------
  // Render Final Score
  // -------------------------------
  if (index === questions.length) {
    return (
      <div className="quiz-container">
        <h1 className="title">Quiz Finished 🎉</h1>
        <h2 className="score">
          {userData.name}, Your Score: {score} / {questions.length}
        </h2>
      </div>
    );
  }

  // -------------------------------
  // Render Quiz Questions
  // -------------------------------
  return (
    <div className="quiz-container">
      <h1 className="title">Easy Quiz</h1>

      <div className="question-box">
        <h2>{index + 1}. {current.question}</h2>
        <div className="options">
          {current.options.map((option, i) => (
            <button
              key={i}
              className={`option-btn ${
                selected === option
                  ? option === current.answer
                    ? "correct"
                    : "wrong"
                  : ""
              }`}
              onClick={() => handleOptionClick(option)}
              disabled={selected !== ""}
            >
              {option}
            </button>
          ))}
        </div>

        {selected !== "" && (
          <button className="next-btn" onClick={nextQuestion}>
            Next Question →
          </button>
        )}
      </div>
    </div>
  );
}
