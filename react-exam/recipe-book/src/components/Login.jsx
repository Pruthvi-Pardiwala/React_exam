import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Enter details");

    localStorage.setItem("user", JSON.stringify({ email }));
    navigate("/");
  };

  return (
    <form onSubmit={login} className=" login mx-auto">
      <h3>Login</h3>
      <input className="form-control mb-2" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />
      <input type="password" className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary w-100">Login</button>
    </form>
  );
}

export default Login;