import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.role_id === 1) navigate("/admin");
      else navigate("/dashboard");
    } catch {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* 🔵 LOGO */}
        <div style={styles.logo}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="logo"
            style={{ width: "50px", height: "50px" }}
          />
        </div>

        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>Please login to continue</p>

        <input
          style={styles.input}
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <div style={styles.passwordBox}>
          <input
            style={styles.input}
            type={showPass ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            style={styles.eye}
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? "🙈" : "👁"}
          </span>
        </div>

        <div style={styles.row}>
          <label style={styles.remember}>
            <input type="checkbox" />
            <span> Remember me</span>
          </label>

          <span style={styles.forgot}>Forgot password?</span>
        </div>

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2f7, #dbe6f6)",
  },

  card: {
    width: "340px",
    padding: "35px",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  logo: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#f1f3f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 15px auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    marginBottom: "5px",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#888",
    fontSize: "14px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none",
  },

  passwordBox: {
    position: "relative",
  },

  eye: {
    position: "absolute",
    right: "10px",
    top: "12px",
    cursor: "pointer",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
    marginBottom: "20px",
  },

  remember: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  forgot: {
    color: "#007bff",
    cursor: "pointer",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};