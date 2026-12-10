// Draws a Page's content blocks (studio/schemaTypes/website/blocks.tsx) as Win95 markup.
// Everything is built with DOM methods, so text from Studio is never parsed as HTML.
import { ICON, LINK, SHORTCUT } from "./sanity.js";
import { iconImg, iconSrc, linkTarget, shortcutIcon } from "./icons.js";

// The fields each block needs. Tabs hold the other blocks.
const FIELDS = `
  _type, _key,
  _type == "textBlock" => { "body": body[]{ ..., markDefs[]{ ..., "pageSlug": page->slug.current } } },
  _type == "linkListBlock" => { heading, bullet, "items": items[]{ _key, prefix, label, note, "link": link${LINK} } },
  _type == "calloutBlock" => { title, text, "button": button{ label, "icon": icon${ICON}, "link": link${LINK} } },
  _type == "buttonsBlock" => { "buttons": buttons[]{ _key, label, "icon": icon${ICON}, "link": link${LINK} } },
  _type == "imageBlock" => { alt, caption, "image": image.asset->{ url, extension } },
  _type == "embedBlock" => { url, title, placeholder },
  _type == "fileGridBlock" => {
    "files": files[]{ _key, name, locked, type, size, created, note, "icon": icon${ICON}, "link": link${LINK} }
  },
  _type == "iconGridBlock" => { "shortcuts": shortcuts[]->${SHORTCUT} }`;
export const BLOCKS = `{${FIELDS},
  _type == "tabsBlock" => { "tabs": tabs[]{ _key, label, "content": content[]{${FIELDS}} } }
}`;

const el = (tag, className, ...children) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter((child) => child !== null && child !== undefined));
  return node;
};

/** Text with its line breaks (Shift+Enter in Studio) as <br>s. */
function textWithBreaks(text) {
  const fragment = document.createDocumentFragment();
  text.split("\n").forEach((line, i) => {
    if (i) fragment.append(document.createElement("br"));
    fragment.append(line);
  });
  return fragment;
}

/** An <a> for a link, or a plain <span> when the link goes nowhere (e.g. an unpublished page). */
function anchor(link, className, ...children) {
  const target = linkTarget(link);
  const a = el(target ? "a" : "span", className, ...children);
  if (target) {
    a.href = target.href;
    if (target.external) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }
  return a;
}

// ---- Formatted text (Portable Text) ----

const DECORATOR_TAGS = { strong: "b", em: "i", underline: "u" };
const STYLE_TAGS = { h1: "h1", h2: "h2", h3: "h3" };

function spans(block) {
  const defs = new Map((block.markDefs ?? []).map((def) => [def._key, def]));
  return (block.children ?? []).map((span) => {
    let node = textWithBreaks(span.text ?? "");
    for (const mark of span.marks ?? []) {
      const def = defs.get(mark);
      if (def) node = anchor(def, "", node);
      else if (DECORATOR_TAGS[mark]) node = el(DECORATOR_TAGS[mark], "", node);
    }
    return node;
  });
}

function richText(body) {
  const fragment = document.createDocumentFragment();
  let list = null;
  for (const block of body ?? []) {
    if (block._type !== "block") continue;
    if (block.listItem) {
      const tag = block.listItem === "number" ? "ol" : "ul";
      if (!list || list.tagName.toLowerCase() !== tag) fragment.append((list = el(tag, "")));
      list.append(el("li", "", ...spans(block)));
      continue;
    }
    list = null;
    fragment.append(el(STYLE_TAGS[block.style] ?? "p", block.style === "center" ? "text-center" : "", ...spans(block)));
  }
  return fragment;
}

// ---- Blocks ----

function linkList({ heading, bullet = "-", items }) {
  const fragment = document.createDocumentFragment();
  if (heading) fragment.append(el("span", "list-header", `[${heading}]`));
  for (const item of items ?? []) {
    fragment.append(
      el(
        "span",
        "list-item",
        `${bullet} `,
        item.prefix ? `${item.prefix} ` : null,
        anchor(item.link, "", item.label ?? ""),
        item.note ? ` ${item.note}` : null,
      ),
    );
  }
  return fragment;
}

function button(b, className) {
  if (!b?.label) return null;
  return anchor(b.link, className, iconImg(b.icon, 32), b.label);
}

function callout({ title, text, button: b }) {
  return el(
    "div",
    "notice-box",
    title ? el("b", "", title) : null,
    title && text ? " " : null,
    text ? textWithBreaks(text) : null,
    b?.label ? el("div", "notice-button", button(b, "exe-button")) : null,
  );
}

function buttons({ buttons: list }) {
  return el("div", "button-row", ...(list ?? []).map((b) => button(b, "win-btn")));
}

function image({ image: asset, alt, caption }) {
  if (!asset?.url) return null;
  const img = el("img", "");
  img.src = asset.extension === "svg" ? asset.url : `${asset.url}?w=1200&fit=max&auto=format`;
  img.alt = alt ?? "";
  img.loading = "lazy";
  return el("figure", "page-image", img, caption ? el("figcaption", "", caption) : null);
}

function embed({ url, title, placeholder }) {
  const frame = el("iframe", "");
  frame.src = url || "about:blank";
  frame.title = title || placeholder || "Embedded page";
  return el("div", "map-frame", frame, url ? null : el("div", "map-placeholder", placeholder ?? ""));
}

// Fills the Properties box in page.html (#prop-modal) for a file and opens it. The location
// is the folder shown in the Explorer address bar.
function showProperties(file) {
  const set = (id, value) => (document.getElementById(id).textContent = value ?? "");
  set("prop-filename", file.name);
  set("prop-type", file.type);
  set("prop-location", document.querySelector(".address-input")?.textContent);
  set("prop-size", file.size);
  set("prop-date", file.created);
  set("prop-note", file.note);
  document.getElementById("prop-icon").src = iconSrc(file.icon, 32) ?? "";
  openModal("prop-modal"); // script.js
}

function fileGrid({ files }) {
  return el(
    "div",
    "file-list",
    ...(files ?? []).map((file) => {
      const label = [iconImg(file.icon, 32, "icon-img"), el("span", "file-name", file.name ?? "")];
      let item;
      if (file.locked) {
        // The key check stays in script.js, out of Studio, because Sanity's data is public.
        item = el("button", "file-icon", ...label);
        item.type = "button";
        item.addEventListener("click", () => attemptDecrypt()); // script.js
      } else {
        item = anchor(file.link, "file-icon", ...label);
      }
      if (file.type || file.size || file.created || file.note) {
        item.addEventListener("contextmenu", (event) => {
          event.preventDefault();
          showProperties(file);
        });
      }
      return item;
    }),
  );
}

function iconGrid({ shortcuts }) {
  return el("div", "icon-grid", ...(shortcuts ?? []).filter(Boolean).map(shortcutIcon).filter(Boolean));
}

/** Tab buttons plus one pane per tab; the first tab starts open. */
export function tabs({ tabs: list }) {
  const fragment = document.createDocumentFragment();
  const bar = el("div", "tabs");
  bar.setAttribute("role", "tablist");
  const panes = (list ?? []).map((tab, i) => {
    const pane = el("div", "view-pane", ...(tab.content ?? []).map(block).filter(Boolean));
    pane.setAttribute("role", "tabpanel");
    pane.hidden = i > 0;
    const btn = el("button", i === 0 ? "tab active" : "tab", tab.label ?? "");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(i === 0));
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".tab").forEach((other, j) => {
        other.classList.toggle("active", j === i);
        other.setAttribute("aria-selected", String(j === i));
      });
      panes.forEach((other, j) => (other.hidden = j !== i));
    });
    bar.append(btn);
    return pane;
  });
  fragment.append(bar, ...panes);
  return fragment;
}

const RENDERERS = {
  textBlock: ({ body }) => richText(body),
  dividerBlock: () => el("hr", ""),
  linkListBlock: linkList,
  calloutBlock: callout,
  buttonsBlock: buttons,
  imageBlock: image,
  embedBlock: embed,
  fileGridBlock: fileGrid,
  iconGridBlock: iconGrid,
  tabsBlock: tabs,
};

/** One content block as DOM, or null for a block type this code doesn't know. */
export function block(data) {
  return RENDERERS[data?._type]?.(data) ?? null;
}
