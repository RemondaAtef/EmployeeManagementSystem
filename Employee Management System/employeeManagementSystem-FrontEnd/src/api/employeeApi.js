
const API_BASE_URL = "https://localhost:7105/api";

async function request(path, token, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      // This is the whole SSO handshake on the frontend side: attach the
      // token Google gave us, and the API validates it on every request.
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Your session expired or is invalid — please sign in again.");
    }

    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      if (body?.errors) {
        message = Object.values(body.errors).flat().join(" ");
      } else if (body?.title) {
        message = body.title;
      }
    } catch {
      // response wasn't JSON (e.g. an HTML dev-exception page) — keep the generic message
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;

  return response.json();
}

export function getEmployees(token) {
  return request("/employees", token);
}

export function createEmployee(token, employee) {
  return request("/employees", token, {
    method: "POST",
    body: JSON.stringify(employee),
  });
}

export function updateEmployee(token, id, employee) {
  return request(`/employees/${id}`, token, {
    method: "PUT",
    body: JSON.stringify(employee),
  });
}

export function deleteEmployee(token, id) {
  return request(`/employees/${id}`, token, { method: "DELETE" });
}
