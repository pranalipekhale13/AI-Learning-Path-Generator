import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Test() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes
  const [showResults, setShowResults] = useState(false);

  // Sample questions - in production, these would come from an API
  const questions = [
    {
      id: 1,
      question: "What is the SI unit of force?",
      options: ["Joule", "Watt", "Newton", "Pascal"],
      correct: 2
    },
    {
      id: 2,
      question: "Which law states that force equals mass times acceleration?",
      options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Hooke's Law"],
      correct: 1
    },
    {
      id: 3,
      question: "What is the formula for kinetic energy?",
      options: ["KE = mv", "KE = ½mv²", "KE = mgh", "KE = Fd"],
      correct: 1
    },
    {
      id: 4,
      question: "Which material has the highest electrical conductivity?",
      options: ["Gold", "Copper", "Silver", "Aluminum"],
      correct: 2
    },
    {
      id: 5,
      question: "What is the unit of electrical resistance?",
      options: ["Volt", "Ampere", "Ohm", "Watt"],
      correct: 2
    },
    {
      id: 6,
      question: "In a series circuit, the total resistance is:",
      options: ["Greater than the largest resistor", "Equal to the smallest resistor", "Less than the smallest resistor", "Equal to the sum of all resistances"],
      correct: 3
    },
    {
      id: 7,
      question: "What does Ohm's Law state?",
      options: ["V = IR", "P = IV", "R = P/I", "I = P/V"],
      correct: 0
    },
    {
      id: 8,
      question: "Which type of bridge structure uses triangular components?",
      options: ["Arch Bridge", "Suspension Bridge", "Truss Bridge", "Beam Bridge"],
      correct: 2
    },
    {
      id: 9,
      question: "What is the efficiency of a heat engine that converts 400J of heat into 100J of work?",
      options: ["25%", "40%", "50%", "75%"],
      correct: 0
    },
    {
      id: 10,
      question: "Which programming language is most commonly used for embedded systems?",
      options: ["Python", "Java", "C/C++", "JavaScript"],
      correct: 2
    }
  ];

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleAnswer = (optionIndex) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let score = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.correct) {
        score++;
      }
    });

    // Store results
    const results = {
      score,
      total: questions.length,
      answers,
      timestamp: Date.now()
    };
    localStorage.setItem("testResults", JSON.stringify(results));
    setShowResults(true);
    navigate("/plan");
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="test-container">
      <div className="test-header">
        <div className="test-info">
          <h2>📝 Diagnostic Test</h2>
          <p>Question {currentQuestion + 1} of {questions.length}</p>
        </div>
        <div className="timer">
          ⏱️ Time Left: {formatTime(timeLeft)}
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="question-card">
        <h3>{questions[currentQuestion].question}</h3>
        <div className="options">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${answers[currentQuestion] === index ? "selected" : ""}`}
              onClick={() => handleAnswer(index)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="test-navigation">
        <button
          className="btn-secondary"
          onClick={handlePrev}
          disabled={currentQuestion === 0}
        >
          ← Previous
        </button>
        <div className="question-dots">
          {questions.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentQuestion ? "active" : ""} ${answers[index] !== undefined ? "answered" : ""}`}
              onClick={() => setCurrentQuestion(index)}
            ></span>
          ))}
        </div>
        {currentQuestion === questions.length - 1 ? (
          <button className="btn-primary" onClick={handleSubmit}>
            Submit Test ✓
          </button>
        ) : (
          <button className="btn-primary" onClick={handleNext}>
            Next →
          </button>
        )}
      </div>
    </div>
  );
}

export default Test;