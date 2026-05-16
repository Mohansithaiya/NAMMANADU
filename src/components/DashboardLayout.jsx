import "./DashboardLayout.css";

import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

function DashboardLayout() {

  const navigate = useNavigate();

  const location = useLocation();

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <div className="sidebar">

        <h1 className="sidebar-logo">
          NAMMANADU
        </h1>

        <div className="sidebar-links">

          <Link
            to="/dashboard"
            className={
              location.pathname === "/dashboard"
                ? "active-link"
                : ""
            }
          >
            Home
          </Link>

          <Link
            to="/dashboard/complaints"
            className={
              location.pathname.includes("complaints")
                ? "active-link"
                : ""
            }
          >
            Complaints
          </Link>

          <Link
            to="/dashboard/schemes"
            className={
              location.pathname.includes("schemes")
                ? "active-link"
                : ""
            }
          >
            Schemes
          </Link>

          <Link
            to="/dashboard/assistant"
            className={
              location.pathname.includes("assistant")
                ? "active-link"
                : ""
            }
          >
            AI Assistant
          </Link>

          <Link
            to="/dashboard/profile"
            className={
              location.pathname.includes("profile")
                ? "active-link"
                : ""
            }
          >
            Profile
          </Link>

        </div>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>

      {/* CONTENT */}

      <div className="dashboard-content">

        <Outlet />

      </div>

    </div>

  );
}

export default DashboardLayout;