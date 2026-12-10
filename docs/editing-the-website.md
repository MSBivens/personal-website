# Editing the website

The site's pages, the desktop icons on the home page and the Start menu on every page are edited in **Sanity Studio**:
<https://mikeybivs.sanity.studio>, under **Website** in the sidebar. Publish a change and it shows on the site the next time a page loads (Sanity's CDN can take up to a minute). There's no code to edit and nothing to deploy.

(The campaign map has its own section, **One For All map**, and its own guide: [adding-map-pins.md](adding-map-pins.md).)

## What's in the Studio

| Sidebar | What it's for |
|---|---|
| **Website → Pages** | Every page made in Studio (ReadMe, lists, Illorim, Stories, the stories themselves and any you add), each at its own address. |
| **Website → Desktop** | Which Shortcuts sit on the home page, in order (left to right, then the next row). |
| **Website → Start Menu** | What's in the Start menu on every page, top to bottom, plus separator lines and the sideways sidebar text. |
| **Website → Shortcuts** | Every link with a name and an icon, like `PEP.LNK`. A Shortcut does nothing until you put it on the Desktop or in the Start Menu. |
| **Website → Site Settings** | The browser tab icon on every page, the home page's tab title, and the wording of the 404 page (including the blue screen after five Retries) and the Shut Down page. An empty field keeps the original wording. |

## Make a new page

1. **Website → Pages → Create**.
2. **Name**: what the taskbar shows, e.g. `projects.txt`.
3. **Address**: click **Generate** or type one, e.g. `projects`. The page will be at `msbivens.com/projects`. Use letters, numbers, `-` and `_`, and `/` for sub-pages (`stories/my-story`). A few addresses are taken by the site itself (`404`, `shutdown`, `secret`, `one-for-all` and so on); Studio says so if you pick one.
4. **Content**: **Add item** and pick a block. Drag blocks to reorder.
5. Open the **Window** tab to pick the **Window style**, and optionally a **Window title**, **Icon**, where the **Close button goes to**, and a **Description** for search engines.
6. **Publish**. The page is live straight away. To put it on the desktop or in the Start menu, make a Shortcut for it (below) with **Link → One of your pages**.

The ⋯ menu at the top of a page has **Open preview**, which opens it on the site.

### Window styles

| Style | Looks like |
|---|---|
| **Notepad** | ReadMe.txt and lists.txt: plain text with a File/Edit/Search/Help menu bar. The title bar says "<name> - Notepad". |
| **WordPad** | The stories: a serif document, centred on the page. |
| **Program** | Illorim.exe: a gradient title bar. Put a **Tabs** block in the content to get real tabs under the title bar. |
| **Explorer** | The Stories folder: an address bar showing the **Folder address** (e.g. `C:\Illorim\Stories`) above a **File grid**. The title bar says "Exploring - <folder address>". |
| **Dialog box** | A small centred message box with an icon, like an alert. Add a **Buttons** block for its buttons. |

### Blocks

| Block | What it is |
|---|---|
| **Text** | Formatted text: headings, bold, italic, underline, bullet or numbered lists, links, and **Centred** paragraphs. Shift+Enter starts a new line without a gap. |
| **Divider line** | A horizontal line. |
| **Link list** | A `[Heading]` and a list of links, like lists.txt. Each link can have text before it (`Book:`) and after it (`(Book History)`). |
| **Notice box** | The yellow box on Illorim, with an optional bold opening and an optional button. |
| **Buttons** | A row of Windows buttons, each a link. |
| **Image** | An uploaded picture with an optional caption. |
| **Embedded page** | Another page in a frame (e.g. `/one-for-all`), or placeholder text like "[ Coming Soon! ]" when there's no address. |
| **File grid** | Files in a folder, like Stories. Each has a name, an icon and what it opens, plus **Properties** (type, size, created date, a red note) shown when someone right-clicks it. A **Locked** file asks for the decryption key instead; the key itself is kept in the site's code, not in Studio, because Studio's content is public. |
| **Icon grid** | Shortcuts shown as icons on the page, like a small desktop. |
| **Tabs** | Tabs, each holding its own blocks. |

### Add a story

1. **Website → Pages → Create**: **Name** e.g. `The Dawn Gate.doc`, **Address** e.g. `stories/TheDawnGate`, **Window style** WordPad, **Close button goes to** One of your pages → Stories.
2. Add a **Text** block: a **Big heading** for the title, then the paragraphs. A **Centred** paragraph in italics makes an `*** END OF RECORD ***` line.
3. **Publish**.
4. Open the **Stories** page, and in its **File grid** add a file: the file name, an icon, **Opens** → One of your pages → the new story, and its Properties. **Publish**.

Links in Text, Link lists, Notice boxes and Buttons work like Shortcut links: **One of your pages** (follows the page if its address changes), **Another address on this site**, or **Another website** (opens in a new tab).

## Add a link to another website (like PEP.LNK)

1. **Website → Shortcuts → Create**.
2. **Name**: what shows under the icon, e.g. `Bandcamp.LNK`.
3. **Icon**: click **Change** and pick a Windows 95 icon (type in the search box to filter), or upload your own under **Or upload your own**.
4. **Link**: choose **Another website** and paste the full address (`https://…`).
5. **Publish**.
6. Open **Website → Desktop**, click **Add item**, pick the new Shortcut, drag it into place and **Publish**.

Links to other websites automatically get the little shortcut arrow on their icon and open in a new tab. Change either under **More options** on the Shortcut.

## Add a page of this site to the desktop or menu

Same steps, but under **Link** choose **One of your pages** and pick it. For addresses that aren't Pages in Studio (`/` for home, `/one-for-all`, `/shutdown`), choose **Another address on this site** and type it, starting with `/`.

## The Start menu

In **Website → Start Menu**, **Add item** offers:

- **Shortcut**: pick a Shortcut. Optionally give it a different **Name in the menu** (the desktop's `lists.txt` is "My Lists" in the menu), an **Emoji** (🏠), or an **Icon in the menu**. With no emoji or icon, it uses the Shortcut's own icon.
- **Separator line**: the line above Shut Down.

Drag items to reorder, then **Publish**.

## Removing things

- To take a Shortcut off the desktop or out of the menu, remove it from that list (the **⋯** menu on the row → **Remove**) and publish. The Shortcut itself stays, ready to reuse.
- To delete a Shortcut for good, remove it from the Desktop and Start Menu first; Studio won't delete one that's still in use.
- Desktop, Start Menu and Site Settings are single records and can't be deleted.

## What stays in code

A few things aren't in Studio, on purpose:

- The **secret page** (`/secret`) and the **decryption key** for locked files (`script.js`). Studio's content is public, so a key stored there wouldn't be secret.
- The **404** and **Shut Down** pages' effects (the shaking dialog, the blue screen, any key restarting). Their wording is in Site Settings.
- The **One For All map**, which has its own Studio section and guide.

## Icons

The Windows 95 icons in the picker are served by the site itself (`personal_site/icons/win95/`). To offer another one, add its name to the list in `tools/win95-icons.js`, run `npm run icons` in the `personal-website` folder, then commit and deploy the site and the Studio. Uploaded icons work straight away: square images of 32×32 or 64×64 pixels look best.

## Trying changes first

- `npm run dev` in `studio/` opens a local Studio that edits the **test copy** (the `development` dataset), not the live site.
- Add `?data=test` to any page address (e.g. `https://www.msbivens.com/?data=test`) to see the test copy.
- A local web server doesn't send unknown addresses to the page shell the way Vercel does, so open pages there as `/page?slug=lists&data=test`.

## Good to know

- Everything published is public: anyone can read it through Sanity's API. Unpublished drafts stay private.
- If Sanity can't be reached, the Start menu falls back to Home and Shut Down, and the desktop and pages show an error.
- An address with no published Page goes to the 404 page, so unpublishing a page takes it offline.
- A new site address (another domain or a preview URL) has to be added under **API → CORS origins** at [sanity.io/manage](https://www.sanity.io/manage) (project `ohnkcmr7`), or pages there can't read Sanity.
