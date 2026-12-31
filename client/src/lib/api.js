import { auth } from "./firebase";

// Calls the Express API with the user's Firebase ID token attached.
export async function api(path, { method = "GET", body } = {}) {
  const token = auth?.currentUser ? await auth.currentUser.getIdToken() : null;

  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Something went wrong"), { status: res.status, ticketId: data.ticketId });
  return data;
}
