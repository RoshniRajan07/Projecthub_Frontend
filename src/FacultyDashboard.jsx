import React from "react";

import "./FacultyDashboard.css";

import {
  LayoutDashboard,
  BookOpen,
  BadgeCheck,
  Bell,
  LogOut,
  FileText,
  CheckCircle2,
  Clock3,
  Award,
  Download,
  Activity,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const FacultyDashboard = () => {

  const navigate = useNavigate();

  /* ================= PROJECT DATA ================= */

  const projectData =
  JSON.parse(
    localStorage.getItem(
      "facultyProjects"
    )
  ) || [

    {
      id:1,
      title:"AI-Based Attendance System",
      student:"Roshni",
      domain:"Machine Learning",
      status:"pending",
      date:"Feb 20, 2026",
    },

    {
      id:2,
      title:"Chat Application",
      student:"Swathi",
      domain:"Web Development",
      status:"pending",
      date:"Feb 21, 2026",
    },

    {
      id:3,
      title:"Weather Prediction Model",
      student:"Gloriya",
      domain:"Data Science",
      status:"approved",
      date:"Feb 22, 2026",
    },

  ];

  /* ================= CERTIFICATE DATA ================= */

  const certificateData =
  JSON.parse(
    localStorage.getItem(
      "facultyCertificates"
    )
  ) || [

    {
      id:1,
      title:"AWS Solutions Architect",
      student:"Roshni",
      company:"Amazon",
      status:"pending",
    },

    {
      id:2,
      title:"Google Cloud Engineer",
      student:"Swathi",
      company:"Google",
      status:"pending",
    },

    {
      id:3,
      title:"Azure Fundamentals",
      student:"David",
      company:"Microsoft",
      status:"approved",
    },

  ];

  /* ================= COUNTS ================= */

  const assignedProjects =
  projectData.length;

  const pendingProjects =
  projectData.filter(
    (item)=>
      item.status === "pending"
  ).length;

  const approvedProjects =
  projectData.filter(
    (item)=>
      item.status === "approved"
  ).length;

  const pendingCertificates =
  certificateData.filter(
    (item)=>
      item.status === "pending"
  ).length;

  /* ================= EXPORT PDF ================= */

  const exportPDF = () => {

    const input =
    document.querySelector(
      ".faculty-main"
    );

    html2canvas(input).then((canvas)=>{

      const imgData =
      canvas.toDataURL(
        "image/png"
      );

      const pdf =
      new jsPDF(
        "p",
        "mm",
        "a4"
      );

      const imgWidth = 210;

      const pageHeight = 295;

      const imgHeight =
      (canvas.height * imgWidth) /
      canvas.width;

      let heightLeft =
      imgHeight;

      let position = 0;

      pdf.addImage(
        imgData,
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pageHeight;

      while(heightLeft >= 0){

        position =
        heightLeft - imgHeight;

        pdf.addPage();

        pdf.addImage(
          imgData,
          "PNG",
          0,
          position,
          imgWidth,
          imgHeight
        );

        heightLeft -= pageHeight;

      }

      pdf.save(
        "FacultyDashboard.pdf"
      );

    });

  };

  return (

    <div className="faculty-page">

      {/* ================= SIDEBAR ================= */}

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
                navigate(
                  "/review-projects"
                )
              }
            >

              <BookOpen size={20} />

              <span>
                Review Projects
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate(
                  "/verify-certificates"
                )
              }
            >

              <BadgeCheck size={20} />

              <span>
                Verify Certificates
              </span>

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate(
                  "/faculty-notifications"
                )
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
                Dr. Arul
              </h4>

              <p>
                Faculty
              </p>

            </div>

          </div>

          {/* LOGOUT */}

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

      {/* ================= MAIN ================= */}

      <main className="faculty-main">

        {/* HEADER */}

        <div className="faculty-header">

          <div>

            <h1>
              Faculty Dashboard
            </h1>

            <p>
              Manage student submissions and reviews.
            </p>

          </div>

          <button
            className="export-btn"

            onClick={exportPDF}
          >

            <Download size={18} />

            Export Summary

          </button>

        </div>

        {/* ================= STATS ================= */}

        <div className="stats-grid">

          {/* CARD 1 */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Assigned Projects
              </span>

              <FileText className="gold" />

            </div>

            <h2>
              {assignedProjects}
            </h2>

          </div>

          {/* CARD 2 */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Pending Reviews
              </span>

              <Clock3 className="orange" />

            </div>

            <h2>
              {pendingProjects}
            </h2>

          </div>

          {/* CARD 3 */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Approved
              </span>

              <CheckCircle2 className="green" />

            </div>

            <h2>
              {approvedProjects}
            </h2>

          </div>

          {/* CARD 4 */}

          <div className="stat-card">

            <div className="card-top">

              <span>
                Certificates to Verify
              </span>

              <Award className="blue" />

            </div>

            <h2>
              {pendingCertificates}
            </h2>

          </div>

        </div>

        {/* ================= REVIEW SECTION ================= */}

        <div className="review-section">

          <div
            className="review-header"

            onClick={() =>
              navigate(
                "/review-projects"
              )
            }
          >

            <h3>
              Pending Project Reviews
            </h3>

            <span>
              Review All
            </span>

          </div>

          {
            projectData
            .filter(
              (item)=>
                item.status ===
                "pending"
            )
            .map((item)=>(

              <div
                className="review-item"

                key={item.id}
              >

                <div className="left-review">

                  <div className="file-box">

                    <FileText size={22} />

                  </div>

                  <div>

                    <h4>
                      {item.title}
                    </h4>

                    <p>

                      {item.student}
                      {" · "}
                      {item.domain}

                    </p>

                  </div>

                </div>

                <div className="right-review">

                  <div className="pending-badge">
                    pending
                  </div>

                  <span>
                    {item.date}
                  </span>

                </div>

              </div>

            ))
          }

        </div>

        {/* ================= BOTTOM GRID ================= */}

        <div className="bottom-grid">

          {/* CERTIFICATES */}

          <div className="small-card">

            <div
              className="small-card-header"

              onClick={() =>
                navigate(
                  "/verify-certificates"
                )
              }
            >

              <h3>
                Certificates to Verify
              </h3>

              <span>
                View All
              </span>

            </div>

            {
              certificateData
              .filter(
                (item)=>
                  item.status ===
                  "pending"
              )
              .map((item)=>(

                <div
                  className="certificate-item"

                  key={item.id}
                >

                  <div>

                    <h4>
                      {item.title}
                    </h4>

                    <p>

                      {item.student}
                      {" · "}
                      {item.company}

                    </p>

                  </div>

                  <div className="pending-badge">
                    pending
                  </div>

                </div>

              ))
            }

          </div>

          {/* REVIEW STATS */}

          <div className="small-card">

            <div className="small-card-header">

              <h3>

                <Activity
                  size={20}
                  className="gold"
                />

                {" "}
                Review Statistics

              </h3>

            </div>

            <div className="stats-list">

              <div className="stats-row">

                <span>
                  Reviewed This Week
                </span>

                <h4>
                  {approvedProjects}
                </h4>

              </div>

              <div className="stats-row">

                <span>
                  Pending Reviews
                </span>

                <h4>
                  {pendingProjects}
                </h4>

              </div>

              <div className="stats-row">

                <span>
                  Approval Rate
                </span>

                <h4>
                  72%
                </h4>

              </div>

              <div className="stats-row">

                <span>
                  Certificates Pending
                </span>

                <h4>
                  {pendingCertificates}
                </h4>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>

  );

};

export default FacultyDashboard;