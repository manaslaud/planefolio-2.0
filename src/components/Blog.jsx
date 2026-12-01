import { PortableText } from "@portabletext/react";
import { useEffect, useState } from "react";
import { getPost, getPosts } from "../sanity";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const components = {
  types: {
    image: ({ value }) =>
      value.url ? (
        <img
          className="blog__inline-image"
          src={value.url}
          alt={value.alt || ""}
          loading="lazy"
        />
      ) : null,
  },
};

// Loads once; `null` = loading, Error = failed, otherwise the data.
const useFetch = (fn, key) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    let live = true;
    setData(null);
    fn()
      .then((d) => live && setData(d))
      .catch((e) => live && setData(e instanceof Error ? e : new Error(e)));
    return () => {
      live = false;
    };
  }, [key]);
  return data;
};

const Status = ({ children }) => (
  <p className="page__tagline blog__status">{children}</p>
);

const PostView = ({ slug, onBack }) => {
  const post = useFetch(() => getPost(slug), slug);

  return (
    <>
      <button className="page__ghost-btn blog__back" onClick={onBack}>
        ← All posts
      </button>
      {post === null && <Status>Loading post…</Status>}
      {post instanceof Error && <Status>Couldn't load this post.</Status>}
      {post && !(post instanceof Error) && (
        <article className="docs__section glass-card blog__post">
          <span className="project-card__meta-label">
            {formatDate(post.publishedAt)}
          </span>
          <h2 className="docs__title">{post.title}</h2>
          {post.image && (
            <img
              className="blog__inline-image"
              src={post.image}
              alt={post.imageAlt || ""}
            />
          )}
          <div className="blog__body">
            <PortableText value={post.body || []} components={components} />
          </div>
        </article>
      )}
    </>
  );
};

export const Blog = () => {
  const [slug, setSlug] = useState(null);
  const posts = useFetch(getPosts, "list");

  if (slug) return <PostView slug={slug} onBack={() => setSlug(null)} />;

  return (
    <>
      <div className="page__intro">
        <span className="page__eyebrow">Blog / Notes</span>
        <h2 className="page__heading">Writing</h2>
        <p className="page__tagline">Notes on systems, the web, and flight.</p>
      </div>

      {posts === null && <Status>Loading posts…</Status>}
      {posts instanceof Error && (
        <Status>Couldn't load posts right now.</Status>
      )}
      {Array.isArray(posts) && posts.length === 0 && (
        <Status>No posts yet.</Status>
      )}
      {Array.isArray(posts) && posts.length > 0 && (
        <div className="projects__grid">
          {posts.map((post) => (
            <article className="project-card" key={post._id}>
              {post.image && (
                <div className="project-card__image-wrap">
                  <img
                    className="project-card__image"
                    src={post.image}
                    alt={post.imageAlt || ""}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="project-card__body">
                <span className="project-card__meta-label">
                  {formatDate(post.publishedAt)}
                </span>
                <h3 className="project-card__title">{post.title}</h3>
                {post.excerpt && (
                  <p className="project-card__description">{post.excerpt}</p>
                )}
                <button
                  className="project-card__cta blog__open"
                  onClick={() => setSlug(post.slug)}
                >
                  <span className="project-card__cta-main">Read post →</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
};
