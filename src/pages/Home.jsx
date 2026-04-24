import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>🎯 AI-Powered Learning Path Generator</h1>
        <p className="hero-subtitle">
          Identify your knowledge gaps and get a personalized 30-day study plan
        </p>
        <Link to="/register" className="btn-primary btn-large">
          Start Your Journey →
        </Link>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Smart Diagnostic Test</h3>
          <p>15-minute AI-powered test to assess your current knowledge level</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🤖</div>
          <h3>AI Analysis</h3>
          <p>Advanced AI identifies your weak topics, strong areas, and improvement zones</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h3>30-Day Study Plan</h3>
          <p>Personalized study plan with daily goals, videos, and practice questions</p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat">
          <span className="stat-number">15</span>
          <span className="stat-label">Minutes Test</span>
        </div>
        <div className="stat">
          <span className="stat-number">30</span>
          <span className="stat-label">Day Plan</span>
        </div>
        <div className="stat">
          <span className="stat-number">100%</span>
          <span className="stat-label">Personalized</span>
        </div>
      </div>

      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Register</h4>
            <p>Sign up with your details and select your subject</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Take Test</h4>
            <p>Complete the 15-minute diagnostic test</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Get Analysis</h4>
            <p>AI analyzes your results and identifies gaps</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h4>Follow Plan</h4>
            <p>Start your personalized 30-day study journey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;