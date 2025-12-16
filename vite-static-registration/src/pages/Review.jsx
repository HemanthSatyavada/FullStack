import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";

export default function Review() {
  const nav = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const data = sessionStorage.getItem("registration");
    if (data) setForm(JSON.parse(data));
  }, []);

 async function submit() {
    try {
      console.log("Submitting:", JSON.stringify(form));

      const res = await fetch("http://localhost:8081/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to register");
      const data = await res.json();
      console.log("Registered user ID:", data.userId);
      sessionStorage.setItem("user", JSON.stringify({ ...form, userId: data.userId }));

      //  sessionStorage.setItem("userId", data.userId);
      nav("/welcome"); 
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  }

  if (!form) return <div>No data to review</div>;

  return (
    <div className="card">
      <h3>Review your details</h3>
      <p><b>Name:</b> {form.firstName} {form.lastName}</p>
      <p><b>Email:</b> {form.email}</p>
      <p><b>Phone:</b> {form.phone}</p>
      <p><b>Addresses:</b></p>
      <ul>
        {form.addresses.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
      <div className="actions">
        <Button variant="secondary" onClick={() => nav(-1)}>Back</Button>
        <Button variant="success" onClick={submit}>Submit</Button>
      </div>
    </div>
  );
}
