"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthNav() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    setLoggedIn(!!token);
    setRole(savedRole);
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setLoggedIn(false);
    setRole(null);

    router.push("/");
  }

  if (!loggedIn) {
    return (
      <Link href="/signup" className="main-nav-link nav-cta">
        Sign Up
      </Link>
    );
  }

  return (
    <div className="nav-auth-actions">
      {role === "admin" && (
        <Link href="/admin" className="main-nav-link nav-cta">
          Dashboard
        </Link>
      )}

      <button onClick={logout} className="main-nav-link nav-cta">
        Logout
      </button>
    </div>
  );
}