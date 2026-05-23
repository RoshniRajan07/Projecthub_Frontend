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
  X,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const ITEMS_PER_PAGE = 5;

export default function VerifyCertificates() {

  const navigate = useNavigate();

  const statusDropdownRef = useRef(null);
  const deptDropdownRef = useRef(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [department, setDepartment] = useState("All Departments");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showDeptDropdown, setShowDeptDropdown] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [certificates, setCertificates] = useState([
    { id: 1,  title: "AWS Solutions Architect",   student: "John Doe",     company: "Amazon",     category: "Cloud",    department: "CSE",  code: "CRT-010", date: "Feb 20, 2026", status: "pending",  fileURL: "/Aws.pdf"    },
    { id: 2,  title: "Google Cloud Engineer",      student: "Jane Smith",   company: "Google",     category: "Cloud",    department: "IT",   code: "CRT-011", date: "Feb 21, 2026", status: "pending",  fileURL: "/react.pdf"  },
    { id: 3,  title: "Azure Fundamentals",         student: "Mike Johnson", company: "Microsoft",  category: "Cloud",    department: "ECE",  code: "CRT-012", date: "Feb 22, 2026", status: "approved", fileURL: "/python.pdf" },
    { id: 4,  title: "Kubernetes Admin",           student: "Alice Brown",  company: "CNCF",       category: "DevOps",   department: "CSE",  code: "CRT-013", date: "Feb 24, 2026", status: "rejected", fileURL: "/docker.pdf" },
    { id: 5,  title: "React Developer",            student: "Bob Wilson",   company: "Meta",       category: "Frontend", department: "IT",   code: "CRT-014", date: "Mar 01, 2026", status: "pending",  fileURL: "/react.pdf"  },
    { id: 6,  title: "Python for Data Science",    student: "Carol Lee",    company: "Coursera",   category: "Data",     department: "AIDS", code: "CRT-015", date: "Mar 03, 2026", status: "pending",  fileURL: "/python.pdf" },
    { id: 7,  title: "Docker Certified Associate", student: "David Kim",    company: "Docker",     category: "DevOps",   department: "MECH", code: "CRT-016", date: "Mar 05, 2026", status: "approved", fileURL: "/docker.pdf" },
    { id: 8,  title: "TensorFlow Developer",       student: "Eva Chen",     company: "Google",     category: "AI/ML",    department: "AIDS", code: "CRT-017", date: "Mar 07, 2026", status: "pending",  fileURL: "/Aws.pdf"    },
    { id: 9,  title: "Cisco CCNA",                 student: "Frank Rao",    company: "Cisco",      category: "Network",  department: "ECE",  code: "CRT-018", date: "Mar 09, 2026", status: "rejected", fileURL: "/python.pdf" },
    { id: 10, title: "Ethical Hacking",            student: "Grace Patel",  company: "EC-Council", category: "Security", department: "CSE",  code: "CRT-019", date: "Mar 11, 2026", status: "pending",  fileURL: "/docker.pdf" },
    { id: 11, title: "Power BI Analyst",           student: "Henry Scott",  company: "Microsoft",  category: "Data",     department: "MECH", code: "CRT-020", date: "Mar 13, 2026", status: "approved", fileURL: "/Aws.pdf"    },
    { id: 12, title: "Flutter Developer",          student: "Iris Nair",    company: "Google",     category: "Mobile",   department: "IT",   code: "CRT-021", date: "Mar 15, 2026", status: "pending",  fileURL: "/react.pdf"  },
  ]);

  const DEPARTMENTS = [
    "All Departments", "CSE", "IT", "ECE", "AIDS", "MECH"
  ];

  /* CLOSE DROPDOWNS ON OUTSIDE CLICK */
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target))
        setShowStatusDropdown(false);
      if (deptDropdownRef.current && !deptDropdownRef.current.contains(e.target))
        setShowDeptDropdown(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  /* RESET PAGE ON FILTER CHANGE */
  useEffect(() => { setCurrentPage(1); }, [search, status, department]);

  /* FILTER */
  const filteredCertificates = certificates.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.student.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      status === "All Status" ? true : item.status.toLowerCase() === status.toLowerCase();

    const matchDept =
      department === "All Departments" ? true : item.department === department;

    return matchSearch && matchStatus && matchDept;
  });

  /* PAGINATION */
  const totalPages = Math.ceil(filteredCertificates.length / ITEMS_PER_PAGE);
  const paginatedCertificates = filteredCertificates.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  /* APPROVE */
  const handleApprove = () => {
    setCertificates(certificates.map((item) =>
      item.id === selectedCertificate.id ? { ...item, status: "approved" } : item
    ));
    setSelectedCertificate(null);
  };

  /* REJECT */
  const handleReject = () => {
    setCertificates(certificates.map((item) =>
      item.id === selectedCertificate.id ? { ...item, status: "rejected" } : item
    ));
    setSelectedCertificate(null);
  };

  return (
    <div className="verify-page">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div>
          <div className="logo">
            <div className="logo-box">🎓</div>
            <h2>ProjectHub+</h2>
          </div>

          <div className="menu">
            <div className="menu-item" onClick={() => navigate("/faculty-dashboard")}>
              <LayoutDashboard size={20}/> Dashboard
            </div>
            <div className="menu-item" onClick={() => navigate("/review-projects")}>
              <BookOpen size={20}/> Review Projects
            </div>
            <div className="menu-item active" onClick={() => navigate("/verify-certificates")}>
              <ShieldCheck size={20}/> Verify Certificates
            </div>
            <div className="menu-item" onClick={() => navigate("/faculty-notifications")}>
              <Bell size={20}/> Notifications
            </div>
          </div>
        </div>

        <div className="user-section">
          <div className="user">
            <div className="avatar">A</div>
            <div className="user-text">
              <h4>Dr. Arul</h4>
              <p>Faculty</p>
            </div>
          </div>
          <div className="logout" onClick={() => navigate("/")}>
            <LogOut size={18}/> Sign Out
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="verify-main">

        {/* HEADER */}
        <div className="verify-header">
          <div className="verify-left">
            <h1>Verify Certificates</h1>
            <p>Review and approve student certificates.</p>
          </div>
        </div>

        {/* FILTERS */}
        <div className="filters">

          {/* SEARCH */}
          <div className="search-box">
            <Search size={20} color="#9ca3af"/>
            <input
              type="text"
              placeholder="Search by student or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* DEPARTMENT FILTER */}
          <div className="dropdown-wrapper" ref={deptDropdownRef}>
            <div
              className="filter-dropdown"
              onClick={() => setShowDeptDropdown(!showDeptDropdown)}
            >
              {department}
              <ChevronDown size={20}/>
            </div>
            {showDeptDropdown && (
              <div className="dropdown-menu">
                {DEPARTMENTS.map((item) => (
                  <div
                    key={item}
                    className={department === item ? "dropdown-item active" : "dropdown-item"}
                    onClick={() => { setDepartment(item); setShowDeptDropdown(false); }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* STATUS FILTER */}
          <div className="dropdown-wrapper" ref={statusDropdownRef}>
            <div
              className="filter-dropdown"
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            >
              {status}
              <ChevronDown size={20}/>
            </div>
            {showStatusDropdown && (
              <div className="dropdown-menu">
                {["All Status", "Pending", "Approved", "Rejected"].map((item) => (
                  <div
                    key={item}
                    className={status === item ? "dropdown-item active" : "dropdown-item"}
                    onClick={() => { setStatus(item); setShowStatusDropdown(false); }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* RESULTS COUNT */}
        <div className="results-info">
          Showing {paginatedCertificates.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredCertificates.length)} of {filteredCertificates.length} certificates
        </div>

        {/* LIST */}
        <div className="certificate-list">
          {paginatedCertificates.length === 0 ? (
            <div className="empty-state">
              <Award size={48} color="#d1d5db"/>
              <p>No certificates found for selected filters.</p>
            </div>
          ) : (
            paginatedCertificates.map((item) => (
              <div className="certificate-card" key={item.id}>

                {/* LEFT */}
                <div className="certificate-left">
                  <div className="certificate-icon">
                    <Award size={28}/>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.student}
                      {" · "}{item.company}
                      {" · "}{item.code}
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="certificate-right">
                  <span className="dept-tag">{item.department}</span>

                  <div className={
                    item.status === "approved" ? "approved-badge" :
                    item.status === "rejected" ? "rejected-badge" : "pending-badge"
                  }>
                    {item.status}
                  </div>

                  <Download
                    size={22}
                    className="download-icon"
                    onClick={() => window.open(item.fileURL, "_blank")}
                  />

                  <button className="review-btn" onClick={() => setSelectedCertificate(item)}>
                    <Eye size={18}/> Review
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="page-btn"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={18}/> Previous
            </button>

            <div className="page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={currentPage === page ? "page-number active" : "page-number"}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              className="page-btn"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next <ChevronRight size={18}/>
            </button>
          </div>
        )}

      </main>

      {/* REVIEW MODAL — GitHub & LinkedIn fields removed */}
      {selectedCertificate && (
        <div className="review-modal-overlay">
          <div className="certificate-review-modal">
            <button className="close-btn" onClick={() => setSelectedCertificate(null)}>
              <X size={24}/>
            </button>

            <h2>Review: {selectedCertificate.title}</h2>

            <div className="modal-grid">
              <div>
                <p><strong>Student:</strong> {selectedCertificate.student}</p>
                <p><strong>Category:</strong> {selectedCertificate.category}</p>
              </div>
              <div>
                <p><strong>Organization:</strong> {selectedCertificate.company}</p>
                <p><strong>Department:</strong> {selectedCertificate.department}</p>
                <p><strong>Date:</strong> {selectedCertificate.date}</p>
              </div>
            </div>

            <button
              className="download-file-btn"
              onClick={() => window.open(selectedCertificate.fileURL, "_blank")}
            >
              <Download size={20}/> Download Certificate File
            </button>

            <div className="remarks-box">
              <label>Remarks</label>
              <textarea placeholder="Add verification remarks..."/>
            </div>

            <div className="modal-actions">
              <button className="approve-btn" onClick={handleApprove}>
                <CheckCircle2 size={22}/> Approve
              </button>
              <button className="reject-btn" onClick={handleReject}>
                <XCircle size={22}/> Reject
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
