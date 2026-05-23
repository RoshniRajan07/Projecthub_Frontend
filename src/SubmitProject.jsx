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
  X,
  Pencil
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function SubmitProject() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("new");
  const [viewModal, setViewModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Mode: "new" | "edit" | "resubmit"
  const [formMode, setFormMode] = useState("new");
  const [editingProject, setEditingProject] = useState(null);

  const [projectTitle, setProjectTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [abstract, setAbstract] = useState("");
  const [technology, setTechnology] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  const defaultSubmissions = [
    {
      id: 1,
      title: "AI-Based Attendance System",
      subject: "Machine Learning",
      technology: "Python, TensorFlow",
      abstract: "An AI-powered system for automated attendance tracking using facial recognition.",
      faculty: "Dr. Arul",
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
      abstract: "A full-stack e-commerce platform with payment integration.",
      faculty: "Dr. Priya",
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
      abstract: "Secure blockchain based voting system using Ethereum smart contracts.",
      faculty: "Dr. Arul",
      fileName: "ProjectHub.pdf",
      fileURL: "/ProjectHub.pdf",
      date: "Feb 18, 2026",
      status: "rejected"
    }
  ];

  const [submissions, setSubmissions] = useState(defaultSubmissions);
  const facultyList = ["Dr. Arul", "Dr. Priya"];

  const resetForm = () => {
    setProjectTitle("");
    setSubject("");
    setAbstract("");
    setTechnology("");
    setSelectedFaculty("");
    setFile(null);
    setErrors({});
    setEditingProject(null);
    setFormMode("new");
  };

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

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setViewModal(true);
  };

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

  /* EDIT — New Submission tab, pre-filled, blue banner */
  const handleOpenEdit = (item) => {
    setEditingProject(item);
    setProjectTitle(item.title);
    setSubject(item.subject);
    setAbstract(item.abstract || "");
    setTechnology(item.technology);
    setSelectedFaculty(item.faculty || "");
    setFile(null);
    setErrors({});
    setFormMode("edit");
    setActiveTab("new");
  };

  /* RESUBMIT — New Submission tab, pre-filled, yellow banner */
  const handleResubmit = (item) => {
    setEditingProject(item);
    setProjectTitle(item.title);
    setSubject(item.subject);
    setAbstract(item.abstract || "");
    setTechnology(item.technology);
    setSelectedFaculty(item.faculty || "");
    setFile(null);
    setErrors({});
    setFormMode("resubmit");
    // Mark original as resubmitted
    setSubmissions((prev) =>
      prev.map((s) => (s.id === item.id ? { ...s, status: "resubmitted" } : s))
    );
    setActiveTab("new");
  };

  const handleSubmit = () => {
    if (!projectTitle || !subject || !abstract || !technology || !selectedFaculty) {
      setErrors({ message: "All fields are required" });
      return;
    }
    if (formMode !== "edit" && !file) {
      setErrors({ message: "All fields are required" });
      return;
    }

    if (formMode === "edit" && editingProject) {
      setSubmissions((prev) =>
        prev.map((s) =>
          s.id === editingProject.id
            ? {
                ...s,
                title: projectTitle,
                subject,
                abstract,
                technology,
                faculty: selectedFaculty,
                ...(file && { fileName: file.name, fileURL: URL.createObjectURL(file) })
              }
            : s
        )
      );
    } else {
      const newSubmission = {
        id: Date.now(),
        title: projectTitle,
        subject,
        abstract,
        technology,
        faculty: selectedFaculty,
        fileName: file.name,
        fileURL: URL.createObjectURL(file),
        date: new Date().toLocaleDateString("en-US", {
          month: "short", day: "numeric", year: "numeric"
        }),
        status: "pending"
      };
      setSubmissions((prev) => [...prev, newSubmission]);
    }

    resetForm();
    setActiveTab("history");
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
              <LayoutDashboard size={20} /><span>Dashboard</span>
            </div>
            <div className="menu-item active" onClick={() => navigate("/submit-projects")}>
              <Upload size={20} /><span>Submit Project</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/certificates")}>
              <Award size={20} /><span>Certificates</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/profile")}>
              <User size={20} /><span>Profile</span>
            </div>
            <div className="menu-item" onClick={() => navigate("/notifications")}>
              <Bell size={20} /><span>Notifications</span>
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
            <LogOut size={18} /><span>Sign Out</span>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="submit-main">

        <div className="top-header">
          <div>
            <h1>Submit Project</h1>
            <p>Upload and manage your project submissions.</p>
          </div>
        </div>

        {/* TABS */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === "new" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("new");
              if (formMode === "new") resetForm();
            }}
          >
            {formMode === "edit" && activeTab === "new"
              ? "Edit Project"
              : formMode === "resubmit" && activeTab === "new"
              ? "Resubmit Project"
              : "New Submission"}
          </button>
          <button
            className={`tab ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            Submission History
          </button>
        </div>

        {/* FORM */}
        {activeTab === "new" && (
          <div className="form-card">

            {/* Edit banner — blue */}
            {formMode === "edit" && editingProject && (
              <div style={{
                background: "#eff6ff", border: "1px solid #bfdbfe",
                borderRadius: "8px", padding: "10px 16px",
                marginBottom: "16px", fontSize: "14px", color: "#1d4ed8"
              }}>
                ✏️ Editing: <strong>{editingProject.title}</strong> — Update the fields below and save.
              </div>
            )}

            {/* Resubmit banner — yellow */}
            {formMode === "resubmit" && editingProject && (
              <div style={{
                background: "#fff8e1", border: "1px solid #f0c040",
                borderRadius: "8px", padding: "10px 16px",
                marginBottom: "16px", fontSize: "14px", color: "#7a5800"
              }}>
                🔄 Resubmitting: <strong>{editingProject.title}</strong> — Edit your details and upload a new file.
              </div>
            )}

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
                    <option value="IoT">IoT</option>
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

            <div className="form-row">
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
                <label>Select Faculty *</label>
                <div className="select-box">
                  <select value={selectedFaculty} onChange={(e) => setSelectedFaculty(e.target.value)}>
                    <option value="">Select Faculty</option>
                    {facultyList.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>
                Upload Files {formMode === "edit" ? "(optional — leave empty to keep existing)" : "*"}
              </label>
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
                {!file && formMode === "edit" && editingProject?.fileName && (
                  <div className="selected-file" style={{ color: "#6b7280" }}>
                    Current: {editingProject.fileName}
                  </div>
                )}
              </label>
            </div>

            {errors.message && (
              <div className="top-error">{errors.message}</div>
            )}

            <div className="submit-actions">
              <button
                className="cancel-btn"
                onClick={() => { resetForm(); setActiveTab("history"); }}
              >
                Cancel
              </button>
              <button className="submit-btn" onClick={handleSubmit}>
                {formMode === "edit" ? "Save Changes" : formMode === "resubmit" ? "Resubmit Project" : "Submit Project"}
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
                  <div className="history-icon"><Upload size={24} /></div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subject} · {item.technology} · v1</p>
                    {item.status === "approved" && (
                      <span className="grade">Grade: A+</span>
                    )}
                  </div>
                </div>
                <div className="history-right">
                  <span className={`status ${item.status === "resubmitted" ? "pending" : item.status}`}>
                    {item.status === "resubmitted" ? "pending" : item.status}
                  </span>
                  <span className="date">{item.date}</span>

                  <button className="icon-btn" onClick={() => handleViewProject(item)}>
                    <Eye size={20} />
                  </button>

                  <a href={item.fileURL} download className="icon-btn">
                    <Download size={20} />
                  </a>

                  {(item.status === "pending" || item.status === "resubmitted") && (
                    <button className="icon-btn" onClick={() => handleOpenEdit(item)} title="Edit Project">
                      <Pencil size={20} />
                    </button>
                  )}

                  {item.status === "rejected" && (
                    <button className="resubmit-btn" onClick={() => handleResubmit(item)}>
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
                  <strong>Status:</strong>{" "}
                  <span className={`status ${selectedProject.status === "resubmitted" ? "pending" : selectedProject.status}`}>
                    {selectedProject.status === "resubmitted" ? "pending" : selectedProject.status}
                  </span>
                </p>
                <p><strong>Date:</strong> {selectedProject.date}</p>
                {selectedProject.faculty && (
                  <p><strong>Faculty:</strong> {selectedProject.faculty}</p>
                )}
              </div>
              {selectedProject.status === "approved" && (
                <h3 className="grade-view">Grade: A+</h3>
              )}
              <div className="view-section">
                <h4>Abstract</h4>
                <div className="view-box">
                  {selectedProject.abstract || "An AI-powered system for automated attendance tracking using facial recognition."}
                </div>
              </div>
              <div className="view-section">
                <h4>Faculty Feedback</h4>
                <div className="feedback-box">
                  Excellent work. Model accuracy is impressive.
                </div>
              </div>
              <button className="download-feedback-btn" onClick={() => handleDownloadFeedback(selectedProject)}>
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
