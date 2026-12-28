import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import "./RegisterPage.css";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from ?? "/profile";

  useEffect(() => {
    document.title = "Log in - Cookpal";
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Fill in all fields");
      return;
    }

    const ok = login(form.email.trim().toLowerCase(), form.password);

    if (!ok) {
      setError("Wrong email or password");
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <div className="page-container register-page">
      <h1>Log in</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="register-actions">
          <Button type="submit">Log in</Button>
        </div>
      </form>
      <p className="register-switch">
        No account?{" "}
        <Link to="/register" state={location.state}>
          Sign up
        </Link>
      </p>
    </div>
  );
}
