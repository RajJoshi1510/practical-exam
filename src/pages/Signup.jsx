import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signup = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1 className="brand">MOVIEHUB</h1>
        <h2>Create Account</h2>
        <p className="subtitle">Join MovieHub today</p>

        <input
          type="email"
          placeholder="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={signup}>
          Sign Up
        </button>

        <div className="switch-text">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
