const API_URL = "http://127.0.0.1:8000";
type Message = {
  role: "user" | "assistant";
  content: string;
};
export async function signup(email: string, password: string) {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Signup failed");
  }

  return res.json();
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.json();
}

export async function getMe() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Not logged in");
  }

  return res.json();
}

export async function uploadPDF(file: File) {
  const token = localStorage.getItem("token");

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/upload-pdf`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Upload failed");
  }

  return res.json();
}
export async function askQuestion(
  q: string,
  history: Message[]
) {
  const res = await fetch(`${API_URL}/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question: q,
      history,
    }),
  });

  if (!res.ok) {
    throw new Error("Backend error");
  }

  return res.json();
}

export async function askQuestionStream(
  q: string,
  history: Message[],
  onChunk: (chunk: string) => void
) {
  const res = await fetch(`${API_URL}/query-stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question: q,
      history,
    }),
  });

  if (!res.ok || !res.body) {
    throw new Error("Backend error");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();

    if (done) break;

    const chunk = decoder.decode(value);
    onChunk(chunk);
  }
}

export async function getDocuments() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/documents`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to load documents");

  return res.json();
}

export async function deleteDocument(filename: string) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/documents/${encodeURIComponent(filename)}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to delete document");

  return res.json();
}