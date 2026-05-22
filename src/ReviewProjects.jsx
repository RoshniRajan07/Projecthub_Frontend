import React,{
  useState,
  useEffect,
  useRef
} from "react";

import "./ReviewProjects.css";

import {
  LayoutDashboard,
  BookOpen,
  BadgeCheck,
  Bell,
  LogOut,
  Search,
  ChevronDown,
  FileText,
  Eye,
  Download,
  BarChart3,
  X
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const ReviewProjects = () => {

  const navigate = useNavigate();

  const [searchTerm,setSearchTerm] =
  useState("");

  const [statusOpen,setStatusOpen] =
  useState(false);

  const [subjectOpen,setSubjectOpen] =
  useState(false);

  const [selectedStatus,setSelectedStatus] =
  useState("All Status");

  const [selectedSubject,setSelectedSubject] =
  useState("All Subjects");

  const [selectedProject,setSelectedProject] =
  useState(null);

  const statusRef = useRef(null);

  const subjectRef = useRef(null);

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        statusRef.current &&
        !statusRef.current.contains(event.target)
      ) {
        setStatusOpen(false);
      }

      if (
        subjectRef.current &&
        !subjectRef.current.contains(event.target)
      ) {
        setSubjectOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, []);

  const [projects,setProjects] =
  useState([

    {
      id:1,

      title:"AI-Based Attendance System",

      student:"Roshni",

      subject:"Machine Learning",

      status:"Pending",

      version:"v1",

      tech:"Python, TensorFlow",

      date:"Feb 20, 2026",

      fileName:"AGILE.pdf",

      pdf:"/AGILE.pdf",

      abstract:
      "This project automates attendance using AI face recognition and machine learning algorithms.",

      github:"#",

      linkedin:"#"
    },

    {
      id:2,

      title:"E-Commerce Platform",

      student:"Swathi",

      subject:"Web Development",

      status:"Pending",

      version:"v1",

      tech:"React, Node.js",

      date:"Feb 22, 2026",

      fileName:"MOVIEBOOKING.pdf",

      pdf:"/MOVIEBOOKING.pdf",

      abstract:
      "Modern ecommerce platform built using React and Node.js.",

      github:"#",

      linkedin:"#"
    },

    {
      id:3,

      title:"Blockchain Voting",

      student:"Gloriya",

      subject:"Blockchain",

      status:"Rejected",

      version:"v2",

      tech:"Solidity, Ethereum",

      date:"Feb 18, 2026",

      fileName:"ProjectHub.pdf",

      pdf:"/ProjectHub.pdf",

      abstract:
      "Secure blockchain based voting system using Ethereum smart contracts.",

      github:"#",

      linkedin:"#"
    },

    {
      id:4,

      title:"Smart Campus IoT",

      student:"Vidhya",

      subject:"IoT",

      status:"Resubmitted",

      version:"v1",

      tech:"Arduino, MQTT",

      date:"Feb 25, 2026",

      fileName:"AGILE.pdf",

      pdf:"/AGILE.pdf",

      abstract:
      "IoT based smart campus monitoring and automation system.",

      github:"#",

      linkedin:"#"
    }

  ]);

  const filteredProjects =
  projects.filter((project) => {

    const matchesSearch =

      project.title
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      )

      ||

      project.student
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      );

    const matchesStatus =

      selectedStatus === "All Status"

      ? true

      : project.status === selectedStatus;

    const matchesSubject =

      selectedSubject === "All Subjects"

      ? true

      : project.subject === selectedSubject;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesSubject
    );
  });

  const handleApprove = () => {

    const updated = projects.map((p) =>

      p.id === selectedProject.id

      ? {
          ...p,
          status:"Approved"
        }

      : p
    );

    setProjects(updated);

    setSelectedProject(null);
  };

  const handleReject = () => {

    const updated = projects.map((p) =>

      p.id === selectedProject.id

      ? {
          ...p,
          status:"Rejected"
        }

      : p
    );

    setProjects(updated);

    setSelectedProject(null);
  };

  return (

    <div className="review-page">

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
              className="menu-item active"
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

              <BadgeCheck size={20}/>

              <span>
                Verify Certificates
              </span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/faculty-notifications")
              }
            >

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

          {/* LOGOUT */}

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

      <main className="review-main">

        {/* HEADER */}

        <div className="review-header">

          <div className="review-left">

            <h1>
              Review Projects
            </h1>

            <p>
              Review and grade student project submissions.
            </p>

          </div>

          

        </div>

        {/* FILTERS */}

        <div className="filters">

          {/* SEARCH */}

          <div className="search-box">

            <Search size={18}/>

            <input
              type="text"
              placeholder="Search by student or title..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />

          </div>

          {/* STATUS */}

          <div
            className="dropdown-wrapper"
            ref={statusRef}
          >

            <div
              className="filter-dropdown"
              onClick={() => {

                setStatusOpen(!statusOpen);

                setSubjectOpen(false);

              }}
            >

              <span>
                {selectedStatus}
              </span>

              <ChevronDown size={18}/>

            </div>

            {
              statusOpen && (

                <div className="dropdown-menu">

                  {[
                    "All Status",
                    "Pending",
                    "Approved",
                    "Rejected",
                    "Resubmitted"
                  ].map((item) => (

                    <div
                      key={item}
                      className={
                        selectedStatus === item
                        ? "dropdown-item active"
                        : "dropdown-item"
                      }

                      onClick={() => {

                        setSelectedStatus(item);

                        setStatusOpen(false);

                      }}
                    >

                      {item}

                    </div>

                  ))}

                </div>

              )
            }

          </div>

          {/* SUBJECT */}

          <div
            className="dropdown-wrapper"
            ref={subjectRef}
          >

            <div
              className="filter-dropdown"
              onClick={() => {

                setSubjectOpen(!subjectOpen);

                setStatusOpen(false);

              }}
            >

              <span>
                {selectedSubject}
              </span>

              <ChevronDown size={18}/>

            </div>

            {
              subjectOpen && (

                <div className="dropdown-menu">

                  {[
                    "All Subjects",
                    "Machine Learning",
                    "Web Development",
                    "IoT",
                    "Blockchain"
                  ].map((item) => (

                    <div
                      key={item}
                      className={
                        selectedSubject === item
                        ? "dropdown-item active"
                        : "dropdown-item"
                      }

                      onClick={() => {

                        setSelectedSubject(item);

                        setSubjectOpen(false);

                      }}
                    >

                      {item}

                    </div>

                  ))}

                </div>

              )
            }

          </div>

        </div>

        {/* PROJECT LIST */}

        <div className="projects-list">

          {
            filteredProjects.map((project) => (

              <div
                className="project-card"
                key={project.id}
              >

                {/* LEFT */}

                <div className="project-left">

                  <div className="project-icon">
                    <FileText size={24}/>
                  </div>

                  <div className="project-info">

                    <h3>
                      {project.title}
                    </h3>

                    <p>
                      {project.student}
                      {" · "}
                      {project.subject}
                      {" · "}
                      {project.version}
                    </p>

                    <span>
                      {project.tech}
                    </span>

                  </div>

                </div>

                {/* RIGHT */}

                <div className="project-right">

                  <div
                    className={
                      project.status === "Approved"
                      ? "approved-badge"

                      : project.status === "Rejected"
                      ? "rejected-badge"

                      : project.status === "Resubmitted"
                      ? "resubmit-badge"

                      : "pending-badge"
                    }
                  >

                    {project.status}

                  </div>

                  <span>
                    {project.date}
                  </span>

                  <Download
                    size={20}
                    className="download-icon"
                  />

                  <button
                    className="review-btn"
                    onClick={() =>
                      setSelectedProject(project)
                    }
                  >

                    <Eye size={18}/>

                    Review

                  </button>

                </div>

              </div>

            ))
          }

        </div>

      </main>

      {/* MODAL */}

      {
        selectedProject && (

          <div className="review-modal-overlay">

            <div className="review-modal">

              <button
                className="close-btn"
                onClick={() =>
                  setSelectedProject(null)
                }
              >

                <X size={24}/>

              </button>

              <h2>
                Review:
                {" "}
                {selectedProject.title}
              </h2>

              <div className="modal-grid">

                <div>

                  <p>

                    <strong>
                      Student:
                    </strong>

                    {" "}
                    {selectedProject.student}

                  </p>

                  <p>

                    <strong>
                      Tech:
                    </strong>

                    {" "}
                    {selectedProject.tech}

                  </p>

                </div>

                <div>

                  <p>

                    <strong>
                      Subject:
                    </strong>

                    {" "}
                    {selectedProject.subject}

                  </p>

                  <p>

                    <strong>
                      Version:
                    </strong>

                    {" "}
                    {selectedProject.version}

                  </p>

                </div>

              </div>

              <div className="abstract-box">

                <h4>
                  Project Abstract
                </h4>

                <p>
                  {selectedProject.abstract}
                </p>

              </div>

              <div className="profile-links">

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Github
                </a>

                <a
                  href={selectedProject.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  Linkedin
                </a>

              </div>

              <button
                className="download-file-btn"
                onClick={() =>
                  window.open(
                    selectedProject.pdf,
                    "_blank"
                  )
                }
              >

                Open
                {" "}
                {selectedProject.fileName}

              </button>

              <textarea
                placeholder="Write detailed feedback..."
              />

              <div className="modal-actions">

                <button
                  className="approve-btn"
                  onClick={handleApprove}
                >

                  Approve

                </button>

                <button
                  className="reject-btn"
                  onClick={handleReject}
                >

                  Reject

                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>
  );
};

export default ReviewProjects;