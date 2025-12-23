import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      sessionStorage.setItem("user", JSON.stringify(data));
      sessionStorage.setItem("token", data.token);
      nav("/welcome");
    } catch {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card p-4" style={{ width: 420 }}>
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleLogin}>
          <Input label="Email" value={email} onChange={setEmail} />
          <Input label="Password" type="password" value={password} onChange={setPassword} />
          <Button variant="success" type="submit" className="w-100">Login</Button>
        </form>

        {error && <div className="alert alert-danger mt-3">{error}</div>}

        <p className="text-center mt-3">
          New user?{" "}
          <Button variant="link" onClick={() => nav("/register")}>Register</Button>
        </p>
      </div>
    </div>
  );
}
