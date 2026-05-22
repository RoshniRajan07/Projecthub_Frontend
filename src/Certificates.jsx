import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import "./Certificates.css";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  LayoutDashboard,
  Upload,
  Award,
  User,
  Bell,
  LogOut,
  Download,
  Trash2,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const defaultCertificates = [

  {
    title: "AWS Cloud Practitioner",

    org: "Amazon · Cloud · CRT-001",

    status: "approved",

    date: "Jan 15, 2026",

    fileName: "aws.pdf",

    fileURL: "/Aws.pdf",
  },

  {
    title: "React Advanced",

    org: "Meta · Frontend · CRT-002",

    status: "pending",

    date: "Feb 10, 2026",

    fileName: "react.pdf",

    fileURL: "/react.pdf",
  },

  {
    title: "Python for ML",

    org: "Coursera · AI/ML · CRT-003",

    status: "approved",

    date: "Dec 20, 2025",

    fileName: "python.pdf",

    fileURL: "/python.pdf",
  },

  {
    title: "Docker Certified",

    org: "Docker Inc · DevOps · CRT-004",

    status: "rejected",

    date: "Feb 28, 2026",

    fileName: "docker.pdf",

    fileURL: "/docker.pdf",
  },

];

const Certificates = () => {

  const navigate = useNavigate();

  const [showModal, setShowModal] =
    useState(false);

  /* LOCAL STORAGE */

  const [certificateList, setCertificateList] =
    useState(() => {

      const savedCertificates =
        localStorage.getItem("certificates");

      return savedCertificates
        ? JSON.parse(savedCertificates)
        : defaultCertificates;

    });

  useEffect(() => {

    localStorage.setItem(
      "certificates",
      JSON.stringify(certificateList)
    );

  }, [certificateList]);

  /* FORM */

  const [certificateData, setCertificateData] =
    useState({

      title: "",

      organization: "",

      category: "",

      issueDate: "",

      file: null,

      fileURL: "",

    });

  const fileInputRef = useRef(null);

  /* INPUT */

  const handleChange = (e) => {

    setCertificateData({

      ...certificateData,

      [e.target.name]: e.target.value,

    });

  };

  /* FILE */

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = () => {

      setCertificateData({

        ...certificateData,

        file: file,

        fileURL: reader.result,

      });

    };

  };

  /* SUBMIT */

  const handleCertificateSubmit = () => {

    if (

      !certificateData.title ||

      !certificateData.organization ||

      !certificateData.category ||

      !certificateData.issueDate ||

      !certificateData.file

    ) {

      alert("All fields are required");

      return;

    }

    const newCertificate = {

      title: certificateData.title,

      org:
        `${certificateData.organization}
         ·
         ${certificateData.category}`,

      status: "pending",

      date: certificateData.issueDate,

      fileName: certificateData.file.name,

      fileURL: certificateData.fileURL,

    };

    setCertificateList([

      ...certificateList,

      newCertificate,

    ]);

    alert(
      "Certificate Uploaded Successfully"
    );

    setShowModal(false);

    setCertificateData({

      title: "",

      organization: "",

      category: "",

      issueDate: "",

      file: null,

      fileURL: "",

    });

  };

  /* OPEN PDF */

  const handleViewCertificate = (item) => {

    if (!item.fileURL) {

      alert("File not found");

      return;

    }

    window.open(
      item.fileURL,
      "_blank"
    );

  };

  /* DELETE */

  const handleDelete = (index) => {

    const confirmDelete =
      window.confirm(
        "Delete this certificate?"
      );

    if (confirmDelete) {

      const updatedCertificates =
        certificateList.filter(
          (_, i) => i !== index
        );

      setCertificateList(
        updatedCertificates
      );

      localStorage.setItem(
        "certificates",
        JSON.stringify(updatedCertificates)
      );

    }

  };

  /* EXPORT PDF */

  const handleExport = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "Certificates Report",
      14,
      20
    );

    const tableColumn = [

      "Title",

      "Organization",

      "Status",

      "Date",

      "File Name",

    ];

    const tableRows = [];

    certificateList.forEach((item) => {

      const rowData = [

        item.title,

        item.org,

        item.status,

        item.date,

        item.fileName || "No File",

      ];

      tableRows.push(rowData);

    });

    autoTable(doc, {

      head: [tableColumn],

      body: tableRows,

      startY: 30,

    });

    doc.save(
      "Certificates_Report.pdf"
    );

  };

  return (

    <div className="certificate-page">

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
                navigate("/dashboard")
              }
            >

              <LayoutDashboard size={20} />

              <span>Dashboard</span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/submit-project")
              }
            >

              <Upload size={20} />

              <span>Submit Project</span>

            </div>

            <div
              className="menu-item active"
              onClick={() =>
                navigate("/certificates")
              }
            >

              <Award size={20} />

              <span>Certificates</span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/profile")
              }
            >

              <User size={20} />

              <span>Profile</span>

            </div>

            <div
              className="menu-item"
              onClick={() =>
                navigate("/notifications")
              }
            >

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
            onClick={() =>
              navigate("/")
            }
          >

            <LogOut size={16} />

            <span>Sign Out</span>

          </div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="certificate-main">

        {/* HEADER */}

        <div className="certificate-header">

          <div className="header-left">

            <h1>Certificates</h1>

            <p>
              Upload and track your
              certificate verifications.
            </p>

          </div>

          <div className="header-actions">

            

            <button
              className="add-btn"
              onClick={() =>
                setShowModal(true)
              }
            >

              <Plus size={18} />

              Add Certificate

            </button>

          </div>

        </div>

        {/* LIST */}

        <div className="certificate-list">

          {certificateList.map((item, index) => (

            <div
              className="certificate-card"
              key={index}
            >

              {/* LEFT */}

              <div className="certificate-left">

                <div className="certificate-icon">

                  <Award size={22} />

                </div>

                <div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.org}
                  </p>

                </div>

              </div>

              {/* RIGHT */}

              <div className="certificate-right">

                <span
                  className={`status ${item.status}`}
                >

                  {item.status}

                </span>

                <span className="date">
                  {item.date}
                </span>

                {/* DOWNLOAD */}

                <Download
                  className="action-icon"
                  size={18}
                  onClick={() =>
                    handleViewCertificate(item)
                  }
                />

                {/* DELETE */}

                <Trash2
                  className="delete-icon"
                  size={18}
                  onClick={() =>
                    handleDelete(index)
                  }
                />

              </div>

            </div>

          ))}

        </div>

        {/* MODAL */}

        {showModal && (

          <div className="modal-overlay">

            <div
              className="certificate-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              {/* TOP */}

              <div className="modal-top">

                <h2>
                  Upload Certificate
                </h2>

                <button
                  className="close-btn"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  ✕
                </button>

              </div>

              {/* TITLE */}

              <div className="modal-group">

                <label>
                  Certificate Title *
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. AWS Cloud Practitioner"
                  value={certificateData.title}
                  onChange={handleChange}
                />

              </div>

              {/* ROW */}

              <div className="modal-row">

                <div className="modal-group">

                  <label>
                    Organization *
                  </label>

                  <input
                    type="text"
                    name="organization"
                    placeholder="e.g. Amazon"
                    value={certificateData.organization}
                    onChange={handleChange}
                  />

                </div>

                <div className="modal-group">

                  <label>
                    Category *
                  </label>

                  <select
                    name="category"
                    value={certificateData.category}
                    onChange={handleChange}
                  >

                    <option value="">
                      Select
                    </option>

                    <option>
                      Cloud
                    </option>

                    <option>
                      Frontend
                    </option>

                    <option>
                      Backend
                    </option>

                    <option>
                      AI/ML
                    </option>

                    <option>
                      DevOps
                    </option>

                  </select>

                </div>

              </div>

              {/* DATE */}

              <div className="modal-group">

                <label>
                  Issue Date *
                </label>

                <input
                  type="date"
                  name="issueDate"
                  value={
                    certificateData.issueDate
                  }
                  onChange={handleChange}
                />

              </div>

              {/* FILE */}

              <div className="modal-group">

                <label>
                  Upload Certificate *
                </label>

                <div
                  className="upload-area"
                  onClick={() =>
                    fileInputRef.current.click()
                  }
                >

                  <Upload size={24} />

                  <p>
                    Click to upload certificate
                  </p>

                  {certificateData.file && (

                    <span className="selected-file">

                      {
                        certificateData.file.name
                      }

                    </span>

                  )}

                </div>

                <input
                  type="file"
                  accept="application/pdf,image/*"
                  ref={fileInputRef}
                  style={{
                    display:"none"
                  }}
                  onChange={handleFileChange}
                />

              </div>

              {/* BUTTON */}

              <button
                className="submit-certificate-btn"
                onClick={
                  handleCertificateSubmit
                }
              >

                Submit for Verification

              </button>

            </div>

          </div>

        )}

      </main>

    </div>

  );

};

export default Certificates;