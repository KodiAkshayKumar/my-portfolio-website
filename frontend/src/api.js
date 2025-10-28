const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function fetchProfile() {
  const res = await fetch(`${API_URL}/profile`);
  return res.json();
}

export async function fetchProjects() {
  const res = await fetch(`${API_URL}/projects`);
  return res.json();
}

export async function postContact(payload) {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}
