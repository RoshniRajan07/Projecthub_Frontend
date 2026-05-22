import React from "react";

import "./Profile.css";

import {
  LayoutDashboard,
  Upload,
  Award,
  User,
  Bell,
  LogOut,
  Download,
  ExternalLink,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Profile = () => {

  const navigate = useNavigate();

  return (

    <div className="profile-page">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div>

          {/* LOGO */}

          <div className="logo">

            <div className="logo-box">
              🎓
            </div>

            <h2>
              ProjectHub<span>+</span>
            </h2>

          </div>

          {/* MENU */}

          <div className="menu">

            <div
              className="menu-item"
              onClick={() =>
                navigate("/dashboard")
              }
            >

              <LayoutDashboard size={20} />

              <span>Dashboard</span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/submit-project")
              }
            >

              <Upload size={20} />

              <span>Submit Project</span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/certificates")
              }
            >

              <Award size={20} />

              <span>Certificates</span>

            </div>

            <div
              className="menu-item active"
              onClick={() =>
                navigate("/profile")
              }
            >

              <User size={20} />

              <span>Profile</span>

            </div>

            <div className="menu-item"onClick={() => navigate("/notifications")}>

              <Bell size={20} />

              <span>Notifications</span>

            </div>

          </div>

        </div>

        {/* USER SECTION */}

        <div className="user-section">

          <div className="user">

            <div className="avatar">
              R
            </div>

            <div className="user-text">

              <h4>Roshni</h4>

              <p>Student</p>

            </div>

          </div>

          <div
  className="logout"
  onClick={() => navigate("/")}
>
  <LogOut size={16} />
  <span>Sign Out</span>
</div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="profile-main">

        {/* HEADER */}

        <div className="profile-header">

          <div className="profile-header-left">

  <h1>
    Profile
  </h1>

  <p>
    Manage your personal details and professional profiles.
  </p>

</div>
          

        </div>

        {/* PROFILE CARD */}

        <div className="profile-card">

          <div className="top-profile">

            <div className="profile-avatar">
              R
            </div>

            <div>

              <h2>Roshni</h2>

              <p>
                roshnigloriya@gmail.com
              </p>

              <span>
                Student · STU-S143
              </span>

            </div>

          </div>

          {/* FORM */}

          <div className="profile-grid">

            <div className="input-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                defaultValue="Roshni"
              />

            </div>

            <div className="input-group">

              <label>
                Email
              </label>

              <input
                type="text"
                defaultValue="roshnigloriya@gmail.com"
              />

            </div>

            <div className="input-group">

              <label>
                Department
              </label>

              <input
                type="text"
                defaultValue="Computer Science"
              />

            </div>

            <div className="input-group">

              <label>
                Enrollment Year
              </label>

              <input
                type="text"
                defaultValue="2024"
              />

            </div>

          </div>

        </div>

        {/* PROFESSIONAL CARD */}

        <div className="professional-card">

          <h2>
            Professional Profiles
          </h2>

          <p>
            Add your coding profile URLs for faculty review and portfolio.
          </p>

          {/* GITHUB */}

          <div className="profile-link-row">

            <label>
              GitHub
            </label>

            <div className="profile-link-input">

              <input
                type="text"
                defaultValue="github.com/student"
              />

              <ExternalLink
                size={18}
                className="profile-link-icon"
              />

            </div>

          </div>

          {/* LINKEDIN */}

          <div className="profile-link-row">

            <label>
              LinkedIn
            </label>

            <div className="profile-link-input">

              <input
                type="text"
                defaultValue="linkedin.com/in/student"
              />

              <ExternalLink
                size={18}
                className="profile-link-icon"
              />

            </div>

          </div>

          {/* LEETCODE */}

          <div className="profile-link-row">

            <label>
              LeetCode
            </label>

            <div className="profile-link-input">

              <input
                type="text"
                defaultValue="leetcode.com/student"
              />

              <ExternalLink
                size={18}
                className="profile-link-icon"
              />

            </div>

          </div>

          {/* HACKERRANK */}

          <div className="profile-link-row">

            <label>
              HackerRank
            </label>

            <div className="profile-link-input">

              <input
                type="text"
                defaultValue="hackerrank.com/student"
              />

              <ExternalLink
                size={18}
                className="profile-link-icon"
              />

            </div>

          </div>

          {/* PORTFOLIO */}

          <div className="profile-link-row">

            <label>
              Portfolio
            </label>

            <div className="profile-link-input">

              <input
                type="text"
                placeholder="yourportfolio.com"
              />

            </div>

          </div>

          {/* SAVE BUTTON */}

          <button
            className="save-btn"
            onClick={() =>
              alert("Saved Successfully ✅")
            }
          >
            Save Changes
          </button>

        </div>

      </main>

    </div>

  );

};

export default Profile;