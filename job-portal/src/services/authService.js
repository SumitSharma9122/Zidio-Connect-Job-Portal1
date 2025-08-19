const API = import.meta.env.REACT_APP_API_URL;

export const loginUser = async (credentials) => {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return res.json();
};
