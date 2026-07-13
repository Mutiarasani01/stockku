import "../styles/login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../auth";
import { useEffect } from "react";
import { auth } from "../firebase";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const user = await loginUser(email, password);

    if (user) {
      navigate("/dashboard");
    } else {
      alert("Login gagal! cek email/password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logo-box">📦</div>

        <h1>
          Stock<span>Ku</span>
        </h1>

        <p>Manajemen Stok untuk UMKM</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="masukkan email anda"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Masuk</button>
        </form>
      </div>
    </div>
  );
}

export default Login;