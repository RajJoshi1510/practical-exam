import React from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="auth-card p-5 w-100 mx-auto" style={{ maxWidth: '800px' }}>
            <div className="d-flex align-items-center mb-5">
              <div 
                className="rounded-circle bg-secondary d-flex align-items-center justify-content-center text-white fw-bold me-4"
                style={{ width: '100px', height: '100px', fontSize: '2.5rem' }}
              >
                U
              </div>
              <div>
                <h1 className="fw-bold mb-1">User Profile</h1>
                <p className="text-muted mb-0">Premium Member Since 2024</p>
              </div>
            </div>

            <div className="row g-4 mb-5">
              <div className="col-md-6">
                <div className="p-4 rounded bg-dark border border-secondary">
                  <h6 className="text-muted small text-uppercase mb-2">Email Address</h6>
                  <p className="mb-0 fw-bold">admin@moviehub.com</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-4 rounded bg-dark border border-secondary">
                  <h6 className="text-muted small text-uppercase mb-2">Subscription Plan</h6>
                  <p className="mb-0 fw-bold text-warning">Ultra HD Premium</p>
                </div>
              </div>
            </div>

            <h4 className="fw-bold mb-4">Account Settings</h4>
            <div className="list-group list-group-flush bg-transparent mb-5">
              <button className="list-group-item list-group-item-action bg-transparent text-white border-secondary py-3 px-0 d-flex justify-content-between align-items-center">
                <span>Manage Payment Info</span>
                <i className="bi bi-chevron-right"></i>
              </button>
              <button className="list-group-item list-group-item-action bg-transparent text-white border-secondary py-3 px-0 d-flex justify-content-between align-items-center">
                <span>Change Password</span>
                <i className="bi bi-chevron-right"></i>
              </button>
              <button className="list-group-item list-group-item-action bg-transparent text-white border-secondary py-3 px-0 d-flex justify-content-between align-items-center">
                <span>Privacy & Security</span>
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>

            <button className="btn btn-outline-danger px-5 py-2 fw-bold" onClick={logout}>
              Sign Out from All Devices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
