import { useContext,useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Tooltip } from "bootstrap";
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
    useEffect(() => {
    const tooltipTriggerList = document.querySelectorAll(
        '[data-bs-toggle="tooltip"]'
    );

    tooltipTriggerList.forEach((tooltipTriggerEl) => {
        new Tooltip(tooltipTriggerEl);
    });
    }, []);
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4">
      <div className="container-fluid d-flex justify-content-between">

        {/* Left Side */}
        <div>
          <span className="fw-semibold">
            Welcome, {user?.name}
          </span>
          <span data-bs-toggle="tooltip" title="Role" className="badge bg-primary ms-2 text-capitalize">
            {user?.role}
          </span>
        </div>

        {/* Right Side */}
        <div>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={logout}
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;