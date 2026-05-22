import React,{
  useState,
  useEffect,
  useRef
} from "react";

import "./AdminDashboard.css";
import "./ManageUsers.css";

import {
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  LogOut,
  Search,
  ChevronDown,
  UserPlus,
  Pencil,
  Trash2,
  X
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const ManageUsers = () => {

  const navigate = useNavigate();

  const dropdownRef = useRef(null);

  /* ===================================
     STATES
  =================================== */

  const [search,setSearch] =
  useState("");

  const [role,setRole] =
  useState("All Roles");

  const [showDropdown,
  setShowDropdown] =
  useState(false);

  const [editUser,
  setEditUser] =
  useState(null);

  const [showAddModal,
  setShowAddModal] =
  useState(false);

  const [newUser,setNewUser] =
  useState({

    name:"",
    email:"",
    role:"",
    department:"",
    password:""

  });

  /* ===================================
     USERS STATE
  =================================== */

  const [users,setUsers] =
  useState(()=>{

    const savedUsers =
    localStorage.getItem("users");

    if(savedUsers){

      return JSON.parse(savedUsers);

    }

    return [

      {
        id:1,
        name:"John Doe",
        email:"john@university.edu",
        role:"student",
        department:"Computer Science",
        userId:"STU-001"
      },

      {
        id:2,
        name:"Jane Smith",
        email:"jane@university.edu",
        role:"student",
        department:"AI & DS",
        userId:"STU-002"
      },

      {
        id:3,
        name:"Mike Johnson",
        email:"mike@university.edu",
        role:"faculty",
        department:"Machine Learning",
        userId:"FAC-001"
      },

      {
        id:4,
        name:"Admin User",
        email:"admin@university.edu",
        role:"admin",
        department:"Administration",
        userId:"ADM-001"
      }

    ];

  });

  /* ===================================
     SAVE LOCAL STORAGE
  =================================== */

  useEffect(()=>{

    localStorage.setItem(

      "users",

      JSON.stringify(users)

    );

  },[users]);

  /* ===================================
     CLOSE DROPDOWN
  =================================== */

  useEffect(()=>{

    const closeDropdown = (e) => {

      if(
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ){

        setShowDropdown(false);

      }

    };

    document.addEventListener(
      "mousedown",
      closeDropdown
    );

    return () =>

      document.removeEventListener(
        "mousedown",
        closeDropdown
      );

  },[]);

  /* ===================================
     FILTER USERS
  =================================== */

  const filteredUsers =
  users.filter((user)=>{

    const matchSearch =

      user.name
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      user.email
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchRole =

      role === "All Roles"

      ? true

      : user.role
      .toLowerCase()
      === role.toLowerCase();

    return matchSearch &&
    matchRole;

  });

  /* ===================================
     DELETE USER
  =================================== */

  const handleDelete = (id) => {

    const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this user?"
    );

    if(confirmDelete){

      const updatedUsers =
      users.filter((user)=>
        user.id !== id
      );

      setUsers(updatedUsers);

    }

  };

  /* ===================================
     SAVE EDIT
  =================================== */

  const handleSave = () => {

    const updatedUsers =
    users.map((user)=>{

      if(user.id === editUser.id){

        let updatedId = "";

        if(editUser.role === "student"){

          const studentCount =

            users.filter(
              (u)=>

                u.role === "student" &&

                u.id !== editUser.id
            ).length + 1;

          updatedId =
          `STU-${String(studentCount)
          .padStart(3,"0")}`;

        }

        else if(
          editUser.role === "faculty"
        ){

          const facultyCount =

            users.filter(
              (u)=>

                u.role === "faculty" &&

                u.id !== editUser.id
            ).length + 1;

          updatedId =
          `FAC-${String(facultyCount)
          .padStart(3,"0")}`;

        }

        else{

          const adminCount =

            users.filter(
              (u)=>

                u.role === "admin" &&

                u.id !== editUser.id
            ).length + 1;

          updatedId =
          `ADM-${String(adminCount)
          .padStart(3,"0")}`;

        }

        return {

          ...editUser,

          userId:updatedId

        };

      }

      return user;

    });

    setUsers(updatedUsers);

    setEditUser(null);

  };

  /* ===================================
     CREATE USER
  =================================== */

  const handleCreateUser = () => {

    if(
      !newUser.name ||
      !newUser.email ||
      !newUser.role
    ){

      alert(
        "Please fill all required fields"
      );

      return;

    }

    let generatedId = "";

    /* STUDENT */

    if(newUser.role === "student"){

      const studentCount =

        users.filter(
          (u)=>u.role === "student"
        ).length + 1;

      generatedId =
      `STU-${String(studentCount)
      .padStart(3,"0")}`;

    }

    /* FACULTY */

    else if(
      newUser.role === "faculty"
    ){

      const facultyCount =

        users.filter(
          (u)=>u.role === "faculty"
        ).length + 1;

      generatedId =
      `FAC-${String(facultyCount)
      .padStart(3,"0")}`;

    }

    /* ADMIN */

    else{

      const adminCount =

        users.filter(
          (u)=>u.role === "admin"
        ).length + 1;

      generatedId =
      `ADM-${String(adminCount)
      .padStart(3,"0")}`;

    }

    const createdUser = {

      id:Date.now(),

      name:newUser.name,

      email:newUser.email,

      role:newUser.role,

      department:newUser.department,

      userId:generatedId

    };

    setUsers([
      ...users,
      createdUser
    ]);

    setShowAddModal(false);

    setNewUser({

      name:"",
      email:"",
      role:"",
      department:"",
      password:""

    });

  };

  return (

    <div className="faculty-page">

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
                navigate("/admin-dashboard")
              }
            >

              <LayoutDashboard size={20}/>

              Dashboard

            </div>

            <div className="menu-item active">

              <Users size={20}/>

              Manage Users

            </div>

            <div className="menu-item"  onClick={() =>
                navigate("/admin-settings")
              }>

              <Settings size={20}/>

              Settings

            </div>

            <div
              className="menu-item"

              onClick={() =>
                navigate("/admin-notifications")
              }
            >

              <Bell size={20}/>

              Notifications

            </div>

          </div>

        </div>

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

            Sign Out

          </div>

        </div>

      </aside>

      {/* MAIN */}

      <main className="faculty-main">

        <div className="manage-users-page">

          {/* HEADER */}

          <div className="manage-users-header">

            <div>

              <h1>
                Manage Users
              </h1>

              <p>
                Create, edit and manage users.
              </p>

            </div>

            <div className="header-buttons">

              <button
                className="add-user-btn"

                onClick={() =>
                  setShowAddModal(true)
                }
              >

                <UserPlus size={18}/>

                Add User

              </button>

            </div>

          </div>

          {/* FILTERS */}

          <div className="manage-filters">

            <div className="search-box">

              <Search size={18}/>

              <input
                type="text"
                placeholder="Search users..."
                value={search}

                onChange={(e)=>
                  setSearch(e.target.value)
                }
              />

            </div>

            <div
              className="dropdown-wrapper"
              ref={dropdownRef}
            >

              <button
                className="role-filter-btn"

                onClick={() =>
                  setShowDropdown(
                    !showDropdown
                  )
                }
              >

                <span className="role-text">
                  {role}
                </span>

                <ChevronDown
                  size={18}
                  className="dropdown-arrow"
                />

              </button>

              {
                showDropdown && (

                  <div className="role-dropdown">

                    {
                      [
                        "All Roles",
                        "student",
                        "faculty",
                        "admin"
                      ].map((item)=>(

                        <div
                          key={item}

                          className={
                            role === item
                            ? "role-option active"
                            : "role-option"
                          }

                          onClick={()=>{

                            setRole(item);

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

          {/* TABLE */}

          <div className="users-table-wrapper">

            <table className="users-table">

              <thead>

                <tr>

                  <th>User</th>

                  <th>Role</th>

                  <th>Department</th>

                  <th>ID</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {
                  filteredUsers.map((user)=>(

                    <tr key={user.id}>

                      <td>

                        <div className="user-info">

                          <h4>
                            {user.name}
                          </h4>

                          <p>
                            {user.email}
                          </p>

                        </div>

                      </td>

                      <td>

                        <span
                          className={

                            user.role === "student"

                            ? "student-badge"

                            : user.role === "faculty"

                            ? "faculty-badge"

                            : "admin-badge"

                          }
                        >

                          {user.role}

                        </span>

                      </td>

                      <td>
                        {user.department}
                      </td>

                      <td>
                        {user.userId}
                      </td>

                      <td>

                        <div className="action-icons">

                          <Pencil
                            size={18}
                            className="edit-icon"

                            onClick={() =>
                              setEditUser(user)
                            }
                          />

                          <Trash2
                            size={18}
                            className="delete-icon"

                            onClick={() =>
                              handleDelete(user.id)
                            }
                          />

                        </div>

                      </td>

                    </tr>

                  ))
                }

              </tbody>

            </table>

          </div>

        </div>

      </main>
      {/* ===================================
   CREATE USER MODAL
=================================== */}

{/* ===================================
   CREATE USER MODAL
=================================== */}

{
  showAddModal && (

    <div className="modal-overlay">

      <div className="create-user-modal">

        {/* CLOSE */}

        <button
          className="close-modal-btn"

          onClick={() =>
            setShowAddModal(false)
          }
        >

          ✕

        </button>

        {/* TITLE */}

        <h2>
          Create New User
        </h2>

        {/* FORM */}

        <div className="create-user-form">

          {/* FULL NAME */}

          <div className="input-group">

            <label>
              Full Name *
            </label>

            <input
              type="text"

              placeholder="Enter name"

              value={newUser.name}

              onChange={(e)=>

                setNewUser({

                  ...newUser,

                  name:e.target.value

                })

              }
            />

          </div>

          {/* EMAIL */}

          <div className="input-group">

            <label>
              Email *
            </label>

            <input
              type="email"

              placeholder="user@university.edu"

              value={newUser.email}

              onChange={(e)=>

                setNewUser({

                  ...newUser,

                  email:e.target.value

                })

              }
            />

          </div>

          {/* ROLE + DEPARTMENT */}

          <div className="double-inputs">

            {/* ROLE */}

            <div className="input-group">

              <label>
                Role *
              </label>

              <select

                value={newUser.role}

                onChange={(e)=>

                  setNewUser({

                    ...newUser,

                    role:e.target.value

                  })

                }
              >

                <option value="">
                  Select role
                </option>

                <option value="student">
                  Student
                </option>

                <option value="faculty">
                  Faculty
                </option>

                <option value="admin">
                  Admin
                </option>

              </select>

            </div>

            {/* DEPARTMENT */}

            <div className="input-group">

              <label>
                Department
              </label>

              <input
                type="text"

                placeholder="Department"

                value={newUser.department}

                onChange={(e)=>

                  setNewUser({

                    ...newUser,

                    department:e.target.value

                  })

                }
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div className="input-group">

            <label>
              Password
            </label>

            <input
              type="password"

              placeholder="Set password"

              autoComplete="new-password"

              value={newUser.password}

              onChange={(e)=>

                setNewUser({

                  ...newUser,

                  password:e.target.value

                })

              }
            />

          </div>

          {/* BUTTON */}

          <button
            className="create-user-submit-btn"

            onClick={handleCreateUser}
          >

            Create User

          </button>

        </div>

      </div>

    </div>

  )
}

    </div>

  );

};

export default ManageUsers;