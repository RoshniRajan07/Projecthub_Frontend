import React, { useState, useRef, useEffect } from "react";
import "./Certificates.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  LayoutDashboard, Upload, Award, User, Bell, LogOut,
  Download, Trash2, Plus, RotateCcw, Pencil, X, ChevronDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const defaultCertificates = [
  {
    title: "AWS Cloud Practitioner",
    org: "Amazon · Cloud · CRT-001",
    organization: "Amazon",
    category: "Cloud",
    status: "approved",
    date: "Jan 15, 2026",
    issueDate: "2026-01-15",
    fileName: "aws.pdf",
    fileURL: "/Aws.pdf",
  },
  {
    title: "React Advanced",
    org: "Meta · Frontend · CRT-002",
    organization: "Meta",
    category: "Frontend",
    status: "pending",
    date: "Feb 10, 2026",
    issueDate: "2026-02-10",
    fileName: "react.pdf",
    fileURL: "/react.pdf",
  },
  {
    title: "Python for ML",
    org: "Coursera · AI/ML · CRT-003",
    organization: "Coursera",
    category: "AI/ML",
    status: "approved",
    date: "Dec 20, 2025",
    issueDate: "2025-12-20",
    fileName: "python.pdf",
    fileURL: "/python.pdf",
  },
  {
    title: "Docker Certified",
    org: "Docker Inc · DevOps · CRT-004",
    organization: "Docker Inc",
    category: "DevOps",
    status: "rejected",
    date: "Feb 28, 2026",
    issueDate: "2026-02-28",
    fileName: "docker.pdf",
    fileURL: "/docker.pdf",
  },
];

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #e0e0e0",
  borderRadius: "10px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  background: "#f9f9f9",
  color: "#1a1a1a",
  fontFamily: "inherit",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontSize: "13px",
  fontWeight: 600,
  color: "#374151",
};

