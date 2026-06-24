import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "../store/useStore.js";

const initialForm = { name: "", username: "", email: "", mobile: "" };

export default function Register() {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function validateForm() {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const usernamePattern = /^[a-zA-Z0-9_]+$/;

    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (formData.name.trim() && !/^[a-zA-Z\s]+$/.test(formData.name)) nextErrors.name = "Use alphabetic characters only.";
    if (!formData.username.trim()) nextErrors.username = "Username is required.";
    if (formData.username && !usernamePattern.test(formData.username)) nextErrors.username = "Use letters, numbers, or underscores only.";
    if (!emailPattern.test(formData.email)) nextErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(formData.mobile)) nextErrors.mobile = "Enter exactly 10 digits.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;
    setUser({
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim()
    });
    navigate("/categories");
  }

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  return (
    <main className="auth-page">
      <section className="auth-art" aria-label="Super App introduction">
        <div className="brand-lockup">
          <Sparkles size={32} />
          <span>The Super App</span>
        </div>
        <h1>Your day, media, notes, and momentum in one place.</h1>
        <p>Register once, choose your taste, and step into a dashboard built around what you need next.</p>
      </section>

      <section className="auth-panel">
        <div className="section-heading">
          <p>Registration</p>
          <h2>Create your profile</h2>
        </div>

        <form className="form-stack" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Name</span>
            <input value={formData.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Aarav Mehta" />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            <span>Username</span>
            <input value={formData.username} onChange={(event) => updateField("username", event.target.value)} placeholder="aarav_24" />
            {errors.username && <small>{errors.username}</small>}
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={formData.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" />
            {errors.email && <small>{errors.email}</small>}
          </label>
          <label>
            <span>Mobile Number</span>
            <input inputMode="numeric" maxLength="10" value={formData.mobile} onChange={(event) => updateField("mobile", event.target.value.replace(/\D/g, ""))} placeholder="9876543210" />
            {errors.mobile && <small>{errors.mobile}</small>}
          </label>
          <button className="primary-button" type="submit">
            Continue <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}
