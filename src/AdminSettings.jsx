import React from "react";
import "./AdminSettings.css";

import {
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Clock,
  Download
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const auditLogs = [
  {
    id: 1,
    title: "User Created",
    desc: "Created student 'Emily Davis' · by Admin User",
    time: "10 min ago"
  },
  {
    id: 2,
    title: "Settings Updated",
    desc: "Max file size changed to 50MB · by Admin User",
    time: "2 hours ago"
  },
  {
    id: 3,
    title: "Faculty Assigned",
    desc: "Dr. Lee assigned to AI/ML group · by Admin User",
    time: "1 day ago"
  },
  {
    id: 4,
    title: "Deadline Updated",
    desc: "ML submission deadline set to Mar 15 · by Admin User",
    time: "1 day ago"
  },
  {
    id: 5,
    title: "User Deleted",
    desc: "Removed inactive account STU-099 · by Admin User",
    time: "3 days ago"
  }
];

const AdminSettings = () => {

  const navigate = useNavigate();

  return (

    <div className="faculty-page">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub<span>+</span></h2>
          </div>

          <div className="menu">

            <div
              className="menu-item"
              onClick={() => navigate("/admin-dashboard")}
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </div>

            <div
              className="menu-item"
              onClick={() => navigate("/manage-users")}
            >
              <Users size={20} />
              <span>Manage Users</span>
            </div>

            <div className="menu-item active">
              <Settings size={20} />
              <span>Settings</span>
            </div>

            <div
              className="menu-item"
              onClick={() => navigate("/admin-notifications")}
            >
              <Bell size={20} />
              <span>Notifications</span>
            </div>

          </div>
        </div>

        <div className="user-section">
          <div className="user">
            <div className="avatar">A</div>
            <div className="user-text">
              <h4>Admin</h4>
              <p>Admin</p>
            </div>
          </div>
          <div className="logout" onClick={() => navigate("/")}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </div>
        </div>

      </aside>

      {/* MAIN */}
      <main className="faculty-main">

        {/* HEADER - exact same as AdminDashboard */}
        <div className="faculty-header">
          <div>
            <h1>System Settings</h1>
            <p>Configure submission rules, deadlines, and system preferences.</p>
          </div>
        </div>

        {/* SUBMISSION CONFIGURATION */}
        <div className="settings-card">
          <h2>Submission Configuration</h2>
          <div className="settings-grid">

            <div className="form-group">
              <label>Max File Size (MB)</label>
              <input type="number" defaultValue="25" />
            </div>

            <div className="form-group">
              <label>Allowed File Types</label>
              <input type="text" defaultValue="PDF, ZIP, DOC, DOCX" />
            </div>

            <div className="form-group">
              <label>Submission Deadline</label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>Max Resubmissions</label>
              <input type="number" defaultValue="3" />
            </div>

          </div>
        </div>

        {/* FACULTY ASSIGNMENT */}
        <div className="settings-card">
          <h2>Faculty Assignment</h2>
          <p className="sub-text">Assign faculty to subjects or student groups.</p>

          <div className="settings-grid">

            <div className="form-group">
              <label>Faculty Member</label>
              <div className="select-box">
                <select>
                  <option>Select faculty</option>
                  <option>Dr. Wilson</option>
                  <option>Dr. Smith</option>
                  <option>Dr. John</option>
                </select>
                <ChevronDown size={20} />
              </div>
            </div>

            <div className="form-group">
              <label>Subject / Group</label>
              <div className="select-box">
                <select>
                  <option>Select subject</option>
                  <option>AI & ML</option>
                  <option>Web Development</option>
                  <option>IoT Projects</option>
                </select>
                <ChevronDown size={20} />
              </div>
            </div>

          </div>

          <button className="assign-btn">Assign Faculty</button>
        </div>

        {/* AUDIT LOG */}
        <div className="settings-card audit-card">

          <div className="audit-header">
            <div className="audit-title">
              <ShieldCheck size={22} className="audit-icon" />
              <h2>Audit Log</h2>
            </div>
            
          </div>

          <div className="audit-list">
            {auditLogs.map((log) => (
              <div className="audit-item" key={log.id}>
                <div className="audit-left">
                  <Clock size={18} className="audit-clock" />
                  <div>
                    <span className="audit-item-title">{log.title}</span>
                    <p className="audit-item-desc">{log.desc}</p>
                  </div>
                </div>
                <span className="audit-time">{log.time}</span>
              </div>
            ))}
          </div>

        </div>

      </main>

    </div>

  );

};

export default AdminSettings;
