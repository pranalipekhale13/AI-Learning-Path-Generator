import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    grade: ""
  });

  const subjects = [
    "DSBDA",
    "CNS",
    "SMD",
    "WAD",
    "Cloud Computing",
    "Cybersecurity",
    "Data Science",
    "AI & Machine Learning",
    "Software Development",
    "Web Development",
    "software Engineering",
  ];

  const grades = ["IT", "CSE", "ECE", "MECH", "CIVIL"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store user data in localStorage for demo
    localStorage.setItem("userData", JSON.stringify(formData));
    // Navigate to test page
    navigate(`/test/${Date.now()}`);
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>🎓 Student Registration</h1>
        <p className="subtitle">Start your personalized learning journey</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Select Subject</label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">Choose a subject</option>
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Grade/Class</label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              required
            >
              <option value="">Select your grade</option>
              {grades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Start Diagnostic Test →
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;