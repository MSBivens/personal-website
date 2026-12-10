import {defineArrayMember, defineField, defineType} from 'sanity'
import {iconMedia} from './icon'
import {describeLink} from './link'

// The building blocks of a Page's content. The site draws each one in
// personal_site/site/blocks.js.

// Formatted text: paragraphs, headings, lists, bold/italic and links.
const richText = defineField({
  name: 'body',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Big heading', value: 'h1'},
        {title: 'Heading', value: 'h2'},
        {title: 'Small heading', value: 'h3'},
        {title: 'Centred', value: 'center'},
      ],
      lists: [
        {title: 'Bullets', value: 'bullet'},
        {title: 'Numbers', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
          {title: 'Underline', value: 'underline'},
        ],
        annotations: [defineArrayMember({name: 'link', title: 'Link', type: 'siteLink'})],
      },
    }),
  ],
})

/** The first line of some formatted text, for previews. */
const firstLine = (body?: {children?: {text?: string}[]}[]) =>
  body?.[0]?.children?.map((child) => child.text).join('') || undefined

export const textBlock = defineType({
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  fields: [richText],
  preview: {
    select: {body: 'body'},
    prepare: ({body}) => ({title: firstLine(body) ?? 'Empty text', subtitle: 'Text'}),
  },
})

export const dividerBlock = defineType({
  name: 'dividerBlock',
  title: 'Divider line',
  type: 'object',
  // An object needs a field; this one is never shown.
  fields: [defineField({name: 'note', type: 'string', hidden: true})],
  preview: {prepare: () => ({title: '──────────', subtitle: 'Divider line'})},
})

export const linkListBlock = defineType({
  name: 'linkListBlock',
  title: 'Link list',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Shown in square brackets, e.g. "Websites I Love" shows as [Websites I Love].',
    }),
    defineField({
      name: 'bullet',
      title: 'Bullet',
      type: 'string',
      options: {list: ['-', '*', '>', '•'], layout: 'radio', direction: 'horizontal'},
      initialValue: '-',
    }),
    defineField({
      name: 'items',
      title: 'Links',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'linkItem',
          title: 'Link',
          type: 'object',
          fields: [
            defineField({
              name: 'prefix',
              title: 'Before the link',
              type: 'string',
              description: 'Optional, e.g. "Book:".',
            }),
            defineField({name: 'label', title: 'Link text', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'link', title: 'Link', type: 'siteLink', validation: (rule) => rule.required()}),
            defineField({
              name: 'note',
              title: 'After the link',
              type: 'string',
              description: 'Optional, e.g. "(Book History)".',
            }),
          ],
          preview: {
            select: {prefix: 'prefix', label: 'label', note: 'note', link: 'link', pageSlug: 'link.page.slug.current'},
            prepare: ({prefix, label, note, link, pageSlug}) => ({
              title: [prefix, label, note].filter(Boolean).join(' '),
              subtitle: describeLink(link, pageSlug),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {heading: 'heading', items: 'items'},
    prepare: ({heading, items}) => ({
      title: heading ? `[${heading}]` : 'Link list',
      subtitle: `Link list · ${items?.length ?? 0} links`,
    }),
  },
})

const buttonFields = [
  defineField({name: 'label', title: 'Text', type: 'string', validation: (rule) => rule.required()}),
  defineField({name: 'icon', title: 'Icon', type: 'siteIcon', description: 'Optional.'}),
  defineField({name: 'link', title: 'Link', type: 'siteLink', validation: (rule) => rule.required()}),
]

const button = defineArrayMember({
  name: 'button',
  title: 'Button',
  type: 'object',
  fields: buttonFields,
  preview: {
    select: {label: 'label', link: 'link', pageSlug: 'link.page.slug.current'},
    prepare: ({label, link, pageSlug}) => ({title: label, subtitle: describeLink(link, pageSlug)}),
  },
})

export const calloutBlock = defineType({
  name: 'calloutBlock',
  title: 'Notice box',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Bold opening',
      type: 'string',
      description: 'Optional, e.g. "SYSTEM ADVISORY:".',
    }),
    defineField({name: 'text', title: 'Text', type: 'text', rows: 3}),
    defineField({name: 'button', title: 'Button', type: 'object', fields: buttonFields, description: 'Optional.'}),
  ],
  preview: {
    select: {title: 'title', text: 'text'},
    prepare: ({title, text}) => ({title: [title, text].filter(Boolean).join(' ') || 'Notice box', subtitle: 'Notice box'}),
  },
})

export const buttonsBlock = defineType({
  name: 'buttonsBlock',
  title: 'Buttons',
  type: 'object',
  fields: [defineField({name: 'buttons', title: 'Buttons', type: 'array', of: [button]})],
  preview: {
    select: {buttons: 'buttons'},
    prepare: ({buttons}) => ({
      title: (buttons as {label?: string}[] | undefined)?.map((b) => b.label).join(' · ') || 'Buttons',
      subtitle: 'Buttons',
    }),
  },
})

export const imageBlock = defineType({
  name: 'imageBlock',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({name: 'image', title: 'Image', type: 'image', validation: (rule) => rule.required()}),
    defineField({
      name: 'alt',
      title: 'Description',
      type: 'string',
      description: "What the image shows, for screen readers and if it can't load.",
    }),
    defineField({name: 'caption', title: 'Caption', type: 'string', description: 'Optional. Shown under the image.'}),
  ],
  preview: {
    select: {media: 'image', caption: 'caption', alt: 'alt'},
    prepare: ({media, caption, alt}) => ({title: caption || alt || 'Image', subtitle: 'Image', media}),
  },
})

