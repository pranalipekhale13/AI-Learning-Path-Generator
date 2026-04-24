import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🎯 AI Learning Path
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/chatbot">AI Tutor</Link>
          <Link to="/register">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;