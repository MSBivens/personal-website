/**
 * Fix for website phase 3: File grid items were stored as type "file", which clashes with
 * Sanity's built-in file type (the Studio refused to deploy). This renames them to
 * "folderFile" in every Page and draft, including File grids inside Tabs.
 *
 * Dry run:  npx sanity exec migrations/website3b-folder-files.ts --with-user-token -- --dataset development
 * Apply:    npx sanity exec migrations/website3b-folder-files.ts --with-user-token -- --dataset development --apply
 *
 * Safe to re-run: items already renamed are left alone. The site doesn't read the type, so
 * this can run before or after the fix is live.
 */
import {getCliClient} from 'sanity/cli'
import {API_VERSION} from '../schemaTypes/ids'

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const dataset = flag('--dataset')
const client = getCliClient({apiVersion: API_VERSION}).withConfig({
  perspective: 'raw',
  ...(dataset ? {dataset} : {}),
})

type Item = {_key?: string; _type?: string; files?: Item[]; tabs?: Item[]; content?: Item[]}

// Patch paths of every File grid item still typed "file", e.g.
// content[_key=="a"].files[_key=="b"]._type
function oldFilePaths(blocks: Item[] | undefined, prefix: string): string[] {
  return (blocks ?? []).flatMap((item) => {
    const at = `${prefix}[_key=="${item._key}"]`
    if (item._type === 'fileGridBlock') {
      return (item.files ?? [])
        .filter((file) => file._type === 'file')
        .map((file) => `${at}.files[_key=="${file._key}"]._type`)
    }
    if (item._type === 'tabsBlock') {
      return (item.tabs ?? []).flatMap((tab) => oldFilePaths(tab.content, `${at}.tabs[_key=="${tab._key}"].content`))
    }
    return []
  })
}

async function main() {
  console.log(`Dataset: ${client.config().dataset}  ·  ${apply ? 'APPLYING' : 'DRY RUN (add --apply to write)'}\n`)
  const pages = await client.fetch<{_id: string; title?: string; content?: Item[]}[]>(
    '*[_type == "page"]{_id, title, content}',
  )
  const tx = client.transaction()
  let changes = 0
  for (const page of pages) {
    const paths = oldFilePaths(page.content, 'content')
    if (!paths.length) continue
    console.log(`~ ${page._id} ("${page.title}"): ${paths.length} files → folderFile`)
    tx.patch(page._id, (patch) => patch.set(Object.fromEntries(paths.map((path) => [path, 'folderFile']))))
    changes++
  }
  if (!changes) return console.log('Nothing to do.')
  if (!apply) return console.log(`\n${changes} pages to change. Nothing was written.`)
  await tx.commit()
  console.log(`\nDone: ${changes} pages changed.`)
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exit(1)
})
