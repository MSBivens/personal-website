# Editing the One For All map

Everything on the campaign map at `/one-for-all` (pins, Locations and the lines between them) is edited in **Sanity Studio**:
<https://mikeybivs.sanity.studio>. Log in with the account that owns the
"Personal Site" Sanity project. Publish a change and it appears on the map. There's no code to edit and nothing to deploy.

---

## What's in the Studio

Everything below is under **One For All map** in the Studio sidebar. (**Website** holds the rest of the site; see [editing-the-website.md](editing-the-website.md).)

| Sidebar | What it holds |
|---|---|
| **Pins** | Every record, in one list per Pin Type plus **All pins**. Use the create button at the top of a type's list and the new pin starts with that type (and its first status) already chosen. |
| **Locations** | Named places, from cities and regions down to a single lair. A pin's Location is picked from this list, and the pin sits at the Location's spot. |
| **Party Members** | The player characters, each with a **Status** (Alive, Away or Dead). Members link to them (**Recruited By**), and so do Soul Items and Death Sites; each party member's page shows their Soul Item and Death Sites. |
| **Settings → Campaign Settings** | The **Last session** date, which pin is the party, and the party's trail. See *The party* and *Keeping players up to date* below. |
| **Settings → Pin Types** | Each type's name, plural, icon, position in the legend, and **Suggested details** (the Details rows a new pin of that type starts with). Add a new type here and it gets its own list and legend entry, no code needed. |
| **Settings → Statuses** | Each type's statuses and how they look on the map: a **Badge** (✓ Done, ? Unconfirmed, ! Lead, ☠ Dead, ✕ Failed, or none) on the pin's corner, and a **Map style** (Normal, Dimmed or Faded). Keep Dimmed and Faded for finished things, so what players should still chase stands out. Tick **Open thread** on statuses the party could still pursue (e.g. an Available quest). The first status (lowest **Order**) is the default for new pins. |
| **Settings → Ranks** | Member ranks and their icons. |
| **Settings → Relationship Types** | The kinds of lines you can draw between records, and how each looks. See *Relationship lines* below. |

The starting types are Member, Enemy, Resource, Safe House, Landmark, NPC, Soul Item, Rumor, World Event, Dungeon, Quest and Post Office, with placeholder icons you can replace. Those twelve can be renamed but not deleted, because the map's code relies on them. Post Offices never appear on the map; they're waypoints for communication lines.

**Which icon a pin shows:** its own **Icon override** if it has one, then (for members) its rank's icon, then its type's icon. If none of those is set, the map shows a red question mark.

## 1. Create your ranks first

Members need a rank, so set the ranks up before adding members. Go to **Settings → Ranks** and create one per rank:

| Field | What to put |
|---|---|
| **Name** | e.g. `Hand` |
| **Order** | Where it sits in the hierarchy. `1` is the highest rank. The panel uses this to sort "Direct reports". |
| **Icon** | Upload an image. A square image works best. It's shown as the member's map marker and next to the rank in the panel. |

Click **Publish**.

## 2. Get coordinates (only when you need them)

Most pins don't need coordinates: a pin with a **Location** sits at that Location's spot. You only need X/Y for a Location itself, or for a pin somewhere specific away from its Location (a dungeon in the hills outside town).

**In Studio (easiest):** under the X and Y fields of a pin, Location or trail stop, click **Place on map**, zoom in, and click the spot. X and Y fill themselves in. A pin's Location shows as a grey dashed circle, and **Clear** empties X and Y again so the pin goes back to its Location's spot.

**On the site:** click **Locate** in the map's toolbar, zoom in, and click the spot. The **Locate** box shows text like `X: 1490, Y: 1196`; add a note if you like, then click **Copy**. Click **Locate** again, the box's **X**, or press Esc to go back to browsing. While Locate is on, clicking a pin moves the crosshair instead of opening the pin.

Players can do this too, so they can send you a spot. The old `?place` link still works and opens the map with Locate already on.

## 3. Create the pin

