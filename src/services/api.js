// src/services/api.js
export const API_BASE_URL = "http://localhost:3002";

export async function getMessages() {
  const res = await fetch(`${API_BASE_URL}/messages`, {
    cache: "no-store",
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch messages");
  return res.json();
}

export async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("File upload failed");
  return res.json();
}


export async function getNotifications() {
  const res = await fetch(`${API_BASE_URL}/notifications`, {
    cache: "no-store",
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch notifications");
  return res.json();
}
