import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Developer");

  const fetchUsers = async () => {
    try {
      const data = await apiRequest("/users");
      setUsers(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async () => {
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      await apiRequest("/auth/register", "POST", {
        name,
        email,
        password,
        role
      });

      setName("");
      setEmail("");
      setPassword("");
      setRole("Developer");

      fetchUsers();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">User Management</h3>

      {/* Create User Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Create New User</h5>

          <div className="row g-3">
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="admin">Admin</option>
                <option value="developer">Developer</option>
              </select>
            </div>

            <div className="col-md-1">
              <button
                className="btn btn-primary w-100"
                onClick={handleCreate}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">All Users</h5>

          <table className="table table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="badge bg-secondary fw-normal text-capitalize">
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;