import React, { useState } from "react";

import "./SubmitProject.css";

import {
  LayoutDashboard,
  Upload,
  Award,
  User,
  Bell,
  LogOut,
  Download,
  ChevronDown,
  Eye,
  RotateCcw,
  X
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function SubmitProject() {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("new");
  const [viewModal, setViewModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectTitle, setProjectTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [abstract, setAbstract] = useState("");
  const [technology, setTechnology] = useState("");
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  const defaultSubmissions = [
    {
      id: 1,
      title: "AI-Based Attendance System",
      subject: "Machine Learning",
      technology: "Python, TensorFlow",
      fileName: "AGILE.pdf",
      fileURL: "/AGILE.pdf",
      date: "Feb 20, 2026",
      status: "approved"
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      subject: "Web Development",
      technology: "React, Node.js",
      fileName: "MOVIEBOOKING.pdf",
      fileURL: "/MOVIEBOOKING.pdf",
      date: "Feb 22, 2026",
      status: "pending"
    },
    {
      id: 3,
      title: "Blockchain Voting",
      subject: "Blockchain",
      technology: "Solidity, Ethereum",
      fileName: "ProjectHub.pdf",
      fileURL: "/ProjectHub.pdf",
      date: "Feb 18, 2026",
      status: "rejected"
    }
  ];

  const [submissions, setSubmissions] = useState(defaultSubmissions);

  /* EXPORT PDF */
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Project Submission History", 14, 20);
    const tableColumn = ["Title", "Subject", "Technology", "Status", "Date"];
    const tableRows = submissions.map((item) => [
      item.title, item.subject, item.technology, item.status, item.date
    ]);
    autoTable(doc, { head: [tableColumn], body: tableRows, startY: 30 });
    doc.save("SubmissionHistory.pdf");
  };

  /* VIEW PROJECT */
  const handleViewProject = (project) => {
    setSelectedProject(project);
    setViewModal(true);
  };

  /* DOWNLOAD FEEDBACK */
  const handleDownloadFeedback = (project) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Faculty Feedback Report", 20, 20);
    doc.setFontSize(13);
    doc.text(`Project : ${project.title}`, 20, 50);
    doc.text(`Subject : ${project.subject}`, 20, 65);
    doc.text(`Technology : ${project.technology}`, 20, 80);
    doc.text(`Status : ${project.status}`, 20, 95);
    doc.text("Faculty Feedback", 20, 125);
    doc.text("Excellent work. Model accuracy is impressive.", 20, 145);
    doc.save(`${project.title}_Feedback.pdf`);
  };

  /* SUBMIT */
  const handleSubmit = () => {
    if (!projectTitle || !subject || !abstract || !technology || !file) {
      setErrors({ message: "All fields are required" });
      return;
    }
    const newSubmission = {
      id: Date.now(),
      title: projectTitle,
      subject: subject,
      abstract: abstract,
      technology: technology,
      fileName: file.name,
      fileURL: URL.createObjectURL(file),
      date: new Date().toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric"
      }),
      status: "pending"
    };
    setSubmissions([...submissions, newSubmission]);
    setProjectTitle("");
    setSubject("");
    setAbstract("");
    setTechnology("");
    setFile(null);
    setActiveTab("history");
  };

  /* ✅ RESUBMIT - status pending-ஆக மாற்றும் */
  const handleResubmit = (id) => {
    setSubmissions(submissions.map((item) =>
      item.id === id ? { ...item, status: "pending" } : item
    ));
  };

  return (

    <div className="submit-page">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub+</h2>
          </div>

          <div className="menu">
            <div className="menu-item" onClick={() => navigate("/dashboard")}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </div>
            <div className="menu-item active" onClick={() => navigate("/submit-projects")}>
              <Upload size={20} />
              <span>Submit Project</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/certificates")}>
              <Award size={20} />
              <span>Certificates</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/profile")}>
              <User size={20} />
              <span>Profile</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/notifications")}>
              <Bell size={20} />
              <span>Notifications</span>
            </div>
          </div>
        </div>

        <div className="user-section">
          <div className="user">
            <div className="avatar">R</div>
            <div className="user-text">
              <h4>Roshni</h4>
              <p>Student</p>
            </div>
          </div>
          <div className="logout" onClick={() => navigate("/")}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="submit-main">

        {/* HEADER */}
        <div className="top-header">
          <div>
            <h1>Submit Project</h1>
            <p>Upload and manage your project submissions.</p>
          </div>
          {activeTab === "history" && (
            <button className="export-btn" onClick={handleExportPDF}>
              <Download size={18} />
              Export All
            </button>
          )}
        </div>

        {/* TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "new" ? "active" : ""}`}
            onClick={() => setActiveTab("new")}
          >
            New Submission
          </button>
          <button
            className={`tab ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            Submission History
          </button>
        </div>

        {/* NEW FORM */}
        {activeTab === "new" && (
          <div className="form-card">

            <div className="form-row">
              <div className="form-group">
                <label>Project Title *</label>
                <input
                  type="text"
                  placeholder="Enter project title"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <div className="select-box">
                  <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                    <option value="">Select Subject</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Blockchain">Blockchain</option>
                  </select>
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Abstract *</label>
              <textarea
                placeholder="Describe your project..."
                value={abstract}
                onChange={(e) => setAbstract(e.target.value)}
              ></textarea>
            </div>

            <div className="form-group">
              <label>Technology Used *</label>
              <input
                type="text"
                placeholder="React, Python"
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Upload Files</label>

              {/* ✅ upload-box center-ஆக */}
              <label htmlFor="fileUpload" className="upload-box">
                <input
                  type="file"
                  id="fileUpload"
                  hidden
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <Upload size={40} />
                <p className="upload-text">Click to upload your files</p>
                <span className="upload-subtext">PDF / ZIP / DOC</span>
                {file && <div className="selected-file">{file.name}</div>}
              </label>

            </div>

            {errors.message && (
              <div className="top-error">{errors.message}</div>
            )}

            <div className="submit-actions">
              <button className="cancel-btn">Cancel</button>
              <button className="submit-btn" onClick={handleSubmit}>
                Submit Project
              </button>
            </div>

          </div>
        )}

        {/* HISTORY */}
        {activeTab === "history" && (
          <div className="history-list">
            {submissions.map((item) => (
              <div className="history-card" key={item.id}>

                <div className="history-left">
                  <div className="history-icon">
                    <Upload size={24} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subject} · {item.technology} · v1</p>
                    {item.status === "approved" && (
                      <span className="grade">Grade: A+</span>
                    )}
                  </div>
                </div>

                <div className="history-right">
                  <span className={`status ${item.status}`}>{item.status}</span>
                  <span className="date">{item.date}</span>

                  <button className="icon-btn" onClick={() => handleViewProject(item)}>
                    <Eye size={20} />
                  </button>

                  <a href={item.fileURL} download className="icon-btn">
                    <Download size={20} />
                  </a>

                  {/* ✅ Resubmit - pending-ஆக மாற்றும் */}
                  {item.status === "rejected" && (
                    <button
                      className="resubmit-btn"
                      onClick={() => handleResubmit(item.id)}
                    >
                      <RotateCcw size={18} />
                      Resubmit
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* VIEW MODAL */}
        {viewModal && selectedProject && (
          <div className="modal-overlay">
            <div className="view-modal">
              <button className="close-btn" onClick={() => setViewModal(false)}>
                <X size={26} />
              </button>
              <h2>{selectedProject.title}</h2>
              <div className="view-grid">
                <p><strong>ID:</strong> SUB-001</p>
                <p><strong>Subject:</strong> {selectedProject.subject}</p>
                <p><strong>Tech:</strong> {selectedProject.technology}</p>
                <p><strong>Version:</strong> v1</p>
                <p>
                  <strong>Status:</strong>
                  <span className={`status ${selectedProject.status}`}>
                    {selectedProject.status}
                  </span>
                </p>
                <p><strong>Date:</strong> {selectedProject.date}</p>
              </div>
              {selectedProject.status === "approved" && (
                <h3 className="grade-view">Grade: A+</h3>
              )}
              <div className="view-section">
                <h4>Abstract</h4>
                <div className="view-box">
                  An AI-powered system for automated attendance tracking using facial recognition.
                </div>
              </div>
              <div className="view-section">
                <h4>Faculty Feedback</h4>
                <div className="feedback-box">
                  Excellent work. Model accuracy is impressive.
                </div>
              </div>
              <button
                className="download-feedback-btn"
                onClick={() => handleDownloadFeedback(selectedProject)}
              >
                <Download size={18} />
                Download Feedback
              </button>
            </div>
          </div>
        )}

      </div>

    </div>

  );
}
