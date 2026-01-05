import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("auth"));

  useEffect(() => {
    const checkAuth = () => {
      setIsAuth(!!localStorage.getItem("auth"));
    };
    window.addEventListener("storage", checkAuth);
    // Poll for changes locally (since storage event only fires on other tabs)
    const interval = setInterval(checkAuth, 1000);
    return () => {
      window.removeEventListener("storage", checkAuth);
      clearInterval(interval);
    };
  }, []);

  return (
    <nav className="navbar navbar-expand navbar-dark navbar-custom">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">🎬 MOVIEHUB</Link>
        
        <div className="navbar-nav ms-auto align-items-center">
          <Link to="/search" className="nav-link me-3">
            <i className="bi bi-search"></i> Search
          </Link>
          
          {isAuth ? (
            <Link to="/profile" className="btn btn-netflix-outline">
              Profile
            </Link>
          ) : (
            <Link to="/login" className="btn btn-netflix">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
