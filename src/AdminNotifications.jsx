import React, { useState } from "react";

import "./AdminNotifications.css";

import {
  Bell,
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Trash2,
  UserPlus,
  Clock3,
  Download,
  AlertTriangle,
  GraduationCap
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const AdminNotifications = () => {

  const navigate = useNavigate();

  const [notifications, setNotifications] =
  useState([

    {
      id:1,

      title:"New User Registered",

      message:
      "Student account 'Emily Davis' (STU-007) has been created in Computer Science.",

      time:"30 min ago",

      unread:true,

      icon:<UserPlus size={24}/>
    },

    {
      id:2,

      title:"Submission Deadline Updated",

      message:
      "Machine Learning deadline changed to March 15, 2026 by admin.",

      time:"2 hours ago",

      unread:true,

      icon:<Clock3 size={24}/>
    },

    {
      id:3,

      title:"Monthly Report Generated",

      message:
      "February analytics report is ready for download. 342 total submissions processed.",

      time:"5 hours ago",

      unread:true,

      icon:<Download size={24}/>
    },

    {
      id:4,

      title:"High Rejection Rate Alert",

      message:
      "Blockchain Voting submissions have 60% rejection rate. Review required.",

      time:"1 day ago",

      unread:false,

      icon:<AlertTriangle size={24}/>
    }

  ]);

  /* DELETE */

  const handleDelete = (id) => {

    const confirmDelete =
    window.confirm(
      "Delete this notification?"
    );

    if(confirmDelete){

      const updated =
      notifications.filter(
        (item)=>item.id !== id
      );

      setNotifications(updated);

    }

  };

  /* MARK ALL READ */

  const handleMarkAllRead = () => {

    const updated =
    notifications.map((item)=>({

      ...item,

      unread:false

    }));

    setNotifications(updated);

  };

  /* COUNT */

  const unreadCount =
  notifications.filter(
    (item)=>item.unread
  ).length;

  return (

    <div className="notifications-page">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div>

          {/* LOGO */}

          <div className="logo">

           <div className="logo-box">
              🎓
            </div>

            <h2>

              ProjectHub+

            </h2>

          </div>

          {/* MENU */}

          <div className="menu">

            <div
              className="menu-item"

              onClick={() =>
                navigate("/admin-dashboard")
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
                navigate("/manage-users")
              }
            >

              <Users size={20}/>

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

              <Settings size={20}/>

              <span>
                Settings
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

            <LogOut size={18}/>

            <span>
              Sign Out
            </span>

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
              Stay updated on system alerts and user activity.
            </p>

          </div>

          <div className="notification-actions">

            {
              unreadCount > 0 && (

                <div className="new-count">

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

        <div className="notifications-list">

          {
            notifications.map((item)=>(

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

                          <span className="yellow-dot"></span>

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

                <div
                  className="delete-notification"

                  onClick={() =>
                    handleDelete(item.id)
                  }
                >

                  <Trash2 size={22}/>

                </div>

              </div>

            ))
          }

        </div>

      </main>

    </div>

  );

};

export default AdminNotifications;