import React from "react";
import "./Dashboard.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Upload,
  Award,
  User,
  Bell,
  Download,
  FileText,
  CheckCircle,
  Clock,
  LogOut
} from "lucide-react";

export default function Dashboard() {

  const navigate = useNavigate();
  const submissions =
  
  JSON.parse(localStorage.getItem("submissions")) || [];
  /* ===================================
   EXPORT PDF
=================================== */

const handleExportPDF = () => {

  const doc = new jsPDF();

  /* TITLE */

  doc.setFontSize(20);

  doc.text(
    "Student Academic Report",
    14,
    20
  );

  /* DATE */

  doc.setFontSize(11);

  doc.text(
    `Generated: ${new Date().toLocaleString()}`,
    14,
    30
  );

  /* SUMMARY */

  doc.setFontSize(15);

  doc.text(
    "Dashboard Summary",
    14,
    45
  );

  autoTable(doc,{

    startY:52,

    head:[

      ["Category","Value"]

    ],

    body:[

      [
        "Total Submissions",
        submissions.length
      ],

      [
        "Approved Projects",
        "5"
      ],

      [
        "Certificates",
        "6"
      ],

      [
        "Pending Review",
        "3"
      ],

      [
        "Average Grade",
        "A-"
      ]

    ]

  });

  /* PROJECTS */

  doc.setFontSize(15);

  doc.text(
    "Recent Submissions",
    14,
    doc.lastAutoTable.finalY + 15
  );

  autoTable(doc,{

    startY:
    doc.lastAutoTable.finalY + 20,

    head:[

      [
        "Project",
        "Domain",
        "Submission ID",
        "Status"
      ]

    ],

    body:[

      [
        "AI-Based Attendance System",
        "Machine Learning",
        "SUB-001",
        "Approved"
      ],

      [
        "E-Commerce Platform",
        "Web Development",
        "SUB-002",
        "Pending"
      ],

      [
        "Blockchain Voting",
        "Distributed Systems",
        "SUB-003",
        "Rejected"
      ],

      [
        "Smart Campus IoT",
        "IoT",
        "SUB-004",
        "Draft"
      ]

    ]

  });

  /* SAVE */

  doc.save(
    "Student_Report.pdf"
  );

};
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub+</h2>
          </div>

          <div className="menu">
            <div className="menu-item active">
              <LayoutDashboard size={18} /> Dashboard
            </div>
           <div
  className="menu-item"
  onClick={() => navigate("/submit-project")}
>
  <Upload size={18} />
  <span>Submit Project</span>
</div>
           <div
  className="menu-item"
  onClick={() => navigate("/certificates")}
>
              <Award size={18} /> Certificates
            </div>
           <div
  className="menu-item"
  onClick={() => navigate("/profile")}
>
              <User size={18} /> Profile
            </div>
            <div
  className="menu-item"
  onClick={() => navigate("/notifications")}
>
  <Bell size={18} />
  Notifications
</div>
              
          </div>
        </div>

        {/* USER */}
        <div className="user-section">
          <div className="user">
            <div className="avatar">R</div>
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
      </div>

      {/* MAIN */}
      <div className="main">

        {/* HEADER */}
       <div className="header">

  <div className="header-left">

    <h1 className="dashboard-title">
      Student Dashboard
    </h1>

    <p className="dashboard-subtitle">
      Welcome back! Here's your academic overview.
    </p>

  </div>

 <button
  className="export-btn"

  onClick={handleExportPDF}
>

  <Download size={16} />

  Export Report

</button>

</div>
        {/* CARDS */}
        <div className="cards">

          <div className="card">
            <div className="card-top">
              <span>Total Submissions</span>
              <FileText className="icon gold" />
            </div>
            <h2>{submissions.length}</h2>
            <p className="sub">+3 this month</p>
          </div>

          <div className="card">
            <div className="card-top">
              <span>Approved Projects</span>
              <CheckCircle className="icon green" />
            </div>
            <h2>5</h2>
            <p className="sub">67% approval</p>
          </div>

          <div className="card">
            <div className="card-top">
              <span>Certificates</span>
              <Award className="icon blue" />
            </div>
            <h2>6</h2>
            <p className="sub">4 verified</p>
          </div>

          <div className="card">
            <div className="card-top">
              <span>Pending Review</span>
              <Clock className="icon orange" />
            </div>
            <h2>3</h2>
          </div>

        </div>

       <div className="recent">
  <div className="recent-header">
    <h3>Recent Submissions</h3>
    <span
  className="view"
  onClick={() => navigate("/submit-project")}
>
  View All
</span>
  </div>

  {/* ITEM 1 */}
  <div className="recent-item">
    <div className="left">
      <div className="file-icon">
        <FileText size={20} />
      </div>
      <div>
        <h5>AI-Based Attendance System</h5>
         <h5>Machine Learning · SUB-001</h5>
      </div>
    </div>

    <div className="right">
      <span className="status approved">approved</span>
      <span className="date">Feb 20, 2026</span>
      <Download size={18} className="download-icon" />
    </div>
  </div>

  {/* ITEM 2 */}
  <div className="recent-item">
    <div className="left">
      <div className="file-icon">
        <FileText size={20} />
      </div>
      <div>
        <h5>E-Commerce Platform</h5>
        <h5>Web Development · SUB-002</h5>
      </div>
    </div>

    <div className="right">
      <span className="status pending">pending</span>
      <span className="date">Feb 22, 2026</span>
    </div>
  </div>

  {/* ITEM 3 */}
  <div className="recent-item">
    <div className="left">
      <div className="file-icon">
        <FileText size={20} />
      </div>
      <div>
        <h5>Blockchain Voting</h5>
        <h5>Distributed Systems · SUB-003</h5>
      </div>
    </div>

    <div className="right">
      <span className="status rejected">rejected</span>
      <span className="date">Feb 18, 2026</span>
      <Download size={18} className="download-icon" />
    </div>
  </div>

  {/* ✅ NEW ITEM (DRAFT) */}
  <div className="recent-item">
    <div className="left">
      <div className="file-icon">
        <FileText size={20} />
      </div>
      <div>
        <h5>Smart Campus IoT</h5>
        <h5>IoT · SUB-004</h5>
      </div>
    </div>

    <div className="right">
      <span className="status draft">draft</span>
      <span className="date">Feb 25, 2026</span>
    </div>
  </div>
</div>
{/* ================= EXTRA SECTION ================= */}
<div className="extra-section">

  {/* TOP 2 CARDS */}
  <div className="extra-top">

    {/* CERTIFICATES */}
    <div className="extra-card">
      <div className="extra-header">
        <h3>Certificates</h3>
        <span
  className="link"
  onClick={() => navigate("/certificates")}
>
  Manage
</span>
      </div>

      <div className="extra-item">
        <div>
          <h4>AWS Cloud Practitioner</h4>
          <p>Amazon</p>
        </div>
        <span className="status approved">approved</span>
      </div>

      <div className="extra-item">
        <div>
          <h4>React Advanced</h4>
          <p>Meta</p>
        </div>
        <span className="status pending">pending</span>
      </div>

      <div className="extra-item">
        <div>
          <h4>Python for ML</h4>
          <p>Coursera</p>
        </div>
        <span className="status approved">approved</span>
      </div>
    </div>

    {/* PROFILES */}
    <div className="extra-card">
      <div className="extra-header">
        <h3>Professional Profiles</h3>
        <span
  className="link"
  onClick={() => navigate("/profile")}
>
  Edit
</span>
      </div>

      <div className="profile-item">
        <span>GitHub</span>
        <a href="#">github.com/student ↗</a>
      </div>

      <div className="profile-item">
        <span>LinkedIn</span>
        <a href="#">linkedin.com/in/student ↗</a>
      </div>

      <div className="profile-item">
        <span>LeetCode</span>
        <a href="#">leetcode.com/student ↗</a>
      </div>

      <div className="profile-item">
        <span>HackerRank</span>
        <a href="#">hackerrank.com/student ↗</a>
      </div>
    </div>

  </div>

  {/* ANALYTICS */}
  <div className="analytics">
    <div className="analytics-header">
      <h3>Academic Analytics Summary</h3>
    </div>

    <div className="analytics-cards">

      <div className="analytics-box gold">
        <h2>{submissions.length}</h2>
        <p>Total Projects</p>
      </div>

      <div className="analytics-box green">
        <h2>5</h2>
        <p>Approved</p>
      </div>

      <div className="analytics-box blue">
        <h2>4</h2>
        <p>Verified Certs</p>
      </div>

      <div className="analytics-box orange">
        <h2>A-</h2>
        <p>Avg Grade</p>
      </div>

    </div>
  </div>

</div>
      </div>
    </div>
  );
}