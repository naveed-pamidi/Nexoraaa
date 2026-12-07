
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import GoogleSignInButton from "../components/GoogleSignInButton";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = (result) => {
    const role = result.user?.role;

    if (role === "admin") {
      navigate("/admin", { replace: true });
    } else if (role === "recruiter" || role === "hr") {
      navigate("/hr/dashboard", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      setMessage({
        text: "Login successful! Redirecting...",
        type: "success",
      });

      setTimeout(() => navigate("/portal"), 600);
    } catch (error) {
      console.error("Login error:", error.response?.data || error);

      const errMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Login failed. Check your email and password.";

      setMessage({
        text: typeof errMsg === "object"
          ? JSON.stringify(errMsg)
          : errMsg,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* Left image section */}
      <section className="auth-visual">
        <img
          className="auth-visual-image"
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
          alt="Professionals collaborating in a modern workplace"
        />

        <div className="auth-visual-overlay" />

        <div className="visual-content">
          <div className="visual-brand">
            <span className="visual-brand-icon">N</span>
            <span>Nexora</span>
          </div>

          <div className="visual-message">
            <span className="visual-tag">YOUR CAREER STARTS HERE</span>

            <h1>
              Discover your
              <br />
              next <span>big opportunity.</span>
            </h1>

            <p>
              Connect with opportunities, showcase your skills
              and build the career you've always wanted.
            </p>

            <div className="visual-points">
              <span>✓ Find meaningful opportunities</span>
              <span>✓ Build your professional profile</span>
              <span>✓ Prepare with AI-powered tools</span>
            </div>
          </div>

          <div className="visual-footer">
            <span>Build your future with Nexora.</span>
            <span>Careers. Connections. Growth.</span>
          </div>
        </div>
      </section>

      {/* Right login section */}
      <section className="auth-form-section">
        <div className="auth-card">

          <div className="brand-header">
            <h1 className="logo">Nexora<span>.</span></h1>
            <span className="login-label">WELCOME BACK</span>
          </div>

          <p className="subtitle">
            Sign in to continue your professional journey.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="forgot-password-row">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <span>→</span>}
            </button>
          </form>

          {message.text && (
            <div className={`message-banner ${message.type}`}>
              {message.text}
            </div>
          )}

          <div className="divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <GoogleSignInButton onSuccess={handleGoogleSuccess} />

          <div className="signup-section">
            <p>Don't have an account?</p>
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>
          </div>

          <div className="recruiter-section">
            <div className="recruiter-icon">✦</div>
            <div className="recruiter-content">
              <strong>Hiring talent for your company?</strong>
              <span>Access your recruiter workspace.</span>
            </div>

            <button
              type="button"
              onClick={() => navigate("/hr/login")}
            >
              Recruiter Login →
            </button>
          </div>

          <p className="auth-copyright">
            © {new Date().getFullYear()} Nexora. All rights reserved.
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;
