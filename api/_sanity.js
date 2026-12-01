import { createClient } from "@sanity/client";

// Server-only: the dataset is private, so every read needs SANITY_TOKEN.
// Never import this from src/ — the token would ship to the browser.
const client = createClient({
  projectId: "aq1u7dti",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: false,
  token: process.env.SANITY_TOKEN,
  // A token can read drafts; only ever serve published documents.
  perspective: "published",
});

const POST_FIELDS = `_id, title, "slug": slug.current, publishedAt, excerpt,
  "image": mainImage.asset->url, "imageAlt": mainImage.alt`;

const PUBLISHED = `_type == "post" && defined(slug.current) && publishedAt <= now()`;

export const getPosts = () =>
  client.fetch(`*[${PUBLISHED}] | order(publishedAt desc) { ${POST_FIELDS} }`);

export const getPost = (slug) =>
  client.fetch(
    `*[${PUBLISHED} && slug.current == $slug][0] {
      ${POST_FIELDS},
      body[] {
        ...,
        _type == "image" => { "url": asset->url },
        _type == "video" => { "url": file.asset->url }
      }
    }`,
    { slug }
  );

// Plain Node req/res so the same handlers run on Vercel and in the Vite dev server.
export const send = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (status === 200) {
    // Vercel's edge caches for a minute, then serves stale while refreshing.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=600"
    );
  }
  res.end(JSON.stringify(body));
};

export const handle = (res, load) => {
  if (!process.env.SANITY_TOKEN) {
    console.error("SANITY_TOKEN is not set");
    return send(res, 500, { error: "Blog is not configured." });
  }
  return load()
    .then((data) =>
      data == null
        ? send(res, 404, { error: "Not found." })
        : send(res, 200, data)
    )
    .catch((err) => {
      console.error("Sanity request failed:", err.statusCode, err.message);
      send(res, 502, { error: "Couldn't reach the blog backend." });
    });
};
