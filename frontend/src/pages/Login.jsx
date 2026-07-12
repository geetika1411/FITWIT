import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login button clicked");

    try {
      const res = await axios.post(
        "https://fitwit-k3of.onrender.com/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("email", res.data.email);

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <h2>FitWit Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Login
        </button>
      </form>
      <p>
  Don't have an account?{" "}
  <span
    onClick={() => navigate("/register")}
    style={{
      color: "blue",
      cursor: "pointer",
      fontWeight: "bold"
    }}
  >
    Register
  </span>
</p>
    </div>
  </div>
);
   
}

export default Login;