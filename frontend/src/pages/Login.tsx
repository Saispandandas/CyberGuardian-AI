import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  alert("Button Clicked");

  console.log("Button Clicked");

  try {
    const data = await login(username, password);

    alert("API Success");

    console.log(data);

    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    navigate("/dashboard");

    alert("Login Successful");
  } catch (err: any) {
    alert("Inside Catch");

    console.log(err);
  }
};

  return (
    <div style={{ padding: "40px" }}>
      <h1>CyberGuardian AI</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button
        onClick={() => {
          console.log("Button Clicked");
          handleLogin();
        }}
       >
        Login
      </button>
    </div>
  );
}
