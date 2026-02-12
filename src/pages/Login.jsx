import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { apiRequest } from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await apiRequest("/auth/login", "POST", {
        email,
        password
      });

      login(data);
      navigate("/app/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

 return (
  <div className="d-flex justify-content-center align-items-center vh-100 bg-primary bg-opacity-50">
    <div className="card p-4 shadow" style={{ width: "350px" }}>
        <div className="d-flex gap-2 justify-content-center">
        <img style={{height:'30px',width:'30px'}} src="https://cdn-icons-png.flaticon.com/512/5968/5968875.png"/>
      <h4 className="text-center mb-3">Mini Jira Login</h4>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  </div>
);
};

export default Login;