import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchProjects = async () => {
    try {
      const data = await apiRequest("/projects");
      setProjects(data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async () => {
    if (!name.trim()) {
      alert("Project name is required");
      return;
    }

    try {
      await apiRequest("/projects", "POST", {
        name,
        description,
        members: []
      });

      setName("");
      setDescription("");
      fetchProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Projects</h3>

      {/* Create Project Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Create New Project</h5>

          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Project Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <button
                className="btn btn-primary w-100"
                onClick={handleCreate}
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Project Cards */}
      <div className="row">
        {projects.length === 0 ? (
          <div className="text-center text-muted">
            No projects found
          </div>
        ) : (
          projects.map((proj) => (
            <div className="col-md-4 mb-4" key={proj._id}>
              <div
                className="card shadow-sm h-100 project-card"
                onClick={() => navigate(`/app/projects/${proj._id}`)}
              >
                <div className="card-body">
                  <h5 className="card-title">{proj.name}</h5>
                  <p className="card-text text-muted">
                    {proj.description || "No description provided"}
                  </p>
                </div>

                <div className="card-footer bg-white border-0">
                  <small className="text-primary">
                    Click to view tickets →
                  </small>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Inline Style for Hover Effect */}
      <style>
        {`
          .project-card {
            cursor: pointer;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }

          .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          }
        `}
      </style>
    </div>
  );
};

export default Projects;