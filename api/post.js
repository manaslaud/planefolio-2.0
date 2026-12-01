import { getPost, handle, send } from "./_sanity.js";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export default function handler(req, res) {
  if (req.method !== "GET") return send(res, 405, { error: "GET only." });
  const slug = new URL(req.url, "http://localhost").searchParams.get("slug");
  if (!slug || slug.length > 200 || !SLUG.test(slug)) {
    return send(res, 400, { error: "Invalid slug." });
  }
  return handle(res, () => getPost(slug));
}
