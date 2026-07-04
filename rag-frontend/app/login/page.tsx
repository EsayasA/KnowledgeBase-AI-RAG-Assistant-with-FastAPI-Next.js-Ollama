"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const data = await login(username, password);

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("role", data.role);
      if (data.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch {
      setError("Invalid username or password.");
    }

    setLoading(false);
  }

  return (
    <main className="auth-page">
      <form onSubmit={handleSubmit} className="auth-card">
        <h1>Welcome Back</h1>
        <Link href="/" className="auth-home-link">
  ← Back to home
</Link>

        {error && (
          <p
            style={{
              color: "#d6336c",
              marginBottom: "1.6rem",
              fontSize: "1.6rem",
            }}
          >
            {error}
          </p>
        )}

        <input
          className="auth-input"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="auth-button" type="submit">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="auth-text">
          Don't have an account?{" "}
          <Link href="/signup">Create one</Link>
        </p>
      </form>
    </main>
  );
}