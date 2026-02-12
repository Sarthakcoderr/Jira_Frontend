import { Outlet, NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  const { user } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div
        className={`bg-dark text-white p-3 sidebar ${
          sidebarOpen ? "show-sidebar" : ""
        }`}
      >
        <h4 className="text-center mb-4">Mini Jira</h4>

        <ul className="nav flex-column">

        <li className="nav-item">
            <NavLink
            to="/app/dashboard"
            className={({ isActive }) =>
                `nav-link ${isActive ? "active-link" : "text-white"}`
            }
            onClick={() => setSidebarOpen(false)}
            >
            Dashboard
            </NavLink>
        </li>

        <li className="nav-item">
            <NavLink
            to="/app/projects"
            className={({ isActive }) =>
                `nav-link ${isActive ? "active-link" : "text-white"}`
            }
            onClick={() => setSidebarOpen(false)}
            >
            Projects
            </NavLink>
        </li>

        <li className="nav-item">
            <NavLink
            to="/app/my-tickets"
            className={({ isActive }) =>
                `nav-link ${isActive ? "active-link" : "text-white"}`
            }
            onClick={() => setSidebarOpen(false)}
            >
            My Tickets
            </NavLink>
        </li>

        {user?.role === "admin" && (
            <li className="nav-item">
            <NavLink
                to="/app/users"
                className={({ isActive }) =>
                `nav-link ${isActive ? "active-link" : "text-white"}`
                }
                onClick={() => setSidebarOpen(false)}
            >
                User Management
            </NavLink>
            </li>
        )}

        </ul>
      </div>
    
      <div className="flex-fill content-area">

        <div className="d-md-none p-2">
          <button
            className="btn btn-dark"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
        </div>

        <Navbar />

        <div className="container mt-4">
          <Outlet />
        </div>
      </div>

      {/* Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Custom CSS */}
      <style>
        {`
          .sidebar {
            width: 220px;
            min-height: 100vh;
          }
            .active-link {
                background-color: #0d6efd;
                color: white !important;
                border-radius: 6px;
                font-weight: 500;
                }
          /* Desktop */
          @media (min-width: 768px) {
            .sidebar {
              position: relative;
            }
            .content-area {
              margin-left: 0;
            }
          }

          /* Mobile */
          @media (max-width: 767px) {
            .sidebar {
              position: fixed;
              top: 0;
              left: -220px;
              height: 100vh;
              z-index: 1050;
              transition: left 0.3s ease;
            }

            .sidebar.show-sidebar {
              left: 0;
            }

            .sidebar-overlay {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background: rgba(0,0,0,0.3);
              z-index: 1040;
            }
          }
        `}
      </style>
    </div>
  );
};

export default MainLayout;