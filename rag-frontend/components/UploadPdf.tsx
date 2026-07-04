"use client";

import { useState, useRef } from "react";
import { uploadPDF } from "../lib/api";

type UploadStatus = {
  name: string;
  status: "uploading" | "success" | "error";
  message: string;
};

export default function UploadPdf() {
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState<UploadStatus[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);

    setUploading(true);
    setResults(
      fileArray.map((file) => ({
        name: file.name,
        status: "uploading",
        message: "Uploading...",
      }))
    );

    for (const file of fileArray) {
      try {
        await uploadPDF(file);

        setResults((prev) =>
          prev.map((item) =>
            item.name === file.name
              ? {
                  ...item,
                  status: "success",
                  message: "Uploaded and indexed successfully.",
                }
              : item
          )
        );
      } catch {
        setResults((prev) =>
          prev.map((item) =>
            item.name === file.name
              ? {
                  ...item,
                  status: "error",
                  message: "Upload failed. Check backend or login status.",
                }
              : item
          )
        );
      }
    }

    setUploading(false);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  const successCount = results.filter((r) => r.status === "success").length;
  const errorCount = results.filter((r) => r.status === "error").length;

  return (
    <div className="border p-5 rounded-xl bg-white shadow-sm space-y-4">
      <div>
        <h2 className="text-lg font-semibold mb-2">Upload Knowledge PDFs</h2>

        <p className="text-sm text-gray-600">
          Upload one or many PDFs. Successful files will become part of the
          chatbot knowledge base.
        </p>
      </div>

            <input
        ref={inputRef}
        id="pdf-upload"
        type="file"
        accept="application/pdf"
        multiple
        disabled={uploading}
        onChange={(e) => handleUpload(e.target.files)}
        className="hidden"
      />

      <label htmlFor="pdf-upload" className="upload-btn">
        Choose PDF Files
      </label>

      {uploading && (
        <p className="text-sm text-blue-600">
          Uploading and indexing files...
        </p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <div className="rounded-lg bg-gray-50 border p-3 text-sm">
            <p>
              <strong>{successCount}</strong> successful,{" "}
              <strong>{errorCount}</strong> failed
            </p>
          </div>

          {results.map((item) => (
            <div
              key={item.name}
              className={`border rounded-lg p-3 text-sm ${
                item.status === "success"
                  ? "bg-green-50 border-green-200"
                  : item.status === "error"
                  ? "bg-red-50 border-red-200"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <p className="font-medium">{item.name}</p>
              <p
                className={
                  item.status === "success"
                    ? "text-green-700"
                    : item.status === "error"
                    ? "text-red-700"
                    : "text-gray-600"
                }
              >
                {item.status === "success" && "✅ "}
                {item.status === "error" && "❌ "}
                {item.status === "uploading" && "⏳ "}
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}