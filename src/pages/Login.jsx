import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/config";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      navigate("/dashboard");
    } catch (err) {
      switch (err.code) {
        case "auth/user-not-found":
          setError("No account found with this email.");
          break;
        case "auth/wrong-password":
          setError("Incorrect password.");
          break;
        case "auth/invalid-email":
          setError("Invalid email address.");
          break;
        default:
          setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Enter your email first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());

      setSuccess(
        "Password reset email sent successfully."
      );
    } catch {
      setError("Unable to send reset email.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-glow"></div>

      <div className="auth-card glass-card">

        <div className="logo-circle">P</div>

        <h1 className="auth-title">
          ParkSafe
        </h1>

        <p className="auth-subtitle">
          Park it. Remember it. Find it.
        </p>

        <form
          onSubmit={handleLogin}
          className="auth-form"
        >
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {success && (
            <div className="auth-success">
              {success}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>

          <div
            style={{
              textAlign: "right",
              marginTop: "12px",
            }}
          >
            <button
              type="button"
              onClick={handleForgotPassword}
              style={{
                background: "none",
                border: "none",
                color: "#3b82f6",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              Forgot Password?
            </button>
          </div>
        </form>

        <div
          style={{
            marginTop: "24px",
            textAlign: "center",
          }}
        >
          <span>
            Don't have an account?
          </span>

          <Link
            to="/register"
            style={{
              marginLeft: "8px",
              fontWeight: "700",
              color: "#3b82f6",
              textDecoration: "none",
            }}
          >
            Create Account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