| Field | What to put |
|---|---|
| **Name** | Shown in the panel's title bar and when hovering the pin. |
| **Type** | One of your Pin Types. |
| **Location** | The town, region or place it's at. The pin sits at the Location's spot unless you give it its own position. Pick one from your Locations, or create one from the field. |
| **Show on map** | On by default. Untick it to keep the pin off the map (it's still public; see *Good to know*). |
| **Status** | One of that type's statuses, e.g. a Member is Active, Compromised or Dead. The status's badge shows on the pin's corner, and a Dimmed or Faded map style greys the pin out. |
| **Rank** | *Members only.* Pick one of your ranks. |
| **Reports to** | *Members only.* The member or safe house they report to. This draws a network line on the map. |
| **Recruited By** | *Members only.* The party members who recruited them. Pick one or more. |
| **Attitude** | *NPCs only.* Friendly, Neutral, Hostile or Unknown. |
| **Quest giver** | *Quests only.* The NPC or member who gave it. Shown as a link in the panel. |
| **Captain**, **Route**, **Returns to the first port** | *Ships only.* See *Ships and ports*. |
| **Party member** | *Soul Items and Death Sites.* Whose Soul Item it is (one each), or who died there. |
| **Icon override** | *Optional.* An icon for this pin only. |
| **Details** | Short labelled facts shown as rows in the panel, e.g. *Reward: 500 gp*. A new pin starts with its type's suggested rows (a Quest gets Reward and Objectives); add, rename or remove rows freely. Rows left empty aren't shown. |
| **Own position** (**X**, **Y**) | *Optional.* Leave empty to use the Location's spot. Fill in both (from **Locate**) for a spot of its own. A pin on the map needs one or the other: Studio tells you if it has neither. |
| **Description** | Your notes. Leave a blank line between paragraphs. |

Click **Publish**. Refresh the map and the pin is there. It can take up to a minute to show up.

> **Drafts don't show on the map.** Studio saves your changes as you type, but the map only shows pins (and changes) once you click **Publish**.

## Locations and crowded spots

A **Location** is any named place: a city, a region, or something as small as a dragon's lair. Each has:

| Field | What to put |
|---|---|
| **Name** | Must be unique. |
| **Map position** (**X**, **Y**) | Where its pins sit. Leave empty for a region with no single spot; its pins then need their own position. |
| **Map icon** | *Optional.* Shown on its marker. Without one, a folder. |
| **Description** | Shown in its panel. |
| **Details** | Short facts about the place, shown as rows in its panel, e.g. *Restorative pool: heals once per long rest*. Use these for things that don't need a pin of their own. |
| **Connections** | Lines from this place (see *Relationship lines*). |

How Locations appear on the map, with no settings to manage:
- **Two or more pins at a Location's spot** are shown as one Location marker (its icon, with a badge counting what's there). Click it to open its panel.
- **One pin at a Location's spot** is shown as itself.
- **A Location with nothing at it yet** gets a plain marker if it has a description, Details or Connections, so it can still be found.
- **Pins with their own position** always have their own marker.

When zoomed out, markers that are close together merge into a grey numbered box. Click it to zoom in. Markers on exactly the same spot fan out when you click them.

A Location's panel shows its description and Details, then every pin at that Location grouped by type. Click any pin to show it. In a pin's panel, the **Location** name is a link to that Location.

## Pin, Location or Details row?

When something new comes up in a session, ask what it is:

