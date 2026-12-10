/**
 * Website phase 3: creates the Stories folder (an Explorer page with a File grid) and the
 * Lanuella and Lanuer story (a WordPad page) with the same text and file Properties as the
 * hand-written stories.html, stories/LanuellaAndLanuer.html and script.js they replace, then
 * points the desktop's Explorer Shortcut at the Stories page.
 *
 * Dry run:  npx sanity exec migrations/website3-stories.ts --with-user-token -- --dataset development
 * Apply:    npx sanity exec migrations/website3-stories.ts --with-user-token -- --dataset development --apply
 *
 * On production, run it in two steps: `--step pages` before the site code is live, and
 * `--step shortcuts` after (see website2-pages.ts for why).
 *
 * Safe to re-run: it only creates Pages that don't exist yet, and only repoints the Shortcut
 * if it still has the address website1-menu-desktop.ts gave it.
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

const block = (style: string, text: string, marks: string[] = []) => ({
  _key: randomKey(),
  _type: 'block',
  style,
  markDefs: [],
  children: [{_key: randomKey(), _type: 'span', text, marks}],
})
const pageLink = (id: string) => ({_type: 'siteLink', kind: 'page', page: {_type: 'reference', _ref: id}})
const icon = (preset: string) => ({_type: 'siteIcon', preset})

// The story, paragraph by paragraph, exactly as in stories/LanuellaAndLanuer.html.
const STORY: string[] = [
  "The Twin Moons of Illorim",
  "Long ago, when the world of Illorim was still in its dawn, the gods gathered to shape its lands and inhabitants. Among these was Onsyn, the goddess of knowledge and the revered creator of the High Elves. She was celebrated for her fairness and as a bastion of knowledge, even among the other gods, with an unyielding belief in maintaining the delicate balance between the many forces that shape and govern existence.",
  "Among her First Children, there were twins, Lanuella and Lanuer, who were exceptionally favored by her. From the moment of their creation, their souls shone with a brilliance that warmed the hearts of all who encountered them. Their laughter echoed through the forests and across the seas, and their eyes held wisdom beyond their mortal souls. It was said that even the other gods were envious of Onsyn’s First Children.",
  "Onsyn, captivated by the pure and innocent spirits of Lanuella and Lanuer, took them under her divine guidance. She showered them with celestial blessings, and the twins soon became beloved by all the gods. They danced among the stars, their laughter illuminating the heavens like a symphony of joy.",
  "But as the world grew, so too did the darkness that crept upon it. A great shadow cast itself upon Illorim, and the night skies were engulfed in an abyss of blackness. Onsyn sought to bring light to the darkness to balance this force that threatened to overshadow her beloved children and their pursuit of knowledge.",
  "With a heavy heart, she realized that she could stand idly by and watch her blessed children suffer under the encroaching darkness. She made a decision that would echo through eternity and forever change the celestial tapestry of the heavens. In the deepest hours of night Onsyn called forth Lanuella and Lanuer.",
  "\"My dear children,\" Onsen spoke, her voice soft as a gentle breeze. \"Your light is a precious gift to this world, and the darkness cannot dim it. But, the time has come for a greater purpose. Will you lend your brilliance to Illorim even when you can no longer walk its lands?\"",
  "The twins looked at each other with knowing smiles, they nodded to Onsyn surrendering to their call for ascendance with unwavering determination, for they understood the gravity of her request and what their sacrifice would mean for their fellow children. With tears in her eyes, Onsyn embraced them one last time before guiding their spirits to the heavens.",
  "There, upon the celestial plane the spirits of Lanuella and Lanuer were molded into twin moons. Lanuella, with her golden aura, became the Moon of Dusk, casting a warm and comforting glow upon the lands during the evening hours. Lanuer, with his silver brilliance, became the Moon of Dawn, bringing hope and renewal to the world with the break of each new day.",
  "From that moment forth, Lanuella and Lanuer adorned the night skies of Illorim, their celestial light guiding travelers, illuminating the beauty of the world in the darkest hours, and symbolizing the enduring power of love and sacrifice. The elves, in reverence of their beloved siblings, gather under the moons' shimmering light to sing songs of love and remembrance, keeping alive the memory of the selfless twins who shine as radiant beacons against the vast canvas of the night's darkness.",
  "The souls of Lanuella and Lanuer continue to watch over Illorim, a testament to the enduring power of sacrifice, and the eternal bond between siblings who became celestial lights in the canvas of the night sky and bring balance to the darkness of night and the favor of Onsyn.",
]

const lanuella = {
  _id: 'page-lanuella-and-lanuer',
  _type: 'page',
  title: 'Lanuella and Lanuer.doc',
  slug: {_type: 'slug', current: 'stories/LanuellaAndLanuer'},
  windowStyle: 'wordpad',
  icon: icon('FileText'),
  closeLink: pageLink('page-stories'),
  content: [
    {
      _key: randomKey(),
      _type: 'textBlock',
      body: [
        block('h1', 'Lanuella and Lanuer'),
        ...STORY.map((paragraph) => block('normal', paragraph)),
        block('center', '*** END OF RECORD ***', ['em']),
      ],
    },
  ],
}

const stories = {
  _id: 'page-stories',
  _type: 'page',
  title: 'Stories',
  slug: {_type: 'slug', current: 'stories'},
  windowStyle: 'explorer',
  folderPath: 'C:\\Illorim\\Stories',
  closeLink: pageLink('page-illorim'),
  content: [
    {
      _key: randomKey(),
      _type: 'fileGridBlock',
      files: [
        {
          _key: randomKey(),
          _type: 'folderFile',
          name: 'LanuellaAndLanuer.doc',
          icon: icon('FileText'),
          locked: false,
          link: pageLink(lanuella._id),
          type: 'Microsoft WordPad Document',
          size: '4.2 KB (4,302 bytes)',
          created: 'Tuesday, October 24, 1995',
        },
        {
          _key: randomKey(),
          _type: 'folderFile',
          name: 'Locked_Archive.doc',
          icon: icon('Lock'),
          locked: true,
          type: 'Encrypted System File',
          size: '??? KB',
          created: 'UNKNOWN',
          note: 'ATTENTION: Requires resonance key to decrypt.',
        },
      ],
    },
  ],
}

// Created together: each links to the other. Stories closes to the Illorim page from phase 2.
const PAGES: {_id: string; _type: string; title: string; slug: {current: string}}[] = [stories, lanuella]
const REPOINT = {shortcut: 'shortcut-explorer', oldPath: '/stories', page: stories._id}

async function main() {
  console.log(`Dataset: ${client.config().dataset}  ·  ${apply ? 'APPLYING' : 'DRY RUN (add --apply to write)'}\n`)
  const ids = [...PAGES.map((page) => page._id), REPOINT.shortcut, 'page-illorim']
  const docs = await client.fetch<{_id: string; link?: {kind?: string; path?: string}}[]>(
    '*[_id in $ids || _id in $drafts]{_id, link}',
    {ids, drafts: ids.map((id) => `drafts.${id}`)},
  )
  const has = (id: string) => docs.some((doc) => doc._id === id || doc._id === `drafts.${id}`)
  if (!has('page-illorim')) throw new Error('The Illorim page is missing. Run website2-pages.ts first.')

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
  if (step !== 'pages') {
    const {shortcut, oldPath, page} = REPOINT
    const doc = docs.find((d) => d._id === shortcut)
    if (step === 'shortcuts' && !has(page)) {
      console.log(`= skip     ${shortcut} (page ${page} doesn't exist yet; run --step pages first)`)
    } else if (!doc || doc.link?.kind !== 'path' || doc.link.path !== oldPath) {
      console.log(`= skip     ${shortcut} (missing or already changed)`)
    } else if (docs.some((d) => d._id === `drafts.${shortcut}`)) {
      console.log(`= skip     ${shortcut} (has an unpublished draft; change its link in Studio)`)
    } else {
      console.log(`~ repoint  ${shortcut}: ${oldPath} → page ${page}`)
      tx.patch(shortcut, (patch) => patch.set({link: pageLink(page)}))
      changes++
    }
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
