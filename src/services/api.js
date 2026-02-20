const API_BASE = '/api';

export async function fetchDelegates() {
  const res = await fetch(`${API_BASE}/delegates`);
  if (!res.ok) throw new Error('Failed to fetch delegates');
  return res.json();
}

export async function fetchDelegateStats() {
  const res = await fetch(`${API_BASE}/delegates/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export async function fetchOrganizations() {
  const res = await fetch(`${API_BASE}/organizations`);
  if (!res.ok) throw new Error('Failed to fetch organizations');
  return res.json();
}

export async function fetchOrganizationDetail(name) {
  const res = await fetch(`${API_BASE}/organizations/${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error('Failed to fetch organization');
  return res.json();
}

export async function createDelegate(data) {
  const res = await fetch(`${API_BASE}/delegates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create delegate');
  }
  return res.json();
}

export async function updateDelegate(id, data) {
  const res = await fetch(`${API_BASE}/delegates/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update delegate');
  return res.json();
}

export async function deleteDelegate(id) {
  const res = await fetch(`${API_BASE}/delegates/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete delegate');
  return res.json();
}

export async function sendChatMessage(message, history = []) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  });
  if (!res.ok) throw new Error('Chat request failed');
  return res.json();
}
