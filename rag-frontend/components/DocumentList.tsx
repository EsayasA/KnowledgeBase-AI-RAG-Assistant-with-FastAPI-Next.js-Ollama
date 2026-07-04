"use client";

import { useEffect, useState } from "react";
import { getDocuments, deleteDocument } from "../lib/api";

type DocumentItem = {
  filename: string;
  size: number;
};

export default function DocumentList() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadDocuments() {
    try {
      const data = await getDocuments();
      setDocuments(data.documents || []);
    } catch {
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(filename: string) {
    await deleteDocument(filename);
    await loadDocuments();
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  if (loading) return <p className="text-sm text-gray-500">Loading documents...</p>;

  return (
    <div className="border p-5 rounded-xl bg-white shadow-sm space-y-3">
      <h2 className="text-lg font-semibold">Uploaded Documents</h2>

      {documents.length === 0 ? (
        <p className="text-sm text-gray-500">No PDFs uploaded yet.</p>
      ) : (
        documents.map((doc) => (
          <div
            key={doc.filename}
            className="flex justify-between items-center border rounded-lg p-3"
          >
            <div>
              <p className="font-medium">{doc.filename}</p>
              <p className="text-xs text-gray-500">
                {(doc.size / 1024).toFixed(1)} KB
              </p>
            </div>

            <button
              onClick={() => handleDelete(doc.filename)}
              className="text-sm bg-red-600 text-white px-3 py-1 rounded-lg delete-doc-btn pointer "
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}