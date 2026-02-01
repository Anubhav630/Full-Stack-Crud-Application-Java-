import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    try {
      // 1️⃣ Register user
      await API.post("/auth/register", {
        name: name.trim(),
        email: cleanEmail,
        password: cleanPassword
      });

      // 2️⃣ Auto-login after register
      const res = await API.post("/auth/login", {
        email: cleanEmail,
        password: cleanPassword
      });

      // 3️⃣ Store userId
      localStorage.setItem("userId", res.data.id);

      // 4️⃣ Go to dashboard
      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data || "Registration/Login failed");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input
          placeholder="Name"
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Already have an account? <Link to="/">Login here</Link>
      </p>
    </div>
  );
}
