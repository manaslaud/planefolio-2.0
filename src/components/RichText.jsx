import { PortableText, toPlainText } from "@portabletext/react";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import rust from "highlight.js/lib/languages/rust";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";
import { useRef, useState } from "react";

// Keep in sync with the `language` options in studio/schemaTypes/post.ts
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("css", css);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("python", python);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("yaml", yaml);
const ALIASES = { html: "xml", jsx: "javascript", tsx: "typescript" };
const LABELS = { tsx: "TSX", jsx: "JSX", html: "HTML", css: "CSS", sql: "SQL" };

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const headingId = (block) => `h-${slugify(toPlainText(block))}`;

export const getHeadings = (body = []) =>
  body
    .filter((b) => b._type === "block" && ["h2", "h3"].includes(b.style))
    .map((b) => ({ id: headingId(b), text: toPlainText(b), level: b.style }));

export const readingMinutes = (body = []) => {
  const words = body
    .map((b) =>
      b._type === "block"
        ? toPlainText(b)
        : b._type === "codeBlock"
          ? b.code || ""
          : b._type === "callout"
            ? toPlainText(b.body || [])
            : ""
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
};

const reduceMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const Icon = ({ path, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

const ICONS = {
  copy: (
    <>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5V3.5A1 1 0 0 0 9.5 2.5H3.5A1 1 0 0 0 2.5 3.5V9.5A1 1 0 0 0 3.5 10.5H5.5" />
    </>
  ),
  check: <path d="M3 8.5L6.5 12L13 4.5" />,
  note: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 7.2V11M8 5V5.1" />
    </>
  ),
  tip: (
    <>
      <path d="M6 12.5H10M6.5 14.5H9.5" />
      <path d="M8 1.5A4.5 4.5 0 0 0 5.5 9.7V10.5H10.5V9.7A4.5 4.5 0 0 0 8 1.5Z" />
    </>
  ),
  warning: (
    <>
      <path d="M8 2L14.5 13.5H1.5L8 2Z" />
      <path d="M8 6.5V9.5M8 11.5V11.6" />
    </>
  ),
  external: <path d="M5 11L11 5M11 5H6.5M11 5V9.5" />,
};

const Figure = ({ caption, children }) => (
  <figure className="rt-figure">
    {children}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

const CodeBlock = ({ value }) => {
  // idle | copied | selected (clipboard blocked: code is selected for ⌘C instead)
  const [status, setStatus] = useState("idle");
  const codeRef = useRef();
  const lang = ALIASES[value.language] || value.language;
  const html =
    lang && hljs.getLanguage(lang)
      ? hljs.highlight(value.code || "", { language: lang }).value
      : null;
  const label =
    value.filename ||
    (value.language && value.language !== "text"
      ? LABELS[value.language] ||
        value.language[0].toUpperCase() + value.language.slice(1)
      : null);

  const flash = (next) => {
    setStatus(next);
    setTimeout(() => setStatus("idle"), 2000);
  };
  const copy = () =>
    (navigator.clipboard
      ? navigator.clipboard.writeText(value.code || "")
      : Promise.reject()
    )
      .then(() => flash("copied"))
      .catch(() => {
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        flash("selected");
      });
  const copyLabel = { idle: "Copy", copied: "Copied", selected: "Selected" };

  return (
    <figure className="rt-code">
      <div className="rt-code__bar">
        <span className="rt-code__label">{label}</span>
        <button
          type="button"
          className="rt-code__copy"
          onClick={copy}
          aria-label={status === "idle" ? "Copy code" : copyLabel[status]}
        >
          <Icon path={status === "idle" ? ICONS.copy : ICONS.check} size={14} />
          <span aria-live="polite">{copyLabel[status]}</span>
        </button>
      </div>
      <pre>
        {/* hljs escapes the source before adding its spans */}
        {html ? (
          <code ref={codeRef} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code ref={codeRef}>{value.code}</code>
        )}
      </pre>
    </figure>
  );
};

const Callout = ({ value }) => {
  const tone = ICONS[value.tone] ? value.tone : "note";
  return (
    <aside className={`rt-callout rt-callout--${tone}`}>
      <span className="rt-callout__icon">
        <Icon path={ICONS[tone]} size={18} />
      </span>
      <div className="rt-callout__body">
        {value.title && <p className="rt-callout__title">{value.title}</p>}
        <PortableText value={value.body || []} components={inline} />
      </div>
    </aside>
  );
};

const Table = ({ value }) => {
  const rows = (value.rows || []).map((r) => r.cells || []);
  if (!rows.length) return null;
  const [head, ...rest] = value.headerRow ? rows : [null, ...rows];
  return (
    <figure className="rt-table">
      <div className="rt-table__scroll" tabIndex={0}>
        <table>
          {head && (
            <thead>
              <tr>
                {head.map((c, i) => (
                  <th key={i} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rest.map((row, r) => (
              <tr key={r}>
                {row.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
};

// Marks shared by the post body and callouts
const marks = {
  highlight: ({ children }) => <mark>{children}</mark>,
  underline: ({ children }) => <u>{children}</u>,
  "strike-through": ({ children }) => <s>{children}</s>,
  link: ({ value, children }) => {
    const href = value?.href || "";
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
        {external && (
          <span className="rt-link__ext">
            <Icon path={ICONS.external} size={12} />
            <span className="rt-sr">(opens in a new tab)</span>
          </span>
        )}
      </a>
    );
  },
};

const inline = { marks };

const components = {
  marks,
  block: {
    h2: ({ value, children }) => <h2 id={headingId(value)}>{children}</h2>,
    h3: ({ value, children }) => <h3 id={headingId(value)}>{children}</h3>,
    // Drop empty paragraphs editors leave behind
    normal: ({ value, children }) =>
      toPlainText(value).trim() ? <p>{children}</p> : null,
  },
  types: {
    image: ({ value }) =>
      value.url ? (
        <Figure caption={value.caption}>
          <img
            className="rt-media"
            src={value.url}
            alt={value.alt || ""}
            loading="lazy"
          />
        </Figure>
      ) : null,
    // Muted inline loop; reduced-motion visitors get controls instead of autoplay.
    video: ({ value }) => {
      if (!value.url) return null;
      const still = reduceMotion();
      return (
        <Figure caption={value.caption}>
          <video
            className="rt-media"
            src={value.url}
            aria-label={value.alt || undefined}
            autoPlay={!still}
            controls={still}
            muted
            loop
            playsInline
            preload="metadata"
          />
        </Figure>
      );
    },
    codeBlock: CodeBlock,
    callout: Callout,
    table: Table,
    divider: () => <hr className="rt-divider" />,
  },
};

export const RichText = ({ value }) => (
  <div className="rt">
    <PortableText value={value || []} components={components} />
  </div>
);
