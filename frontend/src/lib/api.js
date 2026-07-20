const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function request(path, options) {
  const res = await fetch(`${BASE}/api/tasks${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function list({ search, status, sort }) {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (status && status !== 'all') params.set('status', status);
  if (sort) params.set('sort', sort);
  const qs = params.toString();
  return request(qs ? `?${qs}` : '');
}

function create(data) {
  return request('', { method: 'POST', body: JSON.stringify(data) });
}

function update(id, data) {
  return request(`/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
}

function remove(id) {
  return request(`/${id}`, { method: 'DELETE' });
}

export const api = {
  list,
  create,
  update,
  remove,
};
