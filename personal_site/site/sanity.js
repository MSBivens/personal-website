// Reads the site's records from Sanity. They're edited in Sanity Studio (see
// docs/editing-the-website.md); the datasets are public, so published records are read
// straight from Sanity's CDN without a token. Drafts stay private.

// `?data=test` on any page reads the test copy (the `development` dataset) instead.
export const TEST_DATA = new URLSearchParams(location.search).get("data") === "test";
export const SANITY = {
  projectId: "ohnkcmr7",
  dataset: TEST_DATA ? "development" : "production",
  apiVersion: "2025-02-19",
};

/** Runs a GROQ query; `params` become `$name` values in it. */
export async function sanityQuery(query, params = {}) {
  const url = new URL(
    `https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}`,
  );
  url.searchParams.set("query", query);
  for (const [name, value] of Object.entries(params)) url.searchParams.set(`$${name}`, JSON.stringify(value));
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity returned ${res.status} for a query.`);
  return (await res.json()).result;
}

// Projections shared by the site's queries. An icon is a Win95 preset or an upload; a link is
// one of the Pages, another path on this site, or another website (both read by site/icons.js).
export const ICON = `{ preset, "upload": upload.asset->{ url, extension } }`;
export const LINK = `{ kind, path, url, "pageSlug": page->slug.current }`;
export const SHORTCUT = `{ "id": _id, label, "icon": icon${ICON}, "link": link${LINK}, arrow, newTab }`;
