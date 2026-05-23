import React, { useState } from "react";
import "./Profile.css";
import {
  LayoutDashboard, Upload, Award, User, Bell, LogOut, ExternalLink, ChevronDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "Roshni",
    email: "roshnigloriya@gmail.com",
    department: "Computer Science",
    section: "A",
    enrollmentYear: "2024",
    github: "github.com/student",
    linkedin: "linkedin.com/in/student",
    leetcode: "leetcode.com/student",
    hackerrank: "hackerrank.com/student",
    portfolio: "",
  });

  const [sectionOpen, setSectionOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectStyle = {
    width: "100%",
    border: "1px solid #d1d5db",
    borderRadius: "14px",
    padding: "14px 40px 14px 14px",
    fontSize: "14px",
    outline: "none",
    background: "white",
    color: "#111827",
    boxSizing: "border-box",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    cursor: "pointer",
    fontFamily: "Poppins, sans-serif",
  };

  return (
    <div className="profile-page">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub<span>+</span></h2>
          </div>
          <div className="menu">
            <div className="menu-item" onClick={() => navigate("/dashboard")}><LayoutDashboard size={20} /><span>Dashboard</span></div>
            <div className="menu-item" onClick={() => navigate("/submit-project")}><Upload size={20} /><span>Submit Project</span></div>
            <div className="menu-item" onClick={() => navigate("/certificates")}><Award size={20} /><span>Certificates</span></div>
            <div className="menu-item active" onClick={() => navigate("/profile")}><User size={20} /><span>Profile</span></div>
            <div className="menu-item" onClick={() => navigate("/notifications")}><Bell size={20} /><span>Notifications</span></div>
          </div>
        </div>
        <div className="user-section">
          <div className="user">
            <div className="avatar">R</div>
            <div className="user-text"><h4>Roshni</h4><p>Student</p></div>
          </div>
          <div className="logout" onClick={() => navigate("/")}><LogOut size={16} /><span>Sign Out</span></div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="profile-main">

        {/* HEADER */}
        <div className="profile-header">
          <div className="profile-header-left">
            <h1>Profile</h1>
            <p>Manage your personal details and professional profiles.</p>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="profile-card">
          <div className="top-profile">
            <div className="profile-avatar">R</div>
            <div>
              <h2>{formData.fullName}</h2>
              <p>{formData.email}</p>
              <span>Student · STU-S143</span>
            </div>
          </div>

          {/* FORM */}
          <div className="profile-grid">

            {/* Full Name */}
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email</label>
              <input type="text" name="email" value={formData.email} onChange={handleChange} />
            </div>

          </div>

          {/* Department + Section + Enrollment Year - 3 columns */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 0.6fr 1fr", gap: "20px", marginTop: "4px" }}>

            {/* Department */}
            <div className="input-group">
              <label>Department</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} />
            </div>

            {/* Section */}
            <div className="input-group">
              <label>Section</label>
              <div style={{ position: "relative" }}>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  style={selectStyle}
                >
                  <option value="">-</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
                <ChevronDown size={18} style={{
                  position: "absolute", right: "10px", top: "50%",
                  transform: "translateY(-50%)", pointerEvents: "none", color: "#6b7280"
                }} />
              </div>
            </div>

            {/* Enrollment Year */}
            <div className="input-group">
              <label>Enrollment Year</label>
              <input type="text" name="enrollmentYear" value={formData.enrollmentYear} onChange={handleChange} />
            </div>

          </div>
        </div>

        {/* PROFESSIONAL CARD */}
        <div className="professional-card">
          <h2>Professional Profiles</h2>
          <p>Add your coding profile URLs for faculty review and portfolio.</p>

          <div className="profile-link-row">
            <label>GitHub</label>
            <div className="profile-link-input">
              <input type="text" name="github" value={formData.github} onChange={handleChange} />
              <ExternalLink size={18} className="profile-link-icon" />
            </div>
          </div>

          <div className="profile-link-row">
            <label>LinkedIn</label>
            <div className="profile-link-input">
              <input type="text" name="linkedin" value={formData.linkedin} onChange={handleChange} />
              <ExternalLink size={18} className="profile-link-icon" />
            </div>
          </div>

          <div className="profile-link-row">
            <label>LeetCode</label>
            <div className="profile-link-input">
              <input type="text" name="leetcode" value={formData.leetcode} onChange={handleChange} />
              <ExternalLink size={18} className="profile-link-icon" />
            </div>
          </div>

          <div className="profile-link-row">
            <label>HackerRank</label>
            <div className="profile-link-input">
              <input type="text" name="hackerrank" value={formData.hackerrank} onChange={handleChange} />
              <ExternalLink size={18} className="profile-link-icon" />
            </div>
          </div>

          <div className="profile-link-row">
            <label>Portfolio</label>
            <div className="profile-link-input">
              <input type="text" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="yourportfolio.com" />
            </div>
          </div>

          <button className="save-btn" onClick={() => alert("Saved Successfully ✅")}>
            Save Changes
          </button>
        </div>

      </main>
    </div>
  );
};

export default Profile;