export const embedBlock = defineType({
  name: 'embedBlock',
  title: 'Embedded page',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Address',
      type: 'string',
      description:
        'A page to show in a frame, e.g. /one-for-all or https://…. Leave empty to show the placeholder text instead.',
      validation: (rule) =>
        rule.custom((value) =>
          !value || value.startsWith('/') || /^https:\/\//.test(value) ? true : 'Start with / or https://',
        ),
    }),
    defineField({name: 'title', title: 'Title', type: 'string', description: 'For screen readers.'}),
    defineField({
      name: 'placeholder',
      title: 'Placeholder text',
      type: 'string',
      description: 'Shown when there\'s no address, e.g. "[ Coming Soon! ]".',
    }),
  ],
  preview: {
    select: {url: 'url', placeholder: 'placeholder'},
    prepare: ({url, placeholder}) => ({title: url || placeholder || 'Embedded page', subtitle: 'Embedded page'}),
  },
})

export const fileGridBlock = defineType({
  name: 'fileGridBlock',
  title: 'File grid',
  type: 'object',
  fields: [
    defineField({
      name: 'files',
      title: 'Files',
      type: 'array',
      description: 'Left to right. Right-clicking a file shows its Properties.',
      of: [
        defineArrayMember({
          name: 'folderFile',
          title: 'File',
          type: 'object',
          fieldsets: [{name: 'properties', title: 'Properties (shown on right-click)', options: {collapsible: true}}],
          fields: [
            defineField({
              name: 'name',
              title: 'File name',
              type: 'string',
              description: 'e.g. "LanuellaAndLanuer.doc".',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'icon', title: 'Icon', type: 'siteIcon'}),
            defineField({
              name: 'locked',
              title: 'Locked',
              type: 'boolean',
              description: 'Opening it asks for the decryption key instead of following a link.',
              initialValue: false,
            }),
            defineField({
              name: 'link',
              title: 'Opens',
              type: 'siteLink',
              hidden: ({parent}) => Boolean((parent as {locked?: boolean} | undefined)?.locked),
            }),
            defineField({name: 'type', title: 'Type', type: 'string', fieldset: 'properties', description: 'e.g. "Microsoft WordPad Document".'}),
            defineField({name: 'size', title: 'Size', type: 'string', fieldset: 'properties', description: 'e.g. "4.2 KB (4,302 bytes)".'}),
            defineField({name: 'created', title: 'Created', type: 'string', fieldset: 'properties', description: 'Free text, e.g. "Tuesday, October 24, 1995".'}),
            defineField({name: 'note', title: 'Note', type: 'string', fieldset: 'properties', description: 'Optional. Shown in red italics.'}),
          ],
          preview: {
            select: {name: 'name', locked: 'locked', preset: 'icon.preset', upload: 'icon.upload', link: 'link', pageSlug: 'link.page.slug.current'},
            prepare: ({name, locked, preset, upload, link, pageSlug}) => ({
              title: name,
              subtitle: locked ? 'Locked' : describeLink(link, pageSlug),
              media: iconMedia(preset, upload),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {files: 'files'},
    prepare: ({files}) => ({
      title: (files as {name?: string}[] | undefined)?.map((file) => file.name).join(', ') || 'File grid',
      subtitle: 'File grid',
    }),
  },
})

export const iconGridBlock = defineType({
  name: 'iconGridBlock',
  title: 'Icon grid',
  type: 'object',
  fields: [
    defineField({
      name: 'shortcuts',
      title: 'Shortcuts',
      type: 'array',
      description: 'Shortcuts shown as icons, like on the desktop.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'shortcut'}]})],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {
    select: {count: 'shortcuts.length'},
    prepare: ({count}) => ({title: `${count ?? 0} shortcuts`, subtitle: 'Icon grid'}),
  },
})

// Every block but Tabs, which can't go inside a tab.
const INNER_BLOCKS = [
  'textBlock',
  'linkListBlock',
  'calloutBlock',
  'buttonsBlock',
  'imageBlock',
  'embedBlock',
  'dividerBlock',
  'fileGridBlock',
  'iconGridBlock',
]

export const tabsBlock = defineType({
  name: 'tabsBlock',
  title: 'Tabs',
  type: 'object',
  fields: [
    defineField({
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'tab',
          title: 'Tab',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Tab name',
              type: 'string',
              description: 'Emoji welcome, e.g. "📜 LORE REPOSITORY".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'content',
              title: 'Content',
              type: 'array',
              of: INNER_BLOCKS.map((type) => defineArrayMember({type})),
            }),
          ],
          preview: {
            select: {label: 'label', content: 'content'},
            prepare: ({label, content}) => ({title: label, subtitle: `${content?.length ?? 0} blocks`}),
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: {tabs: 'tabs'},
    prepare: ({tabs}) => ({
      title: (tabs as {label?: string}[] | undefined)?.map((tab) => tab.label).join(' | ') || 'Tabs',
      subtitle: 'Tabs',
    }),
  },
})

export const PAGE_BLOCKS = [...INNER_BLOCKS, 'tabsBlock']

export const blockTypes = [
  textBlock,
  dividerBlock,
  linkListBlock,
  calloutBlock,
  buttonsBlock,
  imageBlock,
  embedBlock,
  fileGridBlock,
  iconGridBlock,
  tabsBlock,
]
