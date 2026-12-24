export async function api(path, body) {
  const res = await fetch(`/api/errors${path}`, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message ?? 'Cannot reach the server');
  return data;
}