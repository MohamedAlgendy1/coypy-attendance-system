import { useState } from "react";

function ResetForm({ goBack }) {
  const [email, setEmail] = useState("");
  const [ssin, setSsin] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setError("Invalid email");
      setSuccess("");
      return;
    }

    if (!/^\d+$/.test(ssin)) {
      setError("Student ID must contain numbers only");
      setSuccess("");
      return;
    }

    if (ssin.length < 5) {
      setError("Invalid Student ID");
      setSuccess("");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setSuccess("");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      setSuccess("");
      return;
    }

    // ✅ دور على الطالب في localStorage
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const studentIndex = students.findIndex(
      (s) => s.email === email && s.ssin === ssin
    );

    if (studentIndex === -1) {
      setError("No account found with this email and Student ID");
      setSuccess("");
      return;
    }

    // ✅ غير الباسورد فعلاً
    students[studentIndex].password = password;
    localStorage.setItem("students", JSON.stringify(students));

    setError("");
    setSuccess("✅ Password reset successfully! You can now sign in.");
  };

  return (
    <div className="form-card">
      <h2>Reset Password</h2>
      <p className="subtitle">Verify your identity to reset your password</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="University Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="SSIN (Student ID)"
          value={ssin}
          onChange={(e) => setSsin(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
        {success && <p style={{ color: "green", marginTop: 8 }}>{success}</p>}

        <button type="submit">Reset Password</button>
      </form>

      <p className="back" onClick={goBack}>← Back to Sign In</p>
    </div>
  );
}

export default ResetForm;