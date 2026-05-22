import React, {
  useState,
  useEffect,
  useRef
} from "react";

import { useNavigate } from "react-router-dom";

import "./VerifyCertificates.css";

import {
  LayoutDashboard,
  BookOpen,
  ShieldCheck,
  Bell,
  LogOut,
  Award,
  Search,
  ChevronDown,
  Eye,
  Download,
  BarChart3,
  X,
  CheckCircle2,
  XCircle
} from "lucide-react";

export default function VerifyCertificates() {

  const navigate = useNavigate();

  const dropdownRef = useRef(null);

  const [search,setSearch] =
  useState("");

  const [status,setStatus] =
  useState("All Status");

  const [showDropdown,setShowDropdown] =
  useState(false);

  const [selectedCertificate,
  setSelectedCertificate] =
  useState(null);

  const [certificates,setCertificates] =
  useState([

    {
      id:1,

      title:"AWS Solutions Architect",

      student:"John Doe",

      company:"Amazon",

      category:"Cloud",

      code:"CRT-010",

      date:"Feb 20, 2026",

      status:"pending",

      fileURL:"/Aws.pdf"
    },

    {
      id:2,

      title:"Google Cloud Engineer",

      student:"Jane Smith",

      company:"Google",

      category:"Cloud",

      code:"CRT-011",

      date:"Feb 21, 2026",

      status:"pending",

      fileURL:"/react.pdf"
    },

    {
      id:3,

      title:"Azure Fundamentals",

      student:"Mike Johnson",

      company:"Microsoft",

      category:"Cloud",

      code:"CRT-012",

      date:"Feb 22, 2026",

      status:"approved",

      fileURL:"/python.pdf"
    },

    {
      id:4,

      title:"Kubernetes Admin",

      student:"Alice Brown",

      company:"CNCF",

      category:"DevOps",

      code:"CRT-013",

      date:"Feb 24, 2026",

      status:"rejected",

      fileURL:"/docker.pdf"
    }

  ]);

  /* CLOSE DROPDOWN */

  useEffect(() => {

    const handleOutsideClick = (e) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {

        setShowDropdown(false);

      }

    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

    };

  }, []);

  /* FILTER */

  const filteredCertificates =
  certificates.filter((item)=>{

    const matchSearch =

      item.title
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      item.student
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =

      status === "All Status"

      ? true

      : item.status.toLowerCase()
      === status.toLowerCase();

    return matchSearch && matchStatus;

  });

  /* APPROVE */

  const handleApprove = () => {

    const updatedCertificates =
      certificates.map((item)=>

        item.id === selectedCertificate.id

        ? {
            ...item,
            status:"approved"
          }

        : item
      );

    setCertificates(updatedCertificates);

    setSelectedCertificate(null);

  };

  /* REJECT */

  const handleReject = () => {

    const updatedCertificates =
      certificates.map((item)=>

        item.id === selectedCertificate.id

        ? {
            ...item,
            status:"rejected"
          }

        : item
      );

    setCertificates(updatedCertificates);

    setSelectedCertificate(null);

  };

  return (

    <div className="verify-page">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div>

          <div className="logo">

            <div className="logo-box">
              🎓
            </div>

            <h2>
              ProjectHub+
            </h2>

          </div>

          <div className="menu">

            <div
              className="menu-item"

              onClick={() =>
                navigate("/faculty-dashboard")
              }
            >

              <LayoutDashboard size={20}/>

              Dashboard

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/review-projects")
              }
            >

              <BookOpen size={20}/>

              Review Projects

            </div>

            <div
              className="menu-item active"

              onClick={() =>
                navigate("/verify-certificates")
              }
            >

              <ShieldCheck size={20}/>

              Verify Certificates

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/faculty-notifications")
              }
            >

              <Bell size={20}/>

              Notifications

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

            Sign Out

          </div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="verify-main">

        {/* HEADER */}

        <div className="verify-header">

          <div className="verify-left">

            <h1>
              Verify Certificates
            </h1>

            <p>
              Review and approve student certificates.
            </p>

          </div>

          

        </div>

        {/* FILTERS */}

        <div className="filters">

          {/* SEARCH */}

          <div className="search-box">

            <Search
              size={20}
              color="#9ca3af"
            />

            <input
              type="text"
              placeholder="Search by student or title..."
              value={search}
              onChange={(e)=>
                setSearch(e.target.value)
              }
            />

          </div>

          {/* STATUS */}

          <div
            className="dropdown-wrapper"
            ref={dropdownRef}
          >

            <div
              className="filter-dropdown"

              onClick={() =>
                setShowDropdown(!showDropdown)
              }
            >

              {status}

              <ChevronDown size={20}/>

            </div>

            {
              showDropdown && (

                <div className="dropdown-menu">

                  {
                    [
                      "All Status",
                      "Pending",
                      "Approved",
                      "Rejected"
                    ].map((item)=>(

                      <div
                        key={item}

                        className={
                          status === item
                          ? "dropdown-item active"
                          : "dropdown-item"
                        }

                        onClick={()=>{

                          setStatus(item);

                          setShowDropdown(false);

                        }}
                      >

                        {item}

                      </div>

                    ))
                  }

                </div>

              )
            }

          </div>

        </div>

        {/* LIST */}

        <div className="certificate-list">

          {
            filteredCertificates.map((item)=>(

              <div
                className="certificate-card"
                key={item.id}
              >

                {/* LEFT */}

                <div className="certificate-left">

                  <div className="certificate-icon">

                    <Award size={28}/>

                  </div>

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>

                      {item.student}

                      {" · "}

                      {item.company}

                      {" · "}

                      {item.code}

                    </p>

                  </div>

                </div>

                {/* RIGHT */}

                <div className="certificate-right">

                  <div
                    className={
                      item.status === "approved"

                      ? "approved-badge"

                      : item.status === "rejected"

                      ? "rejected-badge"

                      : "pending-badge"
                    }
                  >

                    {item.status}

                  </div>

                  <Download
                    size={22}

                    className="download-icon"

                    onClick={() =>
                      window.open(
                        item.fileURL,
                        "_blank"
                      )
                    }
                  />

                  <button
                    className="review-btn"

                    onClick={() =>
                      setSelectedCertificate(item)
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

      {/* REVIEW MODAL */}

      {
        selectedCertificate && (

          <div className="review-modal-overlay">

            <div className="certificate-review-modal">

              <button
                className="close-btn"

                onClick={() =>
                  setSelectedCertificate(null)
                }
              >

                <X size={24}/>

              </button>

              <h2>

                Review:

                {" "}

                {selectedCertificate.title}

              </h2>

              <div className="modal-grid">

                <div>

                  <p>

                    <strong>
                      Student:
                    </strong>

                    {" "}

                    {selectedCertificate.student}

                  </p>

                  <p>

                    <strong>
                      Category:
                    </strong>

                    {" "}

                    {selectedCertificate.category}

                  </p>

                </div>

                <div>

                  <p>

                    <strong>
                      Organization:
                    </strong>

                    {" "}

                    {selectedCertificate.company}

                  </p>

                  <p>

                    <strong>
                      Date:
                    </strong>

                    {" "}

                    {selectedCertificate.date}

                  </p>

                </div>

              </div>

              {/* DOWNLOAD */}

              <button
                className="download-file-btn"

                onClick={() =>
                  window.open(
                    selectedCertificate.fileURL,
                    "_blank"
                  )
                }
              >

                <Download size={20}/>

                Download Certificate File

              </button>

              {/* REMARKS */}

              <div className="remarks-box">

                <label>
                  Remarks
                </label>

                <textarea
                  placeholder="Add verification remarks..."
                />

              </div>

              {/* ACTIONS */}

              <div className="modal-actions">

                <button
                  className="approve-btn"

                  onClick={handleApprove}
                >

                  <CheckCircle2 size={22}/>

                  Approve

                </button>

                <button
                  className="reject-btn"

                  onClick={handleReject}
                >

                  <XCircle size={22}/>

                  Reject

                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>
  );
}