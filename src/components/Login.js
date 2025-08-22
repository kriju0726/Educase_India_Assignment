import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Authentication logic here
    navigate("/account-settings");
  };

  return (
    <div>
      <h2>Signin to your PopX account</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      <form onSubmit={handleLogin}>
        <label>Email Address</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />

        <button type="submit" className="btn-primary">Login</button>
      </form>
    </div>
  );
}

export default Login;
