# Editing the website

The desktop icons on the home page and the Start menu on every page are edited in **Sanity Studio**:
<https://mikeybivs.sanity.studio>, under **Website** in the sidebar. Publish a change and it shows on the site the next time a page loads (Sanity's CDN can take up to a minute). There's no code to edit and nothing to deploy.

(The campaign map has its own section, **One For All map**, and its own guide: [adding-map-pins.md](adding-map-pins.md).)

## What's in the Studio

| Sidebar | What it's for |
|---|---|
| **Website → Desktop** | Which Shortcuts sit on the home page, in order (left to right, then the next row). |
| **Website → Start Menu** | What's in the Start menu on every page, top to bottom, plus separator lines and the sideways sidebar text. |
| **Website → Shortcuts** | Every link with a name and an icon, like `PEP.LNK`. A Shortcut does nothing until you put it on the Desktop or in the Start Menu. |
| **Website → Site Settings** | The browser tab icon. |

## Add a link to another website (like PEP.LNK)

1. **Website → Shortcuts → Create**.
2. **Name**: what shows under the icon, e.g. `Bandcamp.LNK`.
3. **Icon**: click **Change** and pick a Windows 95 icon (type in the search box to filter), or upload your own under **Or upload your own**.
4. **Link**: choose **Another website** and paste the full address (`https://…`).
5. **Publish**.
6. Open **Website → Desktop**, click **Add item**, pick the new Shortcut, drag it into place and **Publish**.

Links to other websites automatically get the little shortcut arrow on their icon and open in a new tab. Change either under **More options** on the Shortcut.

## Add a page of this site to the desktop or menu

Same steps, but under **Link** choose **A page on this site** and type the address after `msbivens.com`, starting with `/`: `/` for home, `/lists`, `/one-for-all` and so on.

## The Start menu

In **Website → Start Menu**, **Add item** offers:

- **Shortcut**: pick a Shortcut. Optionally give it a different **Name in the menu** (the desktop's `lists.txt` is "My Lists" in the menu), an **Emoji** (🏠), or an **Icon in the menu**. With no emoji or icon, it uses the Shortcut's own icon.
- **Separator line**: the line above Shut Down.

Drag items to reorder, then **Publish**.

## Removing things

- To take a Shortcut off the desktop or out of the menu, remove it from that list (the **⋯** menu on the row → **Remove**) and publish. The Shortcut itself stays, ready to reuse.
- To delete a Shortcut for good, remove it from the Desktop and Start Menu first; Studio won't delete one that's still in use.
- Desktop, Start Menu and Site Settings are single records and can't be deleted.

## Icons

The Windows 95 icons in the picker are served by the site itself (`personal_site/icons/win95/`). To offer another one, add its name to the list in `tools/win95-icons.js`, run `npm run icons` in the `personal-website` folder, then commit and deploy the site and the Studio. Uploaded icons work straight away: square images of 32×32 or 64×64 pixels look best.

## Trying changes first

- `npm run dev` in `studio/` opens a local Studio that edits the **test copy** (the `development` dataset), not the live site.
- Add `?data=test` to any page address (e.g. `https://www.msbivens.com/?data=test`) to see the test copy.

## Good to know

- Everything published is public: anyone can read it through Sanity's API. Unpublished drafts stay private.
- If Sanity can't be reached, the Start menu falls back to Home and Shut Down, and the desktop shows an error.
- A new site address (another domain or a preview URL) has to be added under **API → CORS origins** at [sanity.io/manage](https://www.sanity.io/manage) (project `ohnkcmr7`), or pages there can't read Sanity.
