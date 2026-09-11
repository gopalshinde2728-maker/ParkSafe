import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword
} from "firebase/auth";
import { auth } from "../firebase/config";

function Register() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleRegister(e){
    e.preventDefault();

    setError("");

    if(password.length < 6){
      setError("Password must be at least 6 characters.");
      return;
    }

    if(password !== confirmPassword){
      setError("Passwords do not match.");
      return;
    }

    try{
      setLoading(true);

      await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      navigate("/dashboard");
    }catch(err){

      switch(err.code){
        case "auth/email-already-in-use":
          setError("Email already registered.");
          break;

        case "auth/invalid-email":
          setError("Invalid email address.");
          break;

        default:
          setError("Registration failed.");
      }

    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-glow"></div>

      <div className="auth-card glass-card">

        <div className="logo-circle">??</div>

        <h1 className="auth-title">
          Create Account
        </h1>

        <p className="auth-subtitle">
          Join ParkSafe Today
        </p>

        <form
          onSubmit={handleRegister}
          className="auth-form"
        >

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>
              setPassword(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e)=>
              setConfirmPassword(e.target.value)
            }
          />

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
