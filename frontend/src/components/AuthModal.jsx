import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { X, KeyRound, AlertCircle } from "lucide-react";

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [activeTab, setActiveTab] = useState("signin-tab");
  const { login, register } = useContext(AuthContext);

  // Sign In inputs
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInError, setSignInError] = useState("");

  // Sign Up inputs
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState("");
  const [signUpError, setSignUpError] = useState("");

  if (!isOpen) return null;

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setSignInError("");
    try {
      await login(signInEmail, signInPassword);
      if (onAuthSuccess) onAuthSuccess();
      onClose();
    } catch (err) {
      setSignInError(err.message);
    }
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setSignUpError("");
    if (signUpPassword !== signUpConfirmPassword) {
      setSignUpError("Passwords do not match.");
      return;
    }
    try {
      await register(signUpName, signUpEmail, signUpPassword);
      if (onAuthSuccess) onAuthSuccess();
      onClose();
    } catch (err) {
      setSignUpError(err.message);
    }
  };

  const fillTestCredentials = (email, pass) => {
    setSignInEmail(email);
    setSignInPassword(pass);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container auth-modal-container">
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="auth-tabs">
          <button
            className={`auth-tab-btn ${activeTab === "signin-tab" ? "active" : ""}`}
            onClick={() => setActiveTab("signin-tab")}
          >
            Sign In
          </button>
          <button
            className={`auth-tab-btn ${activeTab === "signup-tab" ? "active" : ""}`}
            onClick={() => setActiveTab("signup-tab")}
          >
            Sign Up
          </button>
        </div>

        {/* Sign In Tab */}
        {activeTab === "signin-tab" && (
          <div className="auth-tab-content active" id="signin-tab">
            <h2>Welcome Back</h2>
            <p className="section-subtitle">Sign in to your premium RideRent account to proceed.</p>

            <form onSubmit={handleSignInSubmit} className="modal-form">
              <div className="form-group">
                <label className="required-field">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="your.email@example.com"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="required-field">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  required
                />
              </div>

              {signInError && (
                <div className="alert alert-danger">
                  <AlertCircle size={14} /> {signInError}
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Sign In
              </button>
            </form>

            <div className="test-credentials-box">
              <h4>
                <KeyRound size={12} style={{ marginRight: 6 }} /> Quick Test Accounts
              </h4>
              <div className="test-creds-grid">
                <button
                  type="button"
                  className="btn-test-cred"
                  onClick={() => fillTestCredentials("user@riderent.com", "user123")}
                >
                  <span>User:</span> <code>user@riderent.com</code>
                </button>
                <button
                  type="button"
                  className="btn-test-cred"
                  onClick={() => fillTestCredentials("admin@riderent.com", "admin123")}
                >
                  <span>Admin:</span> <code>admin@riderent.com</code>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sign Up Tab */}
        {activeTab === "signup-tab" && (
          <div className="auth-tab-content active" id="signup-tab">
            <h2>Create Premium Account</h2>
            <p className="section-subtitle">Register to manage your bookings and unlock exclusive benefits.</p>

            <form onSubmit={handleSignUpSubmit} className="modal-form">
              <div className="form-group">
                <label className="required-field">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Alex Smith"
                  value={signUpName}
                  onChange={(e) => setSignUpName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="required-field">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="your.email@example.com"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="required-field">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Min. 6 characters"
                  minLength="6"
                  value={signUpPassword}
                  onChange={(e) => setSignUpPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="required-field">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  minLength="6"
                  value={signUpConfirmPassword}
                  onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                  required
                />
              </div>

              {signUpError && (
                <div className="alert alert-danger">
                  <AlertCircle size={14} /> {signUpError}
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Create Account
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
