import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const projData = await apiRequest("/projects");
        const ticketData = await apiRequest("/tickets");

        setProjects(projData);
        setTickets(ticketData);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchData();
  }, []);

  const totalProjects = projects.length;
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.status === "Open").length;
  const doneTickets = tickets.filter(t => t.status === "Done").length;

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Dashboard Overview</h3>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h6 className="text-muted">Total Projects</h6>
              <h3>{totalProjects}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h6 className="text-muted">Total Tickets</h6>
              <h3>{totalTickets}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h6 className="text-muted">Open Tickets</h6>
              <h3 className="text-warning">{openTickets}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm border-0 text-center">
            <div className="card-body">
              <h6 className="text-muted">Completed Tickets</h6>
              <h3 className="text-success">{doneTickets}</h3>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;