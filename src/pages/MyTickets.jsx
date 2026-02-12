import { useEffect, useState, useContext } from "react";
import { apiRequest } from "../services/api";
import { AuthContext } from "../context/AuthContext";

const MyTickets = () => {
  const { user } = useContext(AuthContext);
  const [tickets, setTickets] = useState([]);

        const fetchMyTickets = async () => {
        try {
            const data = await apiRequest("/tickets/my");
            console.log(data);
            setTickets(data);
        } catch (error) {
            console.error(error.message);
        }
        };

  useEffect(() => {
    fetchMyTickets();
  }, []);

  return (
    <div className="container-fluid">
      <h3 className="mb-4">My Assigned Tickets</h3>

      <div className="card shadow-sm">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {tickets.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center text-muted">
                      No tickets assigned to you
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
                        <span className="badge bg-secondary">
                          {ticket.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MyTickets;