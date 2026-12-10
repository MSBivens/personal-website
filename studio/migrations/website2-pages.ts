/**
 * Website phase 2: creates Pages for ReadMe, lists and Illorim with the same text as the
 * hand-written HTML they replace (ReadMe.html, lists.html, illorim.html), then points the
 * ReadMe.txt, lists.txt and Illorim.exe Shortcuts at those Pages.
 *
 * Dry run:  npx sanity exec migrations/website2-pages.ts --with-user-token -- --dataset development
 * Apply:    npx sanity exec migrations/website2-pages.ts --with-user-token -- --dataset development --apply
 *
 * On production, run it in two steps: add `--step pages` before the site code is live (the
 * old site ignores Pages), and `--step shortcuts` after (the old site can't follow a link to
 * a Page, so the repointed icons would vanish from its desktop).
 *
 * Safe to re-run: it only creates Pages that don't exist yet, and only repoints a Shortcut
 * that still has the address website1-menu-desktop.ts gave it.
 */
import {getCliClient} from 'sanity/cli'
import {API_VERSION, randomKey} from '../schemaTypes/ids'

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const dataset = flag('--dataset')
const step = flag('--step') // 'pages', 'shortcuts' or both when left out
if (step && step !== 'pages' && step !== 'shortcuts') throw new Error('--step is "pages" or "shortcuts".')
const client = getCliClient({apiVersion: API_VERSION}).withConfig({
  perspective: 'raw',
  ...(dataset ? {dataset} : {}),
})

// ---- Portable Text helpers ----

type Span = string | {text: string; marks: string[]}
const b = (text: string): Span => ({text, marks: ['strong']})
const i = (text: string): Span => ({text, marks: ['em']})
const block = (style: string, ...spans: Span[]) => ({
  _key: randomKey(),
  _type: 'block',
  style,
  markDefs: [],
  children: spans.map((span) => ({
    _key: randomKey(),
    _type: 'span',
    text: typeof span === 'string' ? span : span.text,
    marks: typeof span === 'string' ? [] : span.marks,
  })),
})
const p = (...spans: Span[]) => block('normal', ...spans)
const h1 = (text: string) => block('h1', text)
const h2 = (text: string) => block('h2', text)
const h3 = (text: string) => block('h3', text)
const text = (...body: object[]) => ({_key: randomKey(), _type: 'textBlock', body})
const divider = () => ({_key: randomKey(), _type: 'dividerBlock'})
const url = (href: string) => ({_type: 'siteLink', kind: 'url', url: href})
const path = (p: string) => ({_type: 'siteLink', kind: 'path', path: p})
const icon = (preset: string) => ({_type: 'siteIcon', preset})
const linkList = (heading: string, bullet: string, items: [string | undefined, string, string, string?][]) => ({
  _key: randomKey(),
  _type: 'linkListBlock',
  heading,
  bullet,
  items: items.map(([prefix, label, href, note]) => ({
    _key: randomKey(),
    _type: 'linkItem',
    ...(prefix ? {prefix} : {}),
    label,
    link: url(href),
    ...(note ? {note} : {}),
  })),
})

// ---- The pages ----

const readme = {
  _id: 'page-readme',
  _type: 'page',
  title: 'ReadMe.txt',
  slug: {_type: 'slug', current: 'ReadMe'},
  windowStyle: 'notepad',
  content: [
    text(
      h2('> SUBJECT: INTRODUCTION'),
      p(
        "Welcome to my retro themed digital home. I'm a creator, world-builder, and lover of retro things. I spend most of my time either working on a creative work or crafting lore for the world of Illorim and a little bit documenting my favorite corners of human media.",
      ),
    ),
    divider(),
    text(
      h2('> WHY DOES IT LOOK LIKE THIS?'),
      p(
        'In the modern web, everything is smooth, rounded, and sanitized. I built this site as a 1995 time capsule because that era represented a "Wild West" of personal expression. It was a simpler time. Here, the user is in control of the desktop. It\'s a reminder of a time when the internet felt like a place you ',
        i('went to'),
        ', rather than a place you were ',
        i('always trapped in'),
        '.',
      ),
    ),
    divider(),
    text(
      h2('> HOW TO USE THIS TERMINAL'),
      p(
        '- ',
        b('The Desktop:'),
        ' Use the icons to navigate to different sectors (Illorim, Lists, etc).\n--- ',
        b('.txt:'),
        ' Simple subpages.\n--- ',
        b('.exe:'),
        ' Subpages with a bit more to them.\n--- ',
        b('.LNK:'),
        ' Redirect you to external sites.\n- ',
        b('The Start Bar:'),
        ' If you get lost, the Start menu in the bottom left acts as your master of navigation.\n- ',
        b('X Button:'),
        ' Closing a window will return you to the main desktop.\n- ',
        b('The Explorer:'),
        ' The file explorer contains various related writing to Illorim.',
      ),
      p('*** END OF FILE ***'),
    ),
  ],
}

const lists = {
  _id: 'page-lists',
  _type: 'page',
  title: 'lists.txt',
  slug: {_type: 'slug', current: 'lists'},
  windowStyle: 'notepad',
  content: [
    linkList('Support These Projects', '-', [
      [undefined, "Jelle's Marble Runs", 'https://www.patreon.com/jelles'],
      [undefined, 'Not Another D&D Podcast', 'https://www.patreon.com/naddpod'],
      [undefined, 'Morning Somewhere', 'https://www.patreon.com/morningsomewhere'],
      [undefined, 'The Regulation Podcast', 'https://www.patreon.com/TheRegulationPod'],
      [undefined, '100% Eat', 'https://www.patreon.com/100percenteat'],
      [undefined, 'ImprovBroadway', 'https://www.youtube.com/@ImprovBroadway'],
    ]),
    linkList('Websites I Love', '-', [
      [undefined, 'IndieWebify.Me', 'https://indiewebify.me/'],
      [undefined, 'IndieWeb', 'https://indieweb.org/'],
      [undefined, 'Miniature Market', 'https://www.miniaturemarket.com/'],
      [undefined, 'I Want to Be a Voice Actor!', 'https://iwanttobeavoiceactor.com/'],
    ]),
    linkList('A Better Way To Know Me', '-', [
      [undefined, 'Podchaser', 'https://www.podchaser.com/creators/michael-bivens-107a99qAVv', '(IMDB for Podcasts)'],
      [undefined, 'True Achievements', 'https://www.trueachievements.com/gamer/Fushimino', '(Xbox History)'],
      [undefined, 'Good Reads', 'https://www.goodreads.com/user/show/178759962-michael-bivens', '(Book History)'],
    ]),
    linkList('My Favorites', '*', [
      ['Book:', 'Sexual Citizens', 'https://www.sexualcitizens.com/'],
      ['Game:', 'Halo 3', 'https://en.wikipedia.org/wiki/Halo_3'],
      ['Board Game:', 'Rummikub', 'https://en.wikipedia.org/wiki/Rummikub'],
      ['Podcast:', 'Not Another D&D Podcast', 'https://naddpod.com/'],
    ]),
    text(p('*** END OF FILE ***')),
  ],
}

const illorim = {
  _id: 'page-illorim',
  _type: 'page',
  title: 'Illorim.exe',
  slug: {_type: 'slug', current: 'illorim'},
  windowStyle: 'program',
  windowTitle: 'Illorim World Viewer v1.0',
  icon: icon('Earth'),
  content: [
    {
      _key: randomKey(),
      _type: 'tabsBlock',
      tabs: [
        {
          _key: randomKey(),
          _type: 'tab',
          label: '📜 LORE REPOSITORY',
          content: [
            text(
              h1('Welcome to Illorim'),
              p(
                'It is a period of many unknowns. Following the collapse of the Idaxian Empire and the Elder Sacellum Church, nations vie for power, The Reformed Saceullum rises from the ashes, and uncertainty hangs in the air. In the echoes of the collapse, demonic followings and shadow organizations seek out wayward powers and artifacts looking to take advantage of the power vacuum. Races for territory control continue across the continent of Aqin while foreign powers await for unseen opportunities....',
              ),
              p(
                "Illorim is a handcrafted world that I have, to some respect, been working on since my first attempt at a constructed language under the encouragement of my grandfather when I was 5 years old. A concentrated effort to forge Illorim's maps, history, and people started in 2016 when I was asked to create a D&D homebrew campaign. I have a collection of published short stories and flash fiction available below, and I am working on completing an atlas of the world presently which I hope to publish soon along with two novels that will explore the continent of Aqin.",
              ),
              p('As a tourist in this program, you have access to the primary archives of written works.'),
            ),
            {
              _key: randomKey(),
              _type: 'calloutBlock',
              title: 'SYSTEM ADVISORY:',
              text: 'Written chronicles and short stories are stored in the main directory.',
              button: {label: 'BROWSE STORIES IN EXPLORER', icon: icon('FolderOpen'), link: path('/stories')},
            },
          ],
        },
        {
          _key: randomKey(),
          _type: 'tab',
          label: '🗺️ INTERACTIVE MAP',
          content: [
            text(h3('World Map Visualization')),
            {_key: randomKey(), _type: 'embedBlock', title: 'Illorim world map', placeholder: '[ Coming Soon! ]'},
          ],
        },
      ],
    },
  ],
}

const PAGES = [readme, lists, illorim]

// The Shortcuts that should now point at these Pages, with the address they were given before.
const REPOINT = [
  {shortcut: 'shortcut-readme', oldPath: '/ReadMe', page: readme._id},
  {shortcut: 'shortcut-lists', oldPath: '/lists', page: lists._id},
  {shortcut: 'shortcut-illorim', oldPath: '/illorim', page: illorim._id},
]

async function main() {
  console.log(`Dataset: ${client.config().dataset}  ·  ${apply ? 'APPLYING' : 'DRY RUN (add --apply to write)'}\n`)
  const ids = [...PAGES.map((page) => page._id), ...REPOINT.map((r) => r.shortcut)]
  const docs = await client.fetch<{_id: string; link?: {kind?: string; path?: string}}[]>(
    '*[_id in $ids || _id in $drafts]{_id, link}',
    {ids, drafts: ids.map((id) => `drafts.${id}`)},
  )
  const has = (id: string) => docs.some((doc) => doc._id === id || doc._id === `drafts.${id}`)

  const tx = client.transaction()
  let changes = 0
  for (const page of step === 'shortcuts' ? [] : PAGES) {
    if (has(page._id)) {
      console.log(`= exists   page "${page.title}" (/${page.slug.current})`)
      continue
    }
    console.log(`+ create   page "${page.title}" (/${page.slug.current})`)
    tx.createIfNotExists(page)
    changes++
  }
  for (const {shortcut, oldPath, page} of step === 'pages' ? [] : REPOINT) {
    // Run together, the step above creates the page in the same transaction.
    if (step === 'shortcuts' && !has(page)) {
      console.log(`= skip     ${shortcut} (page ${page} doesn't exist yet; run --step pages first)`)
      continue
    }
    const doc = docs.find((d) => d._id === shortcut)
    if (!doc || doc.link?.kind !== 'path' || doc.link.path !== oldPath) {
      console.log(`= skip     ${shortcut} (missing or already changed)`)
      continue
    }
    if (docs.some((d) => d._id === `drafts.${shortcut}`)) {
      console.log(`= skip     ${shortcut} (has an unpublished draft; change its link in Studio)`)
      continue
    }
    console.log(`~ repoint  ${shortcut}: ${oldPath} → page ${page}`)
    tx.patch(shortcut, (patch) =>
      patch.set({link: {_type: 'siteLink', kind: 'page', page: {_type: 'reference', _ref: page}}}),
    )
    changes++
  }
  if (!changes) return console.log('\nNothing to do.')
  if (!apply) return console.log(`\n${changes} changes planned. Nothing was written.`)
  await tx.commit()
  console.log(`\nDone: ${changes} changes.`)
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exit(1)
})
