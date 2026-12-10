import {defineArrayMember, defineField, defineType} from 'sanity'
import {iconMedia} from './icon'

// One record (ID `startMenu`): what's in the Start menu on every page, in order. Opened from
// Website → Start Menu. The site reads it in personal_site/site/chrome.js.
export const startMenu = defineType({
  name: 'startMenu',
  title: 'Start Menu',
  type: 'document',
  fields: [
    defineField({
      name: 'sidebarText',
      title: 'Sidebar text',
      type: 'string',
      description: 'The sideways text down the left of the menu.',
      initialValue: 'Windows 95',
    }),
    defineField({
      name: 'items',
      title: 'Menu items',
      type: 'array',
      description: 'Top to bottom. Drag to reorder.',
      of: [
        defineArrayMember({
          name: 'startMenuShortcut',
          title: 'Shortcut',
          type: 'object',
          fields: [
            defineField({
              name: 'shortcut',
              title: 'Shortcut',
              type: 'reference',
              to: [{type: 'shortcut'}],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Name in the menu',
              type: 'string',
              description: "Optional. Leave empty to use the shortcut's own name.",
            }),
            defineField({
              name: 'emoji',
              title: 'Emoji',
              type: 'string',
              description: "Optional, e.g. 🏠. Shown instead of an icon.",
              validation: (rule) => rule.max(8),
            }),
            defineField({
              name: 'icon',
              title: 'Icon in the menu',
              type: 'siteIcon',
              description: "Optional. Used when there's no emoji. Leave empty to use the shortcut's own icon.",
            }),
          ],
          preview: {
            select: {
              label: 'label',
              emoji: 'emoji',
              preset: 'icon.preset',
              upload: 'icon.upload',
              shortcutLabel: 'shortcut.label',
              shortcutPreset: 'shortcut.icon.preset',
              shortcutUpload: 'shortcut.icon.upload',
            },
            prepare: ({label, emoji, preset, upload, shortcutLabel, shortcutPreset, shortcutUpload}) => ({
              title: [emoji, label || shortcutLabel || 'Pick a shortcut'].filter(Boolean).join(' '),
              subtitle: label && shortcutLabel !== label ? `Shortcut: ${shortcutLabel}` : undefined,
              media: emoji ? <span style={{fontSize: 20}}>{emoji}</span> : iconMedia(preset ?? shortcutPreset, upload ?? shortcutUpload),
            }),
          },
        }),
        defineArrayMember({
          name: 'startMenuSeparator',
          title: 'Separator line',
          type: 'object',
          fields: [defineField({name: 'note', title: 'Note', type: 'string', hidden: true})],
          preview: {prepare: () => ({title: '──────────'})},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Start Menu'})},
})
