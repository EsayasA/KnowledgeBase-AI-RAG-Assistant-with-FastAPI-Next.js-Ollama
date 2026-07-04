"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import UploadPdf from "../../components/UploadPdf";
import DocumentList from "../../components/DocumentList";
import ChatWidget from "../../components/ChatWidget";
import { getMe } from "../../lib/api";

export default function AdminPage() {
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const user = await getMe();

        if (user.role === "admin") {
          setAuthorized(true);
        } else {
          setAuthorized(false);
        }
      } catch {
        router.push("/login");
      } finally {
        setChecking(false);
      }
    }

    checkAuth();
  }, [router]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/");
  }

  if (checking) {
    return (
      <main className="admin-page">
        <p className="admin-loading">Checking access...</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="admin-page">
        <div className="admin-shell">
          <div className="admin-card">
            <h1>Not authorized</h1>
            <p>You must be an admin to access this dashboard.</p>
            <Link href="/" className="admin-back-link">
              ← Back to website
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <div className="admin-topbar">
          <Link href="/" className="admin-back-link">
            ← Back to website
          </Link>

          <button className="admin-logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <section className="admin-hero">
          <div>
            <p className="admin-kicker">Knowledge Base</p>
            <h1>Admin Dashboard</h1>
            <p>
              Upload and manage documents used by the chatbot. Indexed documents
              become available through the RAG assistant.
            </p>

            <div className="admin-stats">
              <div className="admin-stat">
                <span>📄</span>
                <div>
                  <strong>Documents</strong>
                  <p>Manage files</p>
                </div>
              </div>

              <div className="admin-stat">
                <span>✅</span>
                <div>
                  <strong>Indexed</strong>
                  <p>Ready for chat</p>
                </div>
              </div>

              <div className="admin-stat">
                <span>🧠</span>
                <div>
                  <strong>RAG</strong>
                  <p>Knowledge base</p>
                </div>
              </div>
            </div>
          </div>

          <div className="admin-hero-art">
            <div className="folder-emoji">📁</div>
          </div>
        </section>

        <section className="admin-content-grid">
          <UploadPdf />
          <DocumentList />
        </section>
      </div>

      <ChatWidget />
    </main>
  );
}