import { useState } from 'react'

function Login_signin_form({ type, onSubmit }) {
  // type = "login" או "register"

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVerify, setPasswordVerify] = useState(""); // רק ל-register
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // אם זה רישום, בודקים שסיסמה + אימות סיסמה זהים
    if (type === "register" && password !== passwordVerify) {
      setError("Passwords do not match!");
      return;
    }

    setError("");
    // שולחים את הנתונים למי שמנהל אימות / API
    onSubmit({ username, password });

    setUsername("");
    setPassword("");
    if (type == "register") setPasswordVerify("");
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>{type === "login" ? "Welcome Back" : "Create Account"}</h2>
      <p className="auth-subtitle">{type === "login" ? "Sign in to your account" : "Join us today"}</p>

      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="Enter your username"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
        />
      </div>

      {/* רק אם רישום */}
      {type === "register" && (
        <div className="form-group">
          <label htmlFor="passwordVerify">Confirm Password</label>
          <input
            id="passwordVerify"
            type="password"
            value={passwordVerify}
            onChange={(e) => setPasswordVerify(e.target.value)}
            required
            placeholder="Confirm your password"
          />
        </div>
      )}

      {error && <p className="error-message">{error}</p>}

      <button type="submit" className="auth-button">
        {type === "login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );

}

export default Login_signin_form;