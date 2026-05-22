import React, { useState } from "react";

import "./FacultyNotifications.css";

import {
  LayoutDashboard,
  BookOpen,
  ShieldCheck,
  Bell,
  LogOut,
  FileText,
  Award,
  Clock3,
  Trash2,
  GraduationCap
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const FacultyNotifications = () => {

  const navigate = useNavigate();

  const [notifications, setNotifications] =
  useState([

    {
      id:1,

      title:"New Project Submission",

      message:
      "John Doe submitted 'AI-Based Attendance System' for review in Machine Learning.",

      time:"1 hour ago",

      icon:<FileText size={24}/>,

      unread:true
    },

    {
      id:2,

      title:"Resubmission Received",

      message:
      "Mike Johnson resubmitted 'Weather Prediction Model' (v2) with security fixes.",

      time:"3 hours ago",

      icon:<FileText size={24}/>,

      unread:true
    },

    {
      id:3,

      title:"Certificate Verification Request",

      message:
      "Jane Smith uploaded 'Google Cloud Engineer' certificate for verification.",

      time:"5 hours ago",

      icon:<Award size={24}/>,

      unread:true
    },

    {
      id:4,

      title:"Review Deadline Approaching",

      message:
      "5 pending project reviews due in 2 days. Please complete reviews.",

      time:"1 day ago",

      icon:<Clock3 size={24}/>,

      unread:false
    }

  ]);

  /* DELETE */

  const handleDelete = (id) => {

    const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this notification?"
    );

    if(confirmDelete){

      const updated =
      notifications.filter(
        (item) => item.id !== id
      );

      setNotifications(updated);

    }

  };

  /* MARK ALL */

  const handleMarkAllRead = () => {

    const updated =
    notifications.map((item)=>({

      ...item,

      unread:false

    }));

    setNotifications(updated);

  };

  /* UNREAD COUNT */

  const unreadCount =
  notifications.filter(
    (item)=>item.unread
  ).length;

  return (

    <div className="faculty-notification-page">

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
                navigate("/faculty-dashboard")
              }
            >

              <LayoutDashboard size={20}/>

              <span>
                Dashboard
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/review-projects")
              }
            >

              <BookOpen size={20}/>

              <span>
                Review Projects
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/verify-certificates")
              }
            >

              <ShieldCheck size={20}/>

              <span>
                Verify Certificates
              </span>

            </div>

            <div className="menu-item active">

              <Bell size={20}/>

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
                Dr. Arul
              </h4>

              <p>
                Faculty
              </p>

            </div>

          </div>

          <div
            className="logout"

            onClick={() =>
              navigate("/")
            }
          >

            <LogOut size={18}/>

            <span>
              Sign Out
            </span>

          </div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="faculty-notification-page-main">

        {/* HEADER */}

        <div className="faculty-notification-page-header">

          <div className="faculty-notification-page-left-header">

            <h1>
              Notifications
            </h1>

            <p>
              Stay updated on submissions and reviews.
            </p>

          </div>

          <div className="faculty-notification-page-actions">

            {
              unreadCount > 0 && (

                <div className="unread-count">

                  {unreadCount} new

                </div>

              )
            }

            <button
              className="mark-read-btn"

              onClick={handleMarkAllRead}
            >

              Mark all read

            </button>

          </div>

        </div>

        {/* LIST */}

        <div className="notification-list">

          {
            notifications.map((item) => (

              <div
                key={item.id}

                className={
                  item.unread
                  ? "notification-card unread"
                  : "notification-card"
                }
              >

                {/* LEFT */}

                <div className="notification-left">

                  {/* ICON */}

                  <div className="notification-icon">

                    {item.icon}

                  </div>

                  {/* CONTENT */}

                  <div className="notification-content">

                    <h3>

                      {item.title}

                      {
                        item.unread && (

                          <span className="dot"></span>

                        )
                      }

                    </h3>

                    <p>
                      {item.message}
                    </p>

                    <span>
                      {item.time}
                    </span>

                  </div>

                </div>

                {/* DELETE */}

                <button
                  className="delete-btn"

                  onClick={() =>
                    handleDelete(item.id)
                  }
                >

                  <Trash2 size={20}/>

                </button>

              </div>

            ))
          }

        </div>

      </main>

    </div>

  );

};

export default FacultyNotifications;