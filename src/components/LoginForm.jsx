import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";

function LoginForm({ goToReset, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // ✅ Admin hardcoded
    if (email === "admin@university.edu" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      setLoading(false);
      navigate("/dashboard");
      return;
    }

    // ✅ Lecturer — باسورد مش مشفر (Admin هو اللي بيضيفه)
    const lecturers = JSON.parse(localStorage.getItem("lecturers")) || [];
    const lecturer = lecturers.find((l) => l.email === email);

    if (lecturer) {
      // ✅ تحقق سواء كان مشفر أو لا
      const isMatch =
        lecturer.password === password ||
        (await bcrypt.compare(password, lecturer.password).catch(() => false));

      if (isMatch) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("role", "lecturer");
        localStorage.setItem("lecturerProfile", JSON.stringify({
          name: lecturer.name,
          email: lecturer.email,
          username: lecturer.username,
        }));
        setLoading(false);
        navigate("/lecturer");
        return;
      }
    }

    // ✅ Student — باسورد مشفر بـ bcrypt
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const student = students.find((s) => s.email === email);

    if (student) {
      // ✅ تحقق سواء كان مشفر أو لا (للحسابات القديمة)
      const isMatch =
        student.password === password ||
        (await bcrypt.compare(password, student.password).catch(() => false));

      if (isMatch) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("role", "student");
        localStorage.setItem("profile", JSON.stringify({
          firstName: student.firstName,
          middleName: student.middleName,
          lastName: student.lastName,
          email: student.email,
          ssn: student.ssin,
          username: student.username,
          section: student.section,
          level: student.level,
          department: student.department,
        }));
        setLoading(false);
        navigate("/student");
        return;
      }
    }

    setError("Invalid email or password");
    setLoading(false);
  };

  return (
    <div className="form-card">
      <h2>Welcome Back</h2>
      <p className="subtitle">Sign in to your account</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="University Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="forgot" onClick={goToReset}>Forgot password?</p>
      <p className="register">
        Student? <span onClick={goToRegister}>Register here</span>
      </p>
    </div>
  );
}

export default LoginForm;