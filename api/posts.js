import { getPosts, handle, send } from "./_sanity.js";

export default function handler(req, res) {
  if (req.method !== "GET") return send(res, 405, { error: "GET only." });
  return handle(res, getPosts);
}
