import {defineArrayMember, defineField, defineType} from 'sanity'

// One record (ID `desktop`): the icons on the home page, in order. Opened from
// Website → Desktop. The site reads it in personal_site/site/desktop.js.
export const desktop = defineType({
  name: 'desktop',
  title: 'Desktop',
  type: 'document',
  fields: [
    defineField({
      name: 'icons',
      title: 'Desktop icons',
      type: 'array',
      description:
        'The Shortcuts on the home page, in order (left to right, then the next row). Drag to reorder. Remove one here to take it off the desktop without deleting it.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'shortcut'}]})],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {prepare: () => ({title: 'Desktop'})},
})