const Certificates = () => {
  const navigate = useNavigate();

  // Single modal for upload / edit / resubmit
  const [showModal, setShowModal] = useState(false);
  // mode: "upload" | "edit" | "resubmit"
  const [modalMode, setModalMode] = useState("upload");
  const [modalIndex, setModalIndex] = useState(null);

  const [certificateList, setCertificateList] = useState(() => {
    const saved = localStorage.getItem("certificates");
    return saved ? JSON.parse(saved) : defaultCertificates;
  });

  useEffect(() => {
    localStorage.setItem("certificates", JSON.stringify(certificateList));
  }, [certificateList]);

  const [certificateData, setCertificateData] = useState({
    title: "", organization: "", category: "", issueDate: "", faculty: "", file: null, fileURL: "",
  });

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setCertificateData({ ...certificateData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setCertificateData({ ...certificateData, file, fileURL: reader.result });
    };
  };

  /* OPEN MODAL helpers */
  const openUploadModal = () => {
    setCertificateData({ title: "", organization: "", category: "", issueDate: "", faculty: "", file: null, fileURL: "" });
    setModalMode("upload");
    setModalIndex(null);
    setShowModal(true);
  };

  /* EDIT — same modal, pre-filled, no file required */
  const handleOpenEdit = (index) => {
    const cert = certificateList[index];
    let org = cert.organization || "";
    let cat = cert.category || "";
    if (!org && cert.org) {
      const parts = cert.org.split("·").map(s => s.trim());
      org = parts[0] || "";
      if (!cat) cat = parts[1] || "";
    }
    setCertificateData({
      title: cert.title || "",
      organization: org,
      category: cat,
      issueDate: cert.issueDate || cert.date || "",
      faculty: cert.faculty || "",
      file: null,
      fileURL: "",
    });
    setModalMode("edit");
    setModalIndex(index);
    setShowModal(true);
  };

  /* RESUBMIT — same modal, pre-filled, file required */
  const handleOpenResubmit = (index) => {
    const cert = certificateList[index];
    let org = cert.organization || "";
    let cat = cert.category || "";
    if (!org && cert.org) {
      const parts = cert.org.split("·").map(s => s.trim());
      org = parts[0] || "";
      if (!cat) cat = parts[1] || "";
    }
    setCertificateData({
      title: cert.title || "",
      organization: org,
      category: cat,
      issueDate: cert.issueDate || cert.date || "",
      faculty: cert.faculty || "",
      file: null,
      fileURL: "",
    });
    setModalMode("resubmit");
    setModalIndex(index);
    setShowModal(true);
  };

  /* SUBMIT */
  const handleCertificateSubmit = () => {
    const { title, organization, category, issueDate, faculty, file } = certificateData;

    if (!title || !organization || !category || !issueDate || !faculty) {
      alert("All fields are required");
      return;
    }
    // File required only for upload and resubmit
    if (modalMode !== "edit" && !file) {
      alert("Please upload a certificate file");
      return;
    }

    if (modalMode === "edit" && modalIndex !== null) {
      // Update existing entry — keep old file if no new file
      const updated = certificateList.map((c, i) =>
        i === modalIndex
          ? {
              ...c,
              title,
              organization,
              category,
              issueDate,
              date: issueDate,
              org: `${organization} · ${category}`,
              faculty,
              ...(file && { fileName: file.name, fileURL: certificateData.fileURL }),
            }
          : c
      );
      setCertificateList(updated);
    } else if (modalMode === "resubmit" && modalIndex !== null) {
      // Replace rejected entry with new pending one
      const newCert = {
        title, organization, category, faculty,
        org: `${organization} · ${category}`,
        status: "pending",
        date: issueDate,
        issueDate,
        fileName: file.name,
        fileURL: certificateData.fileURL,
      };
      setCertificateList(certificateList.map((c, i) => i === modalIndex ? newCert : c));
    } else {
      // New upload
      const newCert = {
        title, organization, category, faculty,
        org: `${organization} · ${category}`,
        status: "pending",
        date: issueDate,
        issueDate,
        fileName: file.name,
        fileURL: certificateData.fileURL,
      };
      setCertificateList([...certificateList, newCert]);
    }

    setShowModal(false);
    setModalIndex(null);
    setCertificateData({ title: "", organization: "", category: "", issueDate: "", faculty: "", file: null, fileURL: "" });
  };

  const handleViewCertificate = (item) => {
    if (!item.fileURL) { alert("File not found"); return; }
    window.open(item.fileURL, "_blank");
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this certificate?")) {
      setCertificateList(certificateList.filter((_, i) => i !== index));
    }
  };

  const handleExport = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Certificates Report", 14, 20);
    autoTable(doc, {
      head: [["Title", "Organization", "Status", "Date", "File Name"]],
      body: certificateList.map((item) => [item.title, item.org, item.status, item.date, item.fileName || "No File"]),
      startY: 30,
    });
    doc.save("Certificates_Report.pdf");
  };

  /* Modal heading & button label */
  const modalTitle =
    modalMode === "edit" ? "Edit Certificate" :
    modalMode === "resubmit" ? "Resubmit Certificate" :
    "Upload Certificate";

  const modalBtn =
    modalMode === "edit" ? "Save Changes" :
    modalMode === "resubmit" ? "Resubmit for Verification" :
    "Submit for Verification";

  return (
    <div className="certificate-page">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub<span>+</span></h2>
          </div>
          <div className="menu">
            <div className="menu-item" onClick={() => navigate("/dashboard")}><LayoutDashboard size={20} /><span>Dashboard</span></div>
            <div className="menu-item" onClick={() => navigate("/submit-project")}><Upload size={20} /><span>Submit Project</span></div>
            <div className="menu-item active" onClick={() => navigate("/certificates")}><Award size={20} /><span>Certificates</span></div>
            <div className="menu-item" onClick={() => navigate("/profile")}><User size={20} /><span>Profile</span></div>
            <div className="menu-item" onClick={() => navigate("/notifications")}><Bell size={20} /><span>Notifications</span></div>
          </div>
        </div>
        <div className="user-section">
          <div className="user">
            <div className="avatar">R</div>
            <div className="user-text"><h4>Roshni</h4><p>Student</p></div>
          </div>
          <div className="logout" onClick={() => navigate("/")}><LogOut size={16} /><span>Sign Out</span></div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="certificate-main">
        <div className="certificate-header">
          <div className="header-left">
            <h1>Certificates</h1>
            <p>Upload and track your certificate verifications.</p>
          </div>
          <div className="header-actions">
            <button className="add-btn" onClick={openUploadModal}>
              <Plus size={18} /> Add Certificate
            </button>
          </div>
        </div>

        {/* LIST */}
        <div className="certificate-list">
          {certificateList.map((item, index) => (
            <div className="certificate-card" key={index}>
              <div className="certificate-left">
                <div className="certificate-icon"><Award size={22} /></div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.org}</p>
                </div>
              </div>
              <div className="certificate-right">
                <span className={`status ${item.status}`}>{item.status}</span>
                <span className="date">{item.date}</span>

                <Download className="action-icon" size={18} onClick={() => handleViewCertificate(item)} />

                {/* Edit - only for pending */}
                {item.status === "pending" && (
                  <Pencil
                    size={18}
                    style={{ cursor: "pointer", color: "#6b7280" }}
                    onClick={() => handleOpenEdit(index)}
                    title="Edit"
                  />
                )}

                {/* Resubmit - only for rejected */}
                {item.status === "rejected" && (
                  <button className="resubmit-btn" onClick={() => handleOpenResubmit(index)}>
                    <RotateCcw size={15} />
                    Resubmit
                  </button>
                )}

                <Trash2 className="delete-icon" size={18} onClick={() => handleDelete(index)} />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* SINGLE MODAL — upload / edit / resubmit */}
      {showModal && (
        <div className="modal-overlay">
          <div className="certificate-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <h2>{modalTitle}</h2>
              <button
                className="close-btn"
                onClick={() => { setShowModal(false); setModalIndex(null); }}
                style={{ flexShrink: 0 }}
              >✕</button>
            </div>

            {/* Banner for edit */}
            {modalMode === "edit" && modalIndex !== null && (
              <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "10px 14px", marginBottom: "14px", fontSize: "13px", color: "#1d4ed8" }}>
                ✏️ Editing: <strong>{certificateList[modalIndex]?.title}</strong> — Update fields and save.
              </div>
            )}

            {/* Banner for resubmit */}
            {modalMode === "resubmit" && modalIndex !== null && (
              <div style={{ background: "#fff8e1", border: "1px solid #f0c040", borderRadius: "8px", padding: "10px 14px", marginBottom: "14px", fontSize: "13px", color: "#7a5800" }}>
                🔄 Resubmitting: <strong>{certificateList[modalIndex]?.title}</strong> — Update details and upload new file.
              </div>
            )}

            <div className="modal-group">
              <label>Certificate Title *</label>
              <input type="text" name="title" placeholder="e.g. AWS Cloud Practitioner" value={certificateData.title} onChange={handleChange} />
            </div>

            <div className="modal-row">
              <div className="modal-group">
                <label>Organization *</label>
                <input type="text" name="organization" placeholder="e.g. Amazon" value={certificateData.organization} onChange={handleChange} />
              </div>
              <div className="modal-group">
                <label>Category *</label>
                <select name="category" value={certificateData.category} onChange={handleChange}>
                  <option value="">Select</option>
                  <option>Cloud</option>
                  <option>Frontend</option>
                  <option>Backend</option>
                  <option>AI/ML</option>
                  <option>DevOps</option>
                </select>
              </div>
            </div>

            <div className="modal-group">
              <label>Issue Date *</label>
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <input
                  type="date"
                  name="issueDate"
                  value={certificateData.issueDate}
                  onChange={handleChange}
                  style={{ width: "100%", padding: "0 40px 0 14px", height: "40px", border: "1px solid #d1d5db", borderRadius: "12px", fontSize: "12px", background: "#ffffff", color: "#111827", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
                />
                <span style={{ position: "absolute", right: "12px", pointerEvents: "none", color: "#6b7280", fontSize: "16px" }}>📅</span>
              </div>
            </div>

            <div className="modal-group">
              <label>Select Faculty *</label>
              <div style={{ position: "relative" }}>
                <select name="faculty" value={certificateData.faculty} onChange={handleChange}
                  style={{ height: "40px", background: "#ffffff", color: "#111827", border: "1px solid #d1d5db", borderRadius: "12px", padding: "0 36px 0 14px", fontSize: "12px", outline: "none", width: "100%", appearance: "none", WebkitAppearance: "none", MozAppearance: "none", cursor: "pointer", fontFamily: "inherit" }}
                >
                  <option value="">Select Faculty</option>
                  <option value="Dr. Arul">Dr. Arul</option>
                  <option value="Dr. Priya">Dr. Priya</option>
                </select>
                <ChevronDown size={16} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#555" }} />
              </div>
            </div>

            <div className="modal-group">
              <label>Upload Certificate {modalMode === "edit" ? "(optional — keep existing if empty)" : "*"}</label>
              <div className="upload-area" onClick={() => fileInputRef.current.click()}>
                <Upload size={24} />
                <p>Click to upload certificate</p>
                {certificateData.file
                  ? <span className="selected-file">{certificateData.file.name}</span>
                  : modalMode === "edit" && modalIndex !== null && certificateList[modalIndex]?.fileName
                    ? <span className="selected-file" style={{ color: "#6b7280" }}>Current: {certificateList[modalIndex].fileName}</span>
                    : null
                }
              </div>
              <input type="file" accept="application/pdf,image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
            </div>

            <button className="submit-certificate-btn" onClick={handleCertificateSubmit}>
              {modalBtn}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Certificates;
