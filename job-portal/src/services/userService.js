const API = import.meta.env.REACT_APP_API_URL;

export const getUserProfile = async (id) => {
  const res = await fetch(`${API}/users/${id}`);
  return res.json();
};
