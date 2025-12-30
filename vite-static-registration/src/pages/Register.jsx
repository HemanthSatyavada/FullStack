import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Checkbox from "../components/Checkbox.jsx";
import "../styles/Register.css";
import {validateName,validateLastName,validateEmail,validatePhone,validatePassword,validateAddress} from "../utils/validators.js";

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
  <div className="register-container">
    <div className="register-card">
      <h2 className="title">Create your account</h2>
      <p className="subtitle">
        Join MangaVerse and start exploring your favorite manga & manhwa
      </p>

      {/* PROFILE */}
      <section className="section">
        <h3 className="section-title">Profile details</h3>
        <div className="grid-2">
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
              setErrors((prev) => ({
                ...prev,
                email: validateEmail(form.email),
              }))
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
        </div>
      </section>

      {/* SECURITY */}
      <section className="section">
        <h3 className="section-title">Security</h3>
        <Input
          label="Password"
          type={showPw ? "text" : "password"}
          value={form.password}
          onChange={(v) => setField("password", v)}
          error={errors.password}
          rightIcon={
            <span className="pw-toggle" onClick={() => setShowPw((s) => !s)}>
              {showPw ? "🙈" : "👁️"}
            </span>
          }
          placeholder="Min 8 characters"
        />
      </section>

      {/* ADDRESSES */}
      <section className="section">
        <div className="section-header">
          <h3 className="section-title">Addresses</h3>
          <span className="badge">Max 5</span>
        </div>

        <div className="grid-3">
          <Input label="Label" value={newAddr.label}
            onChange={(v) => setNewAddr((a) => ({ ...a, label: v }))} />
          <Input label="Line 1" value={newAddr.line1}
            onChange={(v) => setNewAddr((a) => ({ ...a, line1: v }))} />
          <Input label="Line 2" value={newAddr.line2}
            onChange={(v) => setNewAddr((a) => ({ ...a, line2: v }))} />
          <Input label="City" value={newAddr.city}
            onChange={(v) => setNewAddr((a) => ({ ...a, city: v }))} />
          <Input label="Postal code" value={newAddr.postal}
            onChange={(v) => setNewAddr((a) => ({ ...a, postal: v }))} />
          <Input label="Country" value={newAddr.country}
            onChange={(v) => setNewAddr((a) => ({ ...a, country: v }))} />
        </div>

        <div className="actions">
          <Button variant="secondary" onClick={addAddress}>
            + Add address
          </Button>
        </div>

        {errors.address && <div className="error">{errors.address}</div>}

        <div className="address-list">
          {form.addresses.map((a, idx) => (
            <div key={idx} className="address-chip">
              <span>{a}</span>
              <Button variant="danger" onClick={() => removeAddress(idx)}>
                ✕
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* TERMS */}
      <section className="section">
        <Checkbox
          label="I accept the terms and conditions"
          checked={form.terms}
          onChange={(v) => setField("terms", v)}
        />
        {errors.terms && <div className="error">{errors.terms}</div>}
      </section>

      {/* ACTIONS */}
      <div className="footer-actions">
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Reset
        </Button>
        <Button variant="success" onClick={review}>
          Review & Submit
        </Button>
      </div>
    </div>
  </div>
);

}
