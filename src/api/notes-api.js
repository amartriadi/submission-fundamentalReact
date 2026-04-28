const BASE_URL = "https://notes-api.dicoding.dev/v1";

export async function register({ name, email, password }) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  return res.json();
}

export async function login({ email, password }) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const json = await res.json();
  return json.data;
}

export async function getNotes(token) {
  const res = await fetch(`${BASE_URL}/notes`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const json = await res.json();
  return json.data;
}

export async function createNote({ title, body }, token) {
  await fetch(`${BASE_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, body }),
  });
}

export async function deleteNote(id, token) {
  await fetch(`${BASE_URL}/notes/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getNoteDetail(id, token) {
  const res = await fetch(`https://notes-api.dicoding.dev/v1/notes/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const json = await res.json();
  return json.data;
}
