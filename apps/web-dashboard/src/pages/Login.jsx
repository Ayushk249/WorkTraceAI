import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("demo@worktrace.ai");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "demo@worktrace.ai" && password === "password123") {
      setError("");
      onLogin();
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">
      <section className="login-card">
        <div className="login-header">
          <h1 className="login-product-name">WorkTrace AI</h1>
          <p className="login-brand-tag">Workflow Intelligence Platform</p>
          <p className="login-heading">Sign in to continue</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="demo@worktrace.ai"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password123"
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit">Sign in</button>
        </form>

        <p className="login-demo">
          Demo account: demo@worktrace.ai / password123
        </p>
      </section>
    </div>
  );
}

export default Login;