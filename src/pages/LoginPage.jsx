import { useState, useContext } from "react";
import { login } from "../api/notes-api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginSuccess } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const data = await login({ email, password });
    loginSuccess(data);

    navigate("/");
  }

  return (
    <div>
      <h2 className="login">Login</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="tombol-login">
          Login
        </button>
      </form>

      <p>
        Belum punya akun? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
