import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
    const res = await API.post("/auth/login", { email, password });
    localStorage.setItem("userId", res.data.id);
    navigate("/dashboard");
  } catch (err) {
    alert(err.response?.data || "Login failed");
  }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>

      {/* 🔽 Register Link */}
      <p style={{ marginTop: "15px" }}>
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
