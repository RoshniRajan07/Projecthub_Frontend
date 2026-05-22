import React, { useState } from "react";

import "./Notifications.css";

import {
  LayoutDashboard,
  Upload,
  Award,
  User,
  Bell,
  LogOut,
  CheckCircle2,
  FileText,
  AlertCircle,
  Clock3,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Notifications = () => {

  const navigate = useNavigate();

  const [markRead, setMarkRead] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Project Approved",
      message:
        "Your project 'AI-Based Attendance System' has been approved. Grade: A+",
      time: "2 hours ago",
      type: "success",
      unread: true,
    },

    {
      id: 2,
      title: "Faculty Feedback Received",
      message:
        "Dr. Wilson left feedback on 'E-Commerce Platform'. Download feedback from submissions.",
      time: "5 hours ago",
      type: "info",
      unread: true,
    },

    {
      id: 3,
      title: "Certificate Rejected",
      message:
        "'Docker Certified' was rejected. Reason: Image unclear. Please resubmit.",
      time: "1 day ago",
      type: "danger",
      unread: false,
    },

    {
      id: 4,
      title: "Deadline Reminder",
      message:
        "IoT project submission deadline is in 3 days.",
      time: "1 day ago",
      type: "warning",
      unread: false,
    },
  ]);

  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notification?"
    );

    if (confirmDelete) {

      setNotifications(
        notifications.filter((item) => item.id !== id)
      );

    }
  };

  const handleMarkRead = () => {

    setMarkRead(true);

    const updated = notifications.map((item) => ({
      ...item,
      unread: false,
    }));

    setNotifications(updated);
  };

  return (

    <div className="notifications-page">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div>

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
              onClick={() => navigate("/dashboard")}
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </div>

            <div
              className="menu-item"
              onClick={() => navigate("/submit-project")}
            >
              <Upload size={20} />
              <span>Submit Project</span>
            </div>

            <div
              className="menu-item"
              onClick={() => navigate("/certificates")}
            >
              <Award size={20} />
              <span>Certificates</span>
            </div>

            <div
              className="menu-item"
              onClick={() => navigate("/profile")}
            >
              <User size={20} />
              <span>Profile</span>
            </div>

            <div className={`menu-item active ${markRead ? "bell-blink" : ""}`}>

              <Bell size={20} />

              <span>Notifications</span>

            </div>

          </div>

        </div>

        {/* USER */}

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

      <main className="notifications-main">

        {/* HEADER */}

        <div className="notifications-header">

          <div className="header-left">

            <h1>
              Notifications
            </h1>

            <p>
              Stay updated on your submissions and reviews.
            </p>

          </div>

          <div className="header-actions">

            {!markRead && (
              <button className="new-btn">
                2 new
              </button>
            )}

            <button
              className="mark-btn"
              onClick={handleMarkRead}
            >
              Mark all read
            </button>

          </div>

        </div>

        {/* NOTIFICATIONS */}

        {notifications.map((item) => (

          <div
            key={item.id}
            className={`notification-card ${
              item.unread ? "active-card" : "read-card"
            }`}
          >

            <div className="notification-left">

              <div className={`icon-box ${item.type}`}>

                {item.type === "success" && (
                  <CheckCircle2 size={24} />
                )}

                {item.type === "info" && (
                  <FileText size={24} />
                )}

                {item.type === "danger" && (
                  <AlertCircle size={24} />
                )}

                {item.type === "warning" && (
                  <Clock3 size={24} />
                )}

              </div>

              <div className="notification-content">

                <h3>

                  {item.title}

                  {item.unread && (
                    <span className="dot"></span>
                  )}

                </h3>

                <p>
                  {item.message}
                </p>

                <span>
                  {item.time}
                </span>

              </div>

            </div>

            <Trash2
              className="delete-icon"
              onClick={() => handleDelete(item.id)}
            />

          </div>

        ))}

      </main>

    </div>

  );

};

export default Notifications;