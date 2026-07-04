"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthNav() {
  const router = useRouter();

  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (token) {
      setLoggedIn(true);
      setRole(userRole || "");
    }
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex gap-3 items-center">
      {!loggedIn ? (
        <>
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="px-4 py-2 rounded-lg border"
          >
            Sign Up
          </Link>
        </>
      ) : (
        <>
          {role === "admin" && (
            <Link
              href="/admin"
              className="px-4 py-2 rounded-lg bg-green-600 text-white"
            >
              Admin Dashboard
            </Link>
          )}

          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg bg-red-600 text-white"
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}