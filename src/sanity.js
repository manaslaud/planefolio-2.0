// Blog data comes from our own /api functions (see api/), which hold the
// Sanity token server-side. The browser never talks to Sanity directly.
const get = async (path) => {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
};

export const getPosts = () => get("/api/posts");

export const getPost = (slug) =>
  get(`/api/post?slug=${encodeURIComponent(slug)}`);
