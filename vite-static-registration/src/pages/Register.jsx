import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Checkbox from "../components/Checkbox.jsx";
import {
  validateName,
  validateLastName,
  validateEmail,
  validatePhone,
  validatePassword,
  validateAddress,
} from "../utils/validators.js";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    addresses: [],
    terms: false,
  });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [newAddr, setNewAddr] = useState({
    label: "",
    line1: "",
    line2: "",
    city: "",
    postal: "",
    country: "",
  });

  function setField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function addAddress() {
    const err = validateAddress(newAddr);
    if (err) {
      setErrors((prev) => ({ ...prev, address: err }));
      return;
    }
    if (form.addresses.length >= 5) {
      setErrors((prev) => ({
        ...prev,
        address: "You can add at most 5 addresses",
      }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        `${newAddr.label}: ${newAddr.line1}, ${newAddr.city}, ${newAddr.country} (${newAddr.postal})`,
      ],
    }));

    setNewAddr({
      label: "",
      line1: "",
      line2: "",
      city: "",
      postal: "",
      country: "",
    });
    setErrors((prev) => ({ ...prev, address: "" }));
  }

  function removeAddress(idx) {
    setForm((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((_, i) => i !== idx),
    }));
  }

  function validateAll() {
    const e = {};
    e.firstName = validateName(form.firstName, 30);
    e.lastName = validateLastName(form.lastName, 20);
    e.email = validateEmail(form.email);
    e.phone = validatePhone(form.phone);
    e.password = validatePassword(form.password);
    if (!form.terms) e.terms = "Please accept terms";
    setErrors(e);
    return Object.values(e).every((x) => !x);
  }

  function review() {
    if (!validateAll()) return;
    sessionStorage.setItem("registration", JSON.stringify(form));
    nav("/review");
  }

  return (
    <div className="card">
      <h3>User registration</h3>
      <div className="row">
        <Input
          label="First name"
          value={form.firstName}
          onChange={(v) => setField("firstName", v)}
          error={errors.firstName}
          placeholder="Max 30 characters"
        />
        <Input
          label="Last name"
          value={form.lastName}
          onChange={(v) => setField("lastName", v)}
          error={errors.lastName}
          placeholder="Max 20 characters"
        />
        <Input
          label="Email"
          value={form.email}
          onChange={(v) => setField("email", v)}
          onBlur={() =>
            setErrors((prev) => ({ ...prev, email: validateEmail(form.email) }))
          }
          error={errors.email}
          placeholder="you@example.com"
        />
        <Input
          label="Phone"
          value={form.phone}
          onChange={(v) => setField("phone", v)}
          error={errors.phone}
          placeholder="+91 98765 43210"
        />
        <Input
          label="Password"
          type={showPw ? "text" : "password"}
          value={form.password}
          onChange={(v) => setField("password", v)}
          error={errors.password}
          rightIcon={
            <span onClick={() => setShowPw((s) => !s)}>
              {showPw ? "🙈" : "👁️"}
            </span>
          }
          placeholder="Min 8 characters"
        />
      </div>

      <hr className="divider" />

      <div>
        <div className="inline" style={{ justifyContent: "space-between" }}>
          <h4>Addresses</h4>
          <span className="badge">Max 5</span>
        </div>
        <div className="row">
          <Input
            label="Label"
            value={newAddr.label}
            onChange={(v) => setNewAddr((a) => ({ ...a, label: v }))}
            placeholder="Home / Work"
          />
          <Input
            label="Line 1"
            value={newAddr.line1}
            onChange={(v) => setNewAddr((a) => ({ ...a, line1: v }))}
          />
          <Input
            label="Line 2"
            value={newAddr.line2}
            onChange={(v) => setNewAddr((a) => ({ ...a, line2: v }))}
          />
          <Input
            label="City"
            value={newAddr.city}
            onChange={(v) => setNewAddr((a) => ({ ...a, city: v }))}
          />
          <Input
            label="Postal code"
            value={newAddr.postal}
            onChange={(v) => setNewAddr((a) => ({ ...a, postal: v }))}
          />
          <Input
            label="Country"
            value={newAddr.country}
            onChange={(v) => setNewAddr((a) => ({ ...a, country: v }))}
          />
        </div>
        <div className="actions">
          <Button variant="secondary" onClick={addAddress}>
            + Add address
          </Button>
        </div>
        {errors.address && <div className="error">{errors.address}</div>}
        <div style={{ marginTop: 12 }}>
          {form.addresses.map((a, idx) => (
            <div
              key={idx}
              className="inline"
              style={{ justifyContent: "space-between", marginBottom: 8 }}
            >
              <span className="badge">{a}</span>
              <Button variant="danger" onClick={() => removeAddress(idx)}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      <hr className="divider" />

      <Checkbox
        label="I accept the terms and conditions"
        checked={form.terms}
        onChange={(v) => setField("terms", v)}
      />
      {errors.terms && <div className="error">{errors.terms}</div>}

      <div className="actions">
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Reset
        </Button>
        <Button variant="success" onClick={review}>
          Review & Submit
        </Button>
      </div>
    </div>
  );
}
