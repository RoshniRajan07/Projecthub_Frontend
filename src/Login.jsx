import React, { useState } from "react";
import "./Login.css";

import {
  GraduationCap,
  BookOpen,
  Shield,
  Eye,
  EyeOff,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  /* LOGIN */

  const handleLogin = () => {

    if(role === "student"){
      navigate("/dashboard");
    }

    else if(role === "faculty"){
      navigate("/faculty-dashboard");
    }

    else if(role === "admin"){
      navigate("/admin-dashboard");
    }

  };

  return (

    <div className="login-page">

      {/* LEFT SIDE */}

      <div className="login-left">

        {/* LOGO */}

        <div
          className="logo"
          onClick={() => navigate("/")}
        >

          <div className="logo-box">
            🎓
          </div>

          <h1>
            ProjectHub+
          </h1>

        </div>

        {/* DESCRIPTION */}

        <p className="left-description">

          A unified portal for student project submissions,
          certificate verification, and academic portfolio
          management.

        </p>

        {/* FEATURES */}

        <ul className="feature-list">

          <li>
            Submit & track project submissions
          </li>

          <li>
            Certificate verification workflow
          </li>

          <li>
            Professional profile integration
          </li>

          <li>
            Faculty review & grading system
          </li>

        </ul>

      </div>

      {/* RIGHT SIDE */}

      <div className="login-right">

        <h2>
          Welcome back
        </h2>

        <p className="subtitle">
          Sign in to your account to continue
        </p>

        {/* ROLES */}

        <div className="roles">

          {/* STUDENT */}

          <div
            className={
              role === "student"
                ? "role active"
                : "role"
            }

            onClick={() => setRole("student")}
          >

            <GraduationCap size={22} />

            <span>
              Student
            </span>

          </div>

          {/* FACULTY */}

          <div
            className={
              role === "faculty"
                ? "role active"
                : "role"
            }

            onClick={() => setRole("faculty")}
          >

            <BookOpen size={22} />

            <span>
              Faculty
            </span>

          </div>

          {/* ADMIN */}

          <div
            className={
              role === "admin"
                ? "role active"
                : "role"
            }

            onClick={() => setRole("admin")}
          >

            <Shield size={22} />

            <span>
              Admin
            </span>

          </div>

        </div>

        {/* FORM */}

        <div className="form">

          {/* EMAIL */}

          <label>
            Email
          </label>

          <input
            type="email"

            placeholder="you@university.edu"

            value={email}

            onChange={(e) =>
              setEmail(e.target.value)
            }

            autoComplete="off"
          />

          {/* PASSWORD */}

          <label>
            Password
          </label>

          <div className="password-box">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }

              placeholder="Enter your password"

              value={password}

              onChange={(e) =>
                setPassword(e.target.value)
              }

              autoComplete="new-password"

              name="password-field"
            />

            <span
              className="eye-icon"

              onClick={() =>
                setShowPassword(!showPassword)
              }
            >

              {
                showPassword
                  ? <EyeOff size={18} />
                  : <Eye size={18} />
              }

            </span>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="button"

            className="login-btn"

            onClick={handleLogin}
          >

            Sign In as {role}

          </button>

          {/* DEMO */}

          <p className="demo">

            Demo: Click sign in with any role
            to explore

          </p>

        </div>

      </div>

    </div>
  );
}