async function request(url, body) {
  const token = localStorage.getItem('token');
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  // An expired token sends the user back to the login form
  if (res.status === 401 && token) {
    localStorage.removeItem('token');
    window.location.reload();
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message ?? 'Cannot reach the server');
  return data;
}

export const api = (path, body) => request(`/api/errors${path}`, body);
export const auth = (action, body) => request(`/api/auth/${action}`, body);