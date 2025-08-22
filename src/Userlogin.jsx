import React, { useState } from "react";
import axios from "axios";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "http://clickandcall.spectricssolutions.com/apilist/carservice/api.php?action=user_login",
        { username, password }
      );

      if (res.data.success) {
        localStorage.setItem("userToken", res.data.token);
        setMsg("✅ Login Successful");
      } else {
        setMsg("❌ " + (res.data.message || "Login Failed"));
      }
    } catch (err) {
      setMsg("❌ " + (err.response?.data?.message || "Server error"));
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>User Login</h2>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
      <p>{msg}</p>
    </div>
  );
}

export default UserLogin;
