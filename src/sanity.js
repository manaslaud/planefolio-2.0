import { createClient } from "@sanity/client";

// Public, read-only client. Project ID and dataset are not secrets.
export const sanity = createClient({
  projectId: "aq1u7dti",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});

const POST_FIELDS = `_id, title, "slug": slug.current, publishedAt, excerpt,
  "image": mainImage.asset->url, "imageAlt": mainImage.alt`;

export const getPosts = () =>
  sanity.fetch(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()]
      | order(publishedAt desc) { ${POST_FIELDS} }`
  );

export const getPost = (slug) =>
  sanity.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      ${POST_FIELDS},
      body[] { ..., _type == "image" => { "url": asset->url } }
    }`,
    { slug }
  );
