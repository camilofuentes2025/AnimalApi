const BASE_URL = "https://animals-api-45hf.onrender.com/api";

async function request(path, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let text = await res.text();
  console.log("📡 Status:", res.status, res.statusText);
  console.log("📡 Body recibido:", text);

  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }

  if (!res.ok) {
    const msg = (data && (data.message || data.error)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();
  console.log("RESPUESTA LOGIN COMPLETA 🔥:", JSON.stringify(data, null, 2));
  return data;
}

export async function getAnimals(token) {
  return request("/animals", { token });
}

export async function createAnimal(token, data) {
  return request("/animals", { method: "POST", token, body: data });
}

export async function updateAnimal(token, id, data) {
  return request(`/animals/${id}`, { method: "PUT", token, body: data });
}

export async function deleteAnimal(token, id) {
  return request(`/animals/${id}`, { method: "DELETE", token });
}