| It's… | Make it… | Examples |
|---|---|---|
| A **place where several things are** | a **Location** (with its own X/Y). Its pins sit on its spot and are listed in its panel. | A city, a lair with a dragon and a pool in it |
| A **place you track progress on** | a **pin** of a place type (Dungeon, Landmark, Safe House), with its **Location** set to the town or region it's in | Olmen Temple (Partly explored) at Dragon's Head |
| A **person, creature or group** | a **pin**: Member (in the OFA), NPC (anyone else; set their Attitude) or Enemy (a hostile threat or group) | Jenna, Old Grezzik, DeThicks |
| A **thing, job or event** | a **pin**: Resource, Soul Item, Quest, Rumor or World Event | Cursed Gold, a thieves' guild job |
| A **ship** or a **port** it calls at | a **pin**: Ship or Port (a Port's Location is its town) | The Sea Wyrm, Crimmor Wharf |
| **Where a party member died** | a **Death Site** pin | Where Illyn fell |
| A **fact about a place or pin** that needs no status, links or searching | a **Details row** on that Location or pin | *Restorative pool: heals once per long rest* |

**Give something its own pin** if it has a status, links to other records, or players will want to search for it. Otherwise a Details row is enough.

**Things found inside a place pin** (e.g. a Soul Item found in a Dungeon): give the thing the same **Location** as the place, and add a **Significant tie** connection from the thing to the place. Both then show at that Location, and each panel links to the other. You don't need to say "found above the Olmen Temple" in the description.

**Regions** (a forest, a stretch of fields) can be Locations without an X/Y; their pins then need their own position. For a **town**, give the Location an X/Y so its pins don't need one.

**People change sides.** When an NPC joins the OFA, change their **Type** to Member and fill in Rank and Reports to. Their other fields and links stay.

**Groups** (a vampire brood, a thieves' guild): one pin for the group (Enemy if hostile, NPC otherwise) at its base, and a **Significant tie** from each known member to it.

**Worked example, the dragon's lair:**
1. A **Location** "<Dragon>'s Lair" with its own X/Y (use **Place on map**), a description, and a Details row for the restorative pool. If players will want to find the pool again, make it a **Resource** pin there instead.
2. The dragon: a **Member** (she joined the OFA) with **Location** set to the lair. She sits on the lair's spot with no X/Y of her own.
3. From the lair's page in Studio, **Pins here → Add Member here / Add Resource here** fills the Location in for you.

## Ships and ports

**Ports** are pins of type **Port**. Set the port's **Location** to its town (it sits on the town's spot), or give it its own X/Y for a lone pier or cove. A town can have more than one. Statuses: Open, Blockaded, Closed.

**Ships** are pins of type **Ship**:

| Field | What to put |
|---|---|
| **Captain** | *Optional.* An NPC, Member or Enemy. Their panel then says **Captain of** this ship. |
| **Route** | The ports it usually calls at, **in order**: click **Add item** and pick a Port; drag to reorder. A port can appear more than once (Baldur's Gate → Crimmor → Baldur's Gate → …). |
| **Returns to the first port** | Tick it if the ship sails back to the start and goes round again. The panel then ends the route with "↻ back to …". |
| **Location** / **X, Y** | Where the ship is now, like any pin: the town it's docked at, or its own X/Y out at sea. |
| **Status** | Docked, At sea, Missing or Sunk. |

On the map, a ship's panel shows its captain and its numbered route (each port a link), and a port's panel lists **Ships calling here** with where it comes in each route (e.g. *stop 2 of 4*). Routes aren't drawn as lines. In Studio, each Port's page lists the ships that call there. Find a ship by typing its name, its captain or any of its ports.

Studio warns (yellow) if a route lists the same port twice in a row, or ends at its first port while **Returns to the first port** is ticked.

## Party members

Each Party Member has a **Status**: **Alive** (with the party), **Away** (not with the party right now) or **Dead**.

To mark **where a party member died**, add a **Death Site** pin: choose the **Party member**, set its **Location** or X/Y, and fill in **When** and **Cause** if you like. It shows a ☠ badge. A character can have more than one Death Site (raised and fallen again); the Death Sites stay as history whatever their status is now, and a Death Site for someone who has since been raised says **Now: Alive**.

On the map, the **party pin's** panel lists everyone under **In the party**, **Away** and **Fallen**, with their Soul Item and (for Away or Fallen members) a "died at" link to their latest Death Site. Elsewhere, their names say **(Away)** or **(Dead)**, e.g. in a member's **Recruited by**. Each party member's page in Studio lists their Death Sites.

## Studio helpers

- **Pins here** (on every Location page): the pins whose Location is this one, each a link to open it, and an **Add … here** button per pin type that starts a new pin with this Location (and the type's first status and suggested Details) already filled in.
- **Yellow warnings** point out likely slips. They never stop you publishing:
  - *This is on top of …*: the pin's own X/Y is within 10 pixels of another record or Location. If it's at that place, give it the Location and leave X/Y empty.
  - *These Details rows are all empty*: none of them will show on the map. Fill them in or remove them.
  - *Mentions … but isn't linked*: the description names another pin or Location that this record has no link to (no Location, Reports to, Quest giver or Connection either way). Add one so players can click through.

## The party

The map opens on the party, zoomed in far enough to read place names, and the **Party** button in the toolbar flies back there. The party pin has a ring around it, sits above everything else, and is never merged into a Location marker or a numbered box.

**Which pin is the party:** set **Party pin** under **Settings → Campaign Settings**.

**Moving the party:** change the party pin's **Location** or **X/Y** and click **Publish**. Its old spot is added to the end of the **Trail** automatically, dated today, so you don't need to do anything else.

**The trail** is the list under **Settings → Campaign Settings → Trail**, oldest first. The map draws a dotted line through the stops to the party pin, with a dot at each stop; hovering a dot shows its date and note. You can edit it freely:
- **Add past stops by hand** to fill in where the party has been: click **Add item**, pick a **Location** (or fill in **X** and **Y** for a spot that isn't one), and add a **Date** (free text, e.g. *Session 4*) and an optional **Note**.
- **Drag** stops to put them in order. The line follows the list order.
- **Edit or delete** any stop, including the ones added automatically.

Stops added automatically show straight away. After editing the list yourself, publish Campaign Settings. Players can hide the trail with **Party trail** in the Legend.

**Where they're heading:** add a **Travel Destination** connection from the party pin to the place (see *Relationship lines*). It's drawn as an arrow.

## The record panel

Clicking a marker (or a search result, a Records row, or a link) opens that pin or Location in a panel docked on the right of the map; on a phone it's a sheet along the bottom (**▲** makes it taller). The map stays usable around it, and the marker it belongs to gets a yellow ring.

- Names in the panel (Location, Reports to, Quest giver, Connections, lists) are links: click one to fly there and show it in the panel.
- **◀ Back** and **Forward ▶** step through what you've opened, like a browser.
- **Also at …** lists the other pins at the same Location, and **Mentioned in** lists records whose description or Details mention this one by name.
- **Copy link** copies a link straight to this record. **X** or Esc closes the panel.

## On a phone

The map fills the screen. A floating toolbar at the top has **Locate**, **Party**, **Records**, **New**, **Threads**, **Find** (opens the search box on its own row) and **Filters** (opens the Legend as a sheet along the bottom; **_** closes it). Zoom with two fingers. The record panel opens as a sheet along the bottom; **▲** makes it taller.

## Keeping players up to date

- **What's new** (toolbar, with a count): every pin and Location created on or after the **Last session** date in **Settings → Campaign Settings**. Those records also get a yellow **NEW** tag on the map and in lists, and numbered boxes with something new inside get a yellow dot. Change the date after each session. Leave it empty to turn this off. Editing an old record doesn't make it new.
- **Open threads** (toolbar): every pin whose status has **Open thread** ticked, grouped by type. Tick **Show only these on the map** to hide everything else (the party stays); the note at the top of the map has **Show all** to switch back.
- The **Records** window's **Show** list can narrow it to new records or open threads too.

## Finding things

- **Find** (top-right of the toolbar, or press **/**): type part of a name, or a word from a record's Location, Details, status or description. Pick a result with the mouse or the arrow keys and Enter. The map flies to it, zooming in past any numbered box, and opens it.
- **Records** (toolbar): every pin and Location in one table. Click a column heading to sort (click **Added** for newest first), narrow it with **Type** and **Status**, and click a name to go to it.
- **Names on the map** appear under the markers once you zoom in far enough.
- **Links to a record:** opening a pin or Location puts its name in the address bar (e.g. `…/one-for-all#jenna`), and **Copy link** in its panel copies that link. Anyone who opens it lands on that record. Renaming a record changes its link; two records with the same name get `-2`, `-3` and so on.

## The network lines

Tick **Network lines** in the **Lines** section of the map's **Legend** box (bottom-left) to draw a line from each member to whoever they report to. Lines from members whose status is Dimmed or Faded (e.g. Compromised or Dead) are dashed. Hover over a line to see who it connects.

In a panel, the **Reports to** and **Direct reports** names are links. Click one to fly to that pin.

## Relationship lines

Besides who-reports-to-whom, you can draw any relationship between two records, for example an NPC's tie to a Dungeon, or the route a member's letters take.

**1. Set up the kinds of line** under **Settings → Relationship Types**. Two starters exist (*Communication* and *Significant tie*); change or delete them freely. Each type has:

| Field | Options |
|---|---|
| **Colour** | One of ten colours chosen to stay readable on the map. (Navy is kept for the network lines.) |
| **Pattern** | Solid, Dashed, Dotted, Dash-dot or Long dash. |
| **Width** | Thin, Normal or Thick. |
| **Direction** | None, **Arrow** (an arrowhead at the far end) or **Flowing** (the line animates toward the far end). |
| **Shape** | Straight or Curved. |
| **Shown by default** | Whether it's ticked in the legend the first time someone opens the map. |

**2. Add the connection** on the record it starts from (pins and Locations both have a **Connections** list):

| Field | What to put |
|---|---|
| **Relationship** | One of your Relationship Types. |
| **To** | Any pin or Location. |
| **Via** | *Optional.* Post Offices the line passes through, in order. Use this for letter routes: the line goes from the sender through each Post Office to the recipient. |
| **Label** | *Optional.* Shown when hovering the line. |
| **Notes** | *Optional.* Shown with the connection in panels. |

A record can have as many connections as you like. Each one shows in **both ends'** panels (→ on the record it's on, ← on the other end), and the names there are links.

How lines are placed:
- A line starts and ends at whatever is drawn for that record: its own marker, its Location's marker, or the numbered box it's merged into when zoomed out. Zoom in and the lines follow.
- Lines between two pins at the **same Location's spot** would have no length, so they're listed in the Location's panel under **Lines here** instead.
- A line to a **Location** ends at its marker, or at its **X/Y** (no X/Y, no line; it's still listed in panels).
- Connections to unpublished records, or to pins with **Show on map** off, aren't drawn or listed.
- When several lines join the same two points they're bowed apart automatically, so they don't sit on top of each other.

## The legend

The **Legend** (bottom-left) has two sections, each with **All** / **None** buttons and a ▾ to fold it away:
- **Pins** shows or hides each pin type, plus **Other places** (Locations with nothing at them yet) when there are any. Location markers and numbered boxes only count what's ticked.
- **Lines** shows or hides the party's trail, the network lines and each relationship type. A line only shows when the pins at both ends are shown too.

The legend only affects the map: the record panel always lists everything. The map remembers your choices on that browser. On a phone the legend starts minimised.

## Moving or removing a pin

- **To move a pin:** change its **Location**, or get new coordinates with **Locate** and change **X** and **Y**. Click **Publish**.
- **To remove a pin:** open it, open the menu next to **Publish**, and choose **Delete**. If another record links to it (a **Reports to**, a connection, a **Quest giver**…), Studio lists those records and won't delete it until you remove the links.
- **To hide a pin without deleting it:** use **Unpublish** from the same menu. It stays in Studio as a draft.

## Troubleshooting

| Problem | Fix |
|---|---|
| A pin doesn't appear | Check that it's **published**, not just saved as a draft, that **Show on map** is ticked, and that its type is ticked in the Legend. It may be inside its Location's marker or a numbered box: zoom in or click it. It also needs a position: its own X/Y, or a Location that has one. Then refresh the map. |
| A member's line is missing | The pin they report to must also be published. Also check that **Network lines** is ticked and both pin types are shown in the Legend. |
| A connection's line is missing | Both ends must be published with **Show on map** ticked, and a Location end needs an X/Y. Check its relationship type and both ends' pin types are ticked in the Legend. If both ends are at the same Location's spot, it's listed in that Location's panel instead. Zoomed out, both ends may be in the same numbered box. |
| A member shows the plain Member icon | Their rank has no icon, or they have no rank. |
| A pin shows a red question mark | Neither the pin, its rank nor its Pin Type has an icon. Add one under **Settings → Pin Types**. |
| An **Error** panel saying *Map data could not be loaded* | Sanity didn't answer. Try again in a minute. If the site has moved to a new address, add it under **API → CORS origins** at <https://www.sanity.io/manage/project/ohnkcmr7>. |

## Good to know

- **Test data:** add `?data=test` to the map's address (e.g. `/one-for-all?data=test`) to see the `development` dataset instead of the real one. The title bar then says *(test data)*.
- The page is hidden but **not private**. The Sanity dataset is public so the map can read it. Anyone who finds the link can read every published record. To keep something secret from players, leave it as an **unpublished draft**: drafts aren't public.
- **Locate** works on the live site. You don't need to run anything on your computer to add pins.
- The Studio's code lives in [`studio/`](../studio/). Run `npm run dev` there to try changes locally at `http://localhost:3333`. **The local Studio edits a test copy of the data (the `development` dataset), not the live map**, so it's safe to experiment. `npx sanity deploy` updates the hosted Studio, which edits the real data.
