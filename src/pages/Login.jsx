import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      onLogin();
      navigate("/");
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1 className="brand">MOVIEHUB</h1>
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to continue watching</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="auth-btn" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="divider"><span>OR</span></div>

        <button className="google-btn" disabled={loading}>
          Continue with Google
        </button>

        <div className="switch-text">
          New here? <Link to="/signup">Create account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
