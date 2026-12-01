import { useEffect, useState } from "react";
import { getPost, getPosts } from "../sanity";
import { ArrowLeft, ArrowRight } from "./Icons";
import { RichText, getHeadings, readingMinutes } from "./RichText";

const scrollToSection = (id) => {
  const target = document.getElementById(id);
  const scroller = target?.closest(".page__scroll");
  if (!target || !scroller) return;
  // Measure against the scroller, not offsetParent (cards can be positioned)
  const top =
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top +
    scroller.scrollTop;
  scroller.scrollTo({
    top: top - 24,
    behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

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

const Contents = ({ headings }) =>
  headings.length > 1 && (
    <nav className="blog__toc" aria-label="Contents">
      <p className="project-card__meta-label">Contents</p>
      <ol>
        {headings.map((h) => (
          <li key={h.id} className={`blog__toc-${h.level}`}>
            <button type="button" onClick={() => scrollToSection(h.id)}>
              {h.text}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );

const PostView = ({ slug, onBack }) => {
  const post = useFetch(() => getPost(slug), slug);
  const ready = post && !(post instanceof Error);

  return (
    <>
      <button className="page__ghost-btn blog__back" onClick={onBack}>
        <ArrowLeft /> All posts
      </button>
      {post === null && <Status>Loading post…</Status>}
      {post instanceof Error && <Status>Couldn't load this post.</Status>}
      {ready && (
        <div className="blog__layout">
          <Contents headings={getHeadings(post.body)} />
          <article className="blog__post">
            <header className="blog__head">
              <p className="project-card__meta-label">
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
                <span className="sep" aria-hidden="true">
                  ·
                </span>
                {readingMinutes(post.body)} min read
              </p>
              <h2 className="blog__title">{post.title}</h2>
              {post.excerpt && <p className="blog__dek">{post.excerpt}</p>}
            </header>
            {post.image && (
              <img
                className="rt-media blog__cover"
                src={post.image}
                alt={post.imageAlt || ""}
              />
            )}
            <RichText value={post.body} />
          </article>
        </div>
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
        <div className="blog__list">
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
                  <span className="project-card__cta-main">
                    Read post <ArrowRight />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
};
