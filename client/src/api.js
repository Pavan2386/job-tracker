async function request(path = '', method = 'GET', body) {
  const res = await fetch(`/api/applications${path}`, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message || 'Cannot reach the server. Is the API running?');
  return data;
}

export const api = {
  list: (params) => request(`?${new URLSearchParams(params)}`),
  create: (body) => request('', 'POST', body),
  update: (id, body) => request(`/${id}`, 'PATCH', body),
  remove: (id) => request(`/${id}`, 'DELETE'),
};
