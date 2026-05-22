import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./AdminDashboard.css";

import {
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  LogOut,
  Download,
  UserPlus,
  FileText,
  TrendingUp,
  BookOpen,
  ShieldCheck,
  Clock3,
  AlertTriangle,
  BarChart3
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {

  const navigate = useNavigate();

  /* ===================================
     USERS FROM LOCAL STORAGE
  =================================== */

  const users =
  JSON.parse(
    localStorage.getItem("users")
  ) || [];

  /* ===================================
     COUNTS
  =================================== */

  const totalUsers =
  users.length;

  const totalStudents =
  users.filter(
    (u)=>u.role === "student"
  ).length;

  const totalFaculty =
  users.filter(
    (u)=>u.role === "faculty"
  ).length;

  const totalAdmins =
  users.filter(
    (u)=>u.role === "admin"
  ).length;
  /* ===================================
   EXPORT PDF
=================================== */

const handleExportPDF = () => {

  const doc = new jsPDF();

  /* TITLE */

  doc.setFontSize(20);

  doc.text(
    "ProjectHub+ Analytics Report",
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

  doc.setFontSize(14);

  doc.text(
    "Dashboard Summary",
    14,
    45
  );

  autoTable(doc,{

    startY:50,

    head:[

      ["Category","Count"]

    ],

    body:[

      ["Total Users", totalUsers],

      ["Students", totalStudents],

      ["Faculty", totalFaculty],

      ["Admins", totalAdmins],

      ["Total Submissions", "300"],

      ["Approval Rate", "78%"]

    ]

  });

  /* USERS TABLE */

  doc.setFontSize(14);

  doc.text(
    "Users Details",
    14,
    doc.lastAutoTable.finalY + 15
  );

  autoTable(doc,{

    startY:
    doc.lastAutoTable.finalY + 20,

    head:[

      [
        "Name",
        "Email",
        "Role",
        "Department",
        "User ID"
      ]

    ],

    body:

    users.map((user)=>([

      user.name,

      user.email,

      user.role,

      user.department,

      user.userId

    ]))

  });

  /* SAVE */

  doc.save(
    "ProjectHub_Analytics.pdf"
  );

};

  return (

    <div className="faculty-page">

      {/* ===================================
          SIDEBAR
      =================================== */}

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

            <div className="menu-item active">

              <LayoutDashboard size={20} />

              <span>
                Dashboard
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/manage-users")
              }
            >

              <Users size={20} />

              <span>
                Manage Users
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/admin-settings")
              }
            >

              <Settings size={20} />

              <span>
                Settings
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/admin-notifications")
              }
            >

              <Bell size={20} />

              <span>
                Notifications
              </span>

            </div>

          </div>

        </div>

        {/* USER */}

        <div className="user-section">

          <div className="user">

            <div className="avatar">
              A
            </div>

            <div className="user-text">

              <h4>
                Admin
              </h4>

              <p>
                Admin
              </p>

            </div>

          </div>

          <div
            className="logout"

            onClick={() =>
              navigate("/")
            }
          >

            <LogOut size={18} />

            <span>
              Sign Out
            </span>

          </div>

        </div>

      </aside>

      {/* ===================================
          MAIN
      =================================== */}

      <main className="faculty-main">

        {/* HEADER */}

        <div className="faculty-header">

          <div>

            <h1>
              Admin Dashboard
            </h1>

            <p>
              System overview and management.
            </p>

          </div>

         <button
  className="export-btn"

  onClick={handleExportPDF}
>

  <Download size={18} />

  Export Analytics

</button>

        </div>

        {/* ===================================
            STATS
        =================================== */}

        <div className="stats-grid">

          {/* TOTAL USERS */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Total Users
              </span>

              <UserPlus className="gold" />

            </div>

            <h2>
              {totalUsers}
            </h2>

            <p className="admin-small-text">

              {totalStudents} Students

            </p>

          </div>

          {/* SUBMISSIONS */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Total Submissions
              </span>

              <FileText className="blue" />

            </div>

            <h2>
              300
            </h2>

            <p className="admin-small-text">

              28 Pending

            </p>

          </div>

          {/* APPROVAL */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Approval Rate
              </span>

              <TrendingUp className="green" />

            </div>

            <h2>
              78%
            </h2>

            <p className="admin-small-text">

              +5% from last month

            </p>

          </div>

          {/* FACULTY */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Active Faculty
              </span>

              <BookOpen className="orange" />

            </div>

            <h2>
              {totalFaculty}
            </h2>

            <p className="admin-small-text">

              {totalAdmins} Admins

            </p>

          </div>

        </div>

        {/* ===================================
            BOTTOM GRID
        =================================== */}

        <div className="bottom-grid">

          {/* CERTIFICATE */}

          <div className="small-card">

            <div className="small-card-header">

              <h3>
                Certificate Verification
              </h3>

              <ShieldCheck
                size={22}
                className="gold"
              />

            </div>

            <div className="admin-verification-list">

              <div className="admin-row">

                <span>
                  Total Certificates
                </span>

                <strong>
                  89
                </strong>

              </div>

              <div className="admin-row">

                <span>
                  Verified
                </span>

                <strong className="green-text">
                  76
                </strong>

              </div>

              <div className="admin-row">

                <span>
                  Pending Verification
                </span>

                <strong className="yellow-text">
                  8
                </strong>

              </div>

              <div className="admin-row">

                <span>
                  Rejected
                </span>

                <strong className="red-text">
                  5
                </strong>

              </div>

            </div>

          </div>

          {/* ACTIVITY */}

          <div className="small-card">

            <div className="small-card-header" onClick={() =>
                navigate("/admin-settings")
              }>

              <h3>
                Recent Activity
              </h3>

              <span>
                View Logs
              </span>

            </div>

            <div className="admin-activity-list">

              <div className="admin-activity-item">

                <div>

                  <Users size={18} />

                  <span>
                    New student registered
                  </span>

                </div>

                <p>
                  30 min ago
                </p>

              </div>

              <div className="admin-activity-item">

                <div>

                  <BookOpen size={18} />

                  <span>
                    Faculty assigned to ML group
                  </span>

                </div>

                <p>
                  2 hours ago
                </p>

              </div>

              <div className="admin-activity-item">

                <div>

                  <Clock3 size={18} />

                  <span>
                    Deadline updated
                  </span>

                </div>

                <p>
                  1 day ago
                </p>

              </div>

              <div className="admin-activity-item">

                <div>

                  <AlertTriangle size={18} />

                  <span>
                    High rejection rate alert
                  </span>

                </div>

                <p>
                  1 day ago
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ===================================
            QUICK ACTIONS
        =================================== */}

        <div className="quick-actions-grid">

          <div className="quick-card">

            <Users size={28} />

            <h3>
              Manage Users
            </h3>

          </div>

          <div className="quick-card">

            <BarChart3 size={28} />

            <h3>
              System Settings
            </h3>

          </div>

          <div className="quick-card">

            <FileText size={28} />

            <h3>
              View Submissions
            </h3>

          </div>

          <div className="quick-card">

            <Bell size={28} />

            <h3>
              Notifications
            </h3>

          </div>

        </div>

      </main>

    </div>

  );

};

export default AdminDashboard;