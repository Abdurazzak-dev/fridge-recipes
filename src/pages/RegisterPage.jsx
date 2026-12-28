import Button from "../components/ui/Button";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./RegisterPage.css";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  level: "",
  about: "",
  agree: false,
};

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Enter your name";
  if (!form.email.includes("@")) errors.email = "Enter a valid email";
  if (form.password.length < 6)
    errors.password = "Password must be at least 6 characters";
  if (form.confirmPassword !== form.password)
    errors.confirmPassword = "Passwords do not match";
  if (!form.level) errors.level = "Choose your cooking level";
  if (form.about.length > 200) errors.about = "Maximum 200 characters";
  if (!form.agree) errors.agree = "You must accept the terms";

  return errors;
}

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();
  const location = useLocation();

  const from = location.state?.from ?? "/recipes";

  useEffect(() => {
    document.title = "Sign up - Cookpal";
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const ok = register({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      level: form.level,
      about: form.about.trim(),
    });

    if (!ok) {
      setErrors({ email: "This email is already registered" });
      return;
    }

    setSent(true);
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setSent(false);
  }

  if (sent) {
    return (
      <div className="page-container register-page register-success">
        <h1>Welcome, {form.name}!</h1>
        <p role="status">Your account has been created.</p>
        <Button onClick={() => navigate(from, { replace: true })}>
          Continue
        </Button>
      </div>
    );
  }

  return (
    <div className="page-container register-page">
      <h1>Create Account</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <p className="form-error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p className="form-error">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          aria-invalid={Boolean(errors.password)}
        />
        {errors.password && <p className="form-error">{errors.password}</p>}

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          aria-invalid={Boolean(errors.confirmPassword)}
        />
        {errors.confirmPassword && (
          <p className="form-error">{errors.confirmPassword}</p>
        )}

        <label htmlFor="level">Cooking Level</label>
        <select
          id="level"
          name="level"
          value={form.level}
          onChange={handleChange}
          aria-invalid={Boolean(errors.level)}
        >
          <option value="">Choose a cooking level</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        {errors.level && <p className="form-error">{errors.level}</p>}

        <label htmlFor="about">About you (optional)</label>
        <textarea
          id="about"
          name="about"
          value={form.about}
          onChange={handleChange}
          aria-invalid={Boolean(errors.about)}
        />
        {errors.about && <p className="form-error">{errors.about}</p>}

        <label className="form-checkbox">
          <input
            name="agree"
            type="checkbox"
            checked={form.agree}
            onChange={handleChange}
          />
          I agree to the processing of my data
        </label>
        {errors.agree && <p className="form-error">{errors.agree}</p>}

        <div className="register-actions">
          <Button type="submit">Sign Up</Button>
          <Button type="button" variant="secondary" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </form>
      <p className="register-switch">
        Already have an account?{" "}
        <Link to="/login" state={location.state}>
          Log in
        </Link>
      </p>
    </div>
  );
}
