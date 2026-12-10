import {defineArrayMember, defineField, defineType} from 'sanity'
import {iconMedia} from './icon'
import {PAGE_BLOCKS} from './blocks'

// A page of the website, at msbivens.com/<address>. The site draws it with
// personal_site/page.html and site/page.js.

export const WINDOW_STYLES = [
  {title: 'Notepad (plain text, like ReadMe.txt)', value: 'notepad'},
  {title: 'WordPad (a document, like the stories)', value: 'wordpad'},
  {title: 'Program (gradient title bar, like Illorim.exe; put Tabs first for tabs)', value: 'program'},
  {title: 'Explorer (a folder of files, like Stories; use a File grid)', value: 'explorer'},
  {title: 'Dialog box (a small centred message)', value: 'dialog'},
]

// Each style's default icon. Same as WINDOW_STYLES in personal_site/site/page.js.
const DEFAULT_ICON: Record<string, string> = {
  notepad: 'Notepad',
  wordpad: 'Wordpad',
  program: 'Globe',
  explorer: 'FolderOpen',
  dialog: 'InfoBubble',
}

// Addresses taken by files in personal_site/, which would hide a page with the same address.
const RESERVED = ['404', 'shutdown', 'secret', 'one-for-all', 'page', 'site', 'icons', 'index']

const slugify = (input: string) =>
  input
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^A-Za-z0-9_/-]/g, '')
    .replace(/^\/+|\/+$/g, '')

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'window', title: 'Window'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      group: ['content', 'window'],
      description: 'Shown in the taskbar, e.g. "ReadMe.txt" or "Illorim.exe".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Address',
      type: 'slug',
      group: 'content',
      description:
        'The page is at msbivens.com/<address>, e.g. "lists". Letters, numbers, - and _; use / for sub-pages ("stories/my-story"). Changing it breaks old links to the page, except Shortcuts and links set to "One of your pages".',
      options: {source: 'title', slugify},
      validation: (rule) =>
        rule.required().custom((value) => {
          const slug = value?.current
          if (!slug) return true
          if (!/^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*$/.test(slug)) {
            return 'Use letters, numbers, - and _ only, with / between parts. No / at the start or end.'
          }
          const first = slug.split('/')[0].toLowerCase()
          if (RESERVED.includes(first)) return `"${first}" is already used by the site. Pick another address.`
          return true
        }),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      group: 'content',
      description: 'The blocks inside the window, top to bottom. Drag to reorder.',
      of: PAGE_BLOCKS.map((type) => defineArrayMember({type})),
    }),
    defineField({
      name: 'windowStyle',
      title: 'Window style',
      type: 'string',
      group: 'window',
      options: {list: WINDOW_STYLES, layout: 'radio'},
      initialValue: 'notepad',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'folderPath',
      title: 'Folder address',
      type: 'string',
      group: 'window',
      description:
        'Shown in the address bar and in each file\'s Properties, e.g. "C:\\Illorim\\Stories". The window title becomes "Exploring - <folder address>".',
      hidden: ({document}) => document?.windowStyle !== 'explorer',
    }),
    defineField({
      name: 'windowTitle',
      title: 'Window title',
      type: 'string',
      group: 'window',
      description:
        'The title bar and browser tab. Leave empty for the name plus the program, e.g. "ReadMe.txt - Notepad".',
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'siteIcon',
      group: 'window',
      description: "In the title bar and taskbar. Leave empty for the window style's own icon.",
    }),
    defineField({
      name: 'closeLink',
      title: 'Close button goes to',
      type: 'siteLink',
      group: 'window',
      description: 'Where the X (and _) in the title bar go. Leave empty for the home page.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      group: 'window',
      description: 'Optional. A sentence about the page for search engines.',
    }),
  ],
  orderings: [{title: 'Address', name: 'slug', by: [{field: 'slug.current', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', slug: 'slug.current', style: 'windowStyle', preset: 'icon.preset', upload: 'icon.upload'},
    prepare: ({title, slug, style, preset, upload}) => ({
      title,
      subtitle: slug ? `/${slug}` : 'No address yet',
      media: iconMedia(preset ?? DEFAULT_ICON[style] ?? 'Notepad', upload),
    }),
  },
})
