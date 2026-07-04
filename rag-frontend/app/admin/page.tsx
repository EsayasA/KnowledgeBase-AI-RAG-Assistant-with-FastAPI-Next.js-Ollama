"use client";
import DocumentList from "../../components/DocumentList";
import { useEffect, useState } from "react";
import UploadPdf from "../../components/UploadPdf";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

  if (checking) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p>Checking access...</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white p-6 rounded-xl shadow-sm max-w-md">
          <h1 className="text-2xl font-bold mb-2">Not authorized</h1>
          <p className="text-gray-600 mb-4">
            You must be an admin to upload PDFs.
          </p>

          <Link href="/" className="text-blue-600 underline">
            Back to website
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <Link href="/" className="text-blue-600 underline text-sm">
            ← Back to website
          </Link>

          <h1 className="text-3xl font-bold mt-4">
            Admin Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Upload PDFs here. These documents become the knowledge base for the
            public chatbot.
          </p>
        </div>

        <UploadPdf />
        <DocumentList />
      </div>
    </main>
  );
}