const BASE_URL = "http://localhost:3000";

async function request(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`HTTP error ${res.status}`);
  }

  // DELETE מחזיר body ריק ב־json-server
  if (res.status === 204) return null;

  return res.json();
}

export async function get(endpoint) {
  return request(endpoint, { method: "GET" });
}

export async function post(endpoint, data) {
  return request(endpoint, { method: "POST", body: JSON.stringify(data) });
}

export async function put(endpoint, data) {
  return request(endpoint, { method: "PUT", body: JSON.stringify(data) });
}

export async function del(endpoint) {
  return request(endpoint, { method: "DELETE" });
}
