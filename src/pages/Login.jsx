import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = ({ setIsAdmin }) => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "admin123") {
      setIsAdmin(true);
      navigate("/admin");
    } else {
      alert("Incorrect password");
    }
  };

  return (
    <div className="card">
      <h2>Admin Login</h2>
      <input
        type="password"
        placeholder="Enter admin password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
