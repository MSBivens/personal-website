/**
 * Website phase 1: creates Shortcuts for today's desktop icons and Start menu items, plus the
 * Desktop, Start Menu and Site Settings records that list them, matching the hand-written
 * HTML they replace.
 *
 * Dry run:  npx sanity exec migrations/website1-menu-desktop.ts --with-user-token -- --dataset development
 * Apply:    npx sanity exec migrations/website1-menu-desktop.ts --with-user-token -- --dataset development --apply
 *
 * Safe to re-run: it only creates records that don't exist yet and never changes existing ones.
 */
import {getCliClient} from 'sanity/cli'
import {API_VERSION, randomKey} from '../schemaTypes/ids'

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const dataset = flag('--dataset')
const client = getCliClient({apiVersion: API_VERSION}).withConfig({
  perspective: 'raw',
  ...(dataset ? {dataset} : {}),
})

const path = (p: string) => ({_type: 'siteLink', kind: 'path', path: p})
const shortcut = (id: string, label: string, preset: string, link: object) => ({
  _id: `shortcut-${id}`,
  _type: 'shortcut',
  label,
  icon: {_type: 'siteIcon', preset},
  link,
  arrow: 'auto',
  newTab: 'auto',
})
const ref = (id: string) => ({_type: 'reference', _ref: `shortcut-${id}`})
const menuItem = (id: string, emoji: string, label?: string) => ({
  _key: randomKey(),
  _type: 'startMenuShortcut',
  shortcut: ref(id),
  emoji,
  ...(label ? {label} : {}),
})

const DOCS: {_id: string; _type: string; label?: string; [field: string]: unknown}[] = [
  shortcut('readme', 'ReadMe.txt', 'FileText', path('/ReadMe')),
  shortcut('lists', 'lists.txt', 'FilePen', path('/lists')),
  shortcut('illorim', 'Illorim.exe', 'Earth', path('/illorim')),
  shortcut('pep', 'PEP.LNK', 'BatExec2', {_type: 'siteLink', kind: 'url', url: 'https://purpleelephant.tv/'}),
  shortcut('explorer', 'Explorer', 'Folder', path('/stories')),
  shortcut('home', 'Home Desktop', 'Desktop', path('/')),
  shortcut('construction', 'Construction', 'Warning', path('/404')),
  shortcut('shutdown', 'Shut Down...', 'PowerOff', path('/shutdown')),
  {
    _id: 'desktop',
    _type: 'desktop',
    icons: ['readme', 'lists', 'illorim', 'pep', 'explorer'].map((id) => ({...ref(id), _key: randomKey()})),
  },
  {
    _id: 'startMenu',
    _type: 'startMenu',
    sidebarText: 'Windows 95',
    items: [
      menuItem('home', '🏠'),
      menuItem('illorim', '✨', 'Illorim (PEP)'),
      menuItem('lists', '📚', 'My Lists'),
      menuItem('construction', '🚧'),
      {_key: randomKey(), _type: 'startMenuSeparator'},
      menuItem('shutdown', '🚪'),
    ],
  },
  {_id: 'siteSettings', _type: 'siteSettings'},
]

async function main() {
  console.log(`Dataset: ${client.config().dataset}  ·  ${apply ? 'APPLYING' : 'DRY RUN (add --apply to write)'}\n`)
  const ids = DOCS.map((doc) => doc._id)
  const existing = new Set(
    (await client.fetch<string[]>('*[_id in $ids || _id in $drafts]._id', {
      ids,
      drafts: ids.map((id) => `drafts.${id}`),
    })).map((id) => id.replace(/^drafts\./, '')),
  )
  const todo = DOCS.filter((doc) => !existing.has(doc._id))
  for (const doc of DOCS) {
    const name = doc.label ? `${doc._type} "${doc.label}"` : doc._type
    console.log(`${existing.has(doc._id) ? '= exists ' : '+ create '} ${name} (${doc._id})`)
  }
  if (!todo.length) return console.log('\nNothing to do.')
  if (!apply) return console.log(`\n${todo.length} records planned. Nothing was written.`)
  const tx = client.transaction()
  for (const doc of todo) tx.createIfNotExists(doc)
  await tx.commit()
  console.log(`\nDone: ${todo.length} records created.`)
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exit(1)
})
