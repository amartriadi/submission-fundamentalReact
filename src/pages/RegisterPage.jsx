import { useState } from "react";
import { register } from "../api/notes-api";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    await register({ name, email, password });

    alert("Register berhasil, silakan login");
    navigate("/login");
  }

  return (
    <div>
      <h2 className="register">Register</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Nama" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="tombol-regis">
          Register
        </button>
      </form>

      <p>
        Sudah punya akun? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
