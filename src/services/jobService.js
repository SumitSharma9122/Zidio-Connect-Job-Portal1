const API = import.meta.env.REACT_APP_API_URL;

export const fetchJobs = async () => {
  const res = await fetch(`${API}/jobs`);
  return res.json();
};
