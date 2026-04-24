import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Plan() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    // Get test results
    const results = JSON.parse(localStorage.getItem("testResults") || "{}");
    const userData = JSON.parse(localStorage.getItem("userData") || "{}");

    // Simulate AI analysis
    setTimeout(() => {
      const score = results.score || 0;
      const total = results.total || 10;
      const percentage = (score / total) * 100;

      // Generate AI analysis based on score
      const newAnalysis = {
        score,
        total,
        percentage,
        user: userData,
        weakTopics: getWeakTopics(score),
        strongTopics: getStrongTopics(score),
        improvementAreas: getImprovementAreas(score),
        studyPlan: generateStudyPlan(score)
      };
      setAnalysis(newAnalysis);
      setLoading(false);
    }, 2000);
  }, []);

  const getWeakTopics = (score) => {
    if (score < 4) {
      return ["Algebra Basics", "Linear Equations", "Percentages"];
    } else if (score < 7) {
      return ["Linear Equations", "Percentages"];
    } else {
      return ["Advanced Problem Solving"];
    }
  };

  const getStrongTopics = (score) => {
    if (score < 4) {
      return ["Basic Arithmetic"];
    } else if (score < 7) {
      return ["Basic Arithmetic", "Square Roots"];
    } else {
      return ["Algebra", "Problem Solving", "Number Theory"];
    }
  };

  const getImprovementAreas = (score) => {
    if (score < 4) {
      return ["Focus on fundamentals", "Practice daily basics", "Use visual learning"];
    } else if (score < 7) {
      return ["Solve more practice problems", "Review formulas", "Time management"];
    } else {
      return ["Challenge with advanced problems", "Teach others to solidify"];
    }
  };

  const generateStudyPlan = (score) => {
    const plan = [];
    const topics = [
      "Basic Concepts Review",
      "Foundation Building",
      "Practice Problems",
      "Topic Mastery",
      "Mixed Review",
      "Advanced Applications",
      "Mock Tests",
      "Weak Area Focus",
      "Speed & Accuracy",
      "Final Assessment"
    ];

    for (let week = 1; week <= 4; week++) {
      const weekTopics = [];
      for (let day = 1; day <= 7; day++) {
        const dayIndex = (week - 1) * 7 + day - 1;
        weekTopics.push({
          day: `Day ${day}`,
          topic: topics[dayIndex % topics.length],
          duration: "45 mins",
          status: dayIndex < 7 ? "completed" : dayIndex < 14 ? "current" : "upcoming"
        });
      }
      plan.push({
        week: `Week ${week}`,
        days: weekTopics
      });
    }
    return plan;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>🤖 AI is Analyzing Your Results...</h2>
        <p>Identifying your strengths and weaknesses</p>
        <p>Creating your personalized study plan</p>
      </div>
    );
  }

  return (
    <div className="plan-container">
      <div className="results-header">
        <h1>🎯 Your Personalized Learning Path</h1>
        <p className="subtitle">AI-powered analysis and 30-day study plan</p>
      </div>

      {/* Score Card */}
      <div className="score-card">
        <div className="score-circle">
          <span className="score-number">{analysis.percentage}%</span>
          <span className="score-label">Score</span>
        </div>
        <div className="score-details">
          <h3>Test Results: {analysis.score}/{analysis.total} Correct</h3>
          <p>Based on your diagnostic test in {analysis.user.subject || "Mathematics"}</p>
        </div>
      </div>

      {/* Analysis Section */}
      <div className="analysis-grid">
        <div className="analysis-card weak">
          <h3>⚠️ Weak Topics</h3>
          <ul>
            {analysis.weakTopics.map((topic, i) => (
              <li key={i}>{topic}</li>
            ))}
          </ul>
        </div>
        <div className="analysis-card strong">
          <h3>✅ Strong Topics</h3>
          <ul>
            {analysis.strongTopics.map((topic, i) => (
              <li key={i}>{topic}</li>
            ))}
          </ul>
        </div>
        <div className="analysis-card improve">
          <h3>💡 Improvement Tips</h3>
          <ul>
            {analysis.improvementAreas.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 30-Day Study Plan */}
      <div className="study-plan">
        <h2>📅 30-Day Study Plan</h2>
        {analysis.studyPlan.map((week, weekIndex) => (
          <div key={weekIndex} className="week-section">
            <h3 className="week-title">{week.week}</h3>
            <div className="days-grid">
              {week.days.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`day-card ${day.status}`}
                >
                  <span className="day-name">{day.day}</span>
                  <span className="day-topic">{day.topic}</span>
                  <span className="day-duration">{day.duration}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="btn-primary" onClick={() => alert("Study plan saved!")}>
          💾 Save Study Plan
        </button>
        <button className="btn-secondary" onClick={() => navigate("/register")}>
          🔄 Start New Test
        </button>
      </div>
    </div>
  );
}

export default Plan;