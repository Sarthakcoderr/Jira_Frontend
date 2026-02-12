import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

const Tickets = () => {
  const { projectId } = useParams();

  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignedTo, setAssignedTo] = useState("");
  const [projectName, setProjectName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const fetchTickets = async () => {
    try {
      const data = await apiRequest(`/tickets/${projectId}`);
      setTickets(data);
    } catch (error) {
      console.error(error.message);
    }
  };
  const fetchProject = async () => {
    try {
        const data = await apiRequest(`/projects/${projectId}`);
        setProjectName(data.name);
    } catch (error) {
        console.error(error.message);
    }
    };
  const fetchUsers = async () => {
    try {
      const data = await apiRequest("/users");
      setUsers(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchTickets();
    fetchUsers();
    fetchProject();
  }, [projectId]);

  const handleCreate = async () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      const payload = {
        title,
        priority,
        project: projectId
      };

      if (assignedTo) payload.assignedTo = assignedTo;

      await apiRequest("/tickets", "POST", payload);

      setTitle("");
      setPriority("Medium");
      setAssignedTo("");

      fetchTickets();

    setShowModal(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const updateTicket = async (id, updates) => {
    try {
      await apiRequest(`/tickets/${id}`, "PUT", updates);
      fetchTickets();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex flex-column">
        <h3>Project Tickets</h3>
        <small className="text-primary">
            {projectName}
        </small>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          + Add Ticket
        </button>
      </div>

      {/* Tickets Table */}
      <div className="card shadow-sm">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {tickets.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No tickets found
                    </td>
                  </tr>
                ) : (
                  tickets.map((ticket) => (
                    <tr key={ticket._id}>
                      <td>{ticket.title}</td>

                      <td>
                        <span
                          className={`badge ${
                            ticket.priority === "High"
                              ? "bg-danger"
                              : ticket.priority === "Medium"
                              ? "bg-warning text-dark"
                              : "bg-success"
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </td>

                      <td>
                        <select
                          className="form-select"
                          value={ticket.assignedTo?._id || ""}
                          onChange={(e) =>
                            updateTicket(ticket._id, {
                              assignedTo: e.target.value || null
                            })
                          }
                        >
                          <option value="">Unassigned</option>
                          {users.map((user) => (
                            <option key={user._id} value={user._id}>
                              {user.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <select
                          className="form-select"
                          value={ticket.status}
                          onChange={(e) =>
                            updateTicket(ticket._id, {
                              status: e.target.value
                            })
                          }
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Done</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
{showModal && (
  <>
    <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Create Ticket</h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>

          <div className="modal-body">

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Priority</label>
              <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Assign To</label>
              <select
                className="form-select"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
              >
                <option value="">Unassigned</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              onClick={handleCreate}
            >
              Save Ticket
            </button>
          </div>

        </div>
      </div>
    </div>

    {/* Backdrop */}
    <div className="modal-backdrop fade show"></div>
  </>
)}

    </div>
  );
};

export default Tickets;