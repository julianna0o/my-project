import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });

      console.log("🔥 LOGIN RESPONSE:", res.data);

      // ❗ QUAN TRỌNG NHẤT (PHẢI CÓ DÒNG NÀY)
      localStorage.setItem("user", JSON.stringify(res.data));

      // ❗ kiểm tra có user_id chưa
      if (!res.data.user_id) {
        alert("❌ Backend chưa trả user_id");
        return;
      }

      // phân quyền
      if (res.data.role_id === 1) {
        nav("/admin");
      } else {
        nav("/dashboard");
      }

    } catch (err) {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div style={{ padding: 50 }}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginPage;